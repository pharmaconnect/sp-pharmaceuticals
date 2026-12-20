"""Validate the public inventory workbook and build the GitHub Pages site."""
import json
import hashlib
import math
import re
import shutil
import sys
from datetime import date, datetime
from pathlib import Path
from openpyxl import load_workbook

ROOT = Path(__file__).resolve().parent
HEADERS = ("Brand / medicine", "Generic name", "Manufacturer", "Strength",
           "Form", "Quantity", "Unit", "PTR (INR)", "PTC (INR)")
KEYS = ("name", "generic", "manufacturer", "strength", "form", "quantity",
        "unit", "ptr", "ptc")


def fail(message):
    raise ValueError(message)


def cell_value(cell):
    if cell.data_type in ("f", "e"):
        fail(f"{cell.parent.title}!{cell.coordinate}: formulas and Excel errors are not allowed.")
    value = cell.value
    return value.strip() if isinstance(value, str) else value


def empty(value):
    return value is None or value == ""


def number(value, label):
    if isinstance(value, bool) or not isinstance(value, (int, float)) or not math.isfinite(value) or value < 0:
        fail(f"{label}: enter a nonnegative numeric value.")
    return value


def read_stock(source, hospital=False):
    if source.stat().st_size > 10_000_000:
        fail("Workbook exceeds the 10 MB limit.")
    book = load_workbook(source, read_only=True, data_only=False)
    try:
        details, stock = book["Stock Details"], book["Stock"]
        raw_date = cell_value(details["C5"])
        mode = str(cell_value(details["C6"])).lower()
        if mode not in ("pending", "publish"):
            fail("Stock Details!C6: enter Pending or Publish.")
        if stock.max_row and stock.max_row > 20005:
            fail("Workbook exceeds 20,000 stock records.")
        header = tuple(cell_value(c) for c in next(stock.iter_rows(min_row=5, max_row=5, min_col=2, max_col=10)))
        if header != HEADERS:
            fail("Stock row 5: keep the original column headers and order.")
        records = []
        for row_no, cells in enumerate(stock.iter_rows(min_row=6, min_col=2, max_col=10), 6):
            values = [cell_value(c) for c in cells]
            if all(empty(v) for v in values):
                continue
            record = dict(zip(KEYS, values))
            for key in ("name", "generic", "manufacturer", "form", "unit"):
                v = record[key]
                if not isinstance(v, str) or not v:
                    fail(f"Stock row {row_no}: {key} is required.")
            if not empty(record["strength"]) and not isinstance(record["strength"], str):
                fail(f"Stock row {row_no}: strength must be text, e.g. 500 mg.")
            record["strength"] = record["strength"] or None
            record["quantity"] = number(record["quantity"], f"Stock row {row_no} quantity")
            for key in ("ptr", "ptc"):
                value = record[key]
                if empty(value):
                    if hospital:
                        fail(f"Stock row {row_no}: {key.upper()} required for hospital pharmacy.")
                    record[key] = None
                else:
                    record[key] = number(value, f"Stock row {row_no} {key.upper()}")
            records.append(record)
        if mode == "pending":
            if records or not empty(raw_date):
                fail("Pending mode requires a blank date and no records; use Publish for real stock.")
            return None, []
        if not records:
            fail("Publish requires at least one stock record; include zero quantities if out of stock.")
        if isinstance(raw_date, datetime):
            verified = raw_date.date()
        elif isinstance(raw_date, date):
            verified = raw_date
        else:
            try:
                verified = date.fromisoformat(str(raw_date))
            except ValueError:
                fail("Stock Details!C5: enter a valid verification date (YYYY-MM-DD).")
        from zoneinfo import ZoneInfo
        if verified > datetime.now(ZoneInfo("Asia/Kolkata")).date():
            fail("Verification date cannot be in the future.")
        return verified.isoformat(), records
    finally:
        book.close()


def main():
    source_js = (ROOT / "data.js").read_text(encoding="utf-8")
    hospital = bool(re.search(r"""pharmacyType\s*:\s*["']hospital["']""", source_js))
    updated, records = read_stock(ROOT / "medicine-stock.xlsx", hospital)
    target = ROOT / "dist"
    if target.exists():
        shutil.rmtree(target)
    target.mkdir()
    for path in ROOT.iterdir():
        if path.is_file() and path.suffix.lower() in {".html", ".js", ".css", ".png", ".webp", ".jpg", ".jpeg", ".svg", ".ico", ".woff", ".woff2"}:
            shutil.copy2(path, target / path.name)
    for dirname in ("assets", "images", "fonts"):
        if (ROOT / dirname).is_dir():
            shutil.copytree(ROOT / dirname, target / dirname)
    if updated:
        with (target / "data.js").open("a", encoding="utf-8") as out:
            out.write("\n// Generated from verified medicine-stock.xlsx by GitHub Actions.\n")
            out.write("window.PHARMACY_DATA.stock = " + json.dumps(records, ensure_ascii=True, allow_nan=False) + ";\n")
            out.write("window.PHARMACY_DATA.lastUpdated = " + json.dumps(updated) + ";\n")
    # Content-addressed assets prevent browsers from using obsolete inventory.
    # The public index URL and static QR image remain unchanged.
    index = target / "index.html"
    html = index.read_text(encoding="utf-8")
    for name in ("data.js", "app.js", "styles.css"):
        asset = target / name
        digest = hashlib.sha256(asset.read_bytes()).hexdigest()[:16]
        versioned = f"{asset.stem}.{digest}{asset.suffix}"
        shutil.copy2(asset, target / versioned)
        html = html.replace(f'"{name}"', f'"{versioned}"')
    index.write_text(html, encoding="utf-8")
    print(f"Validated {len(records)} records; verification date: {updated or 'pending'}. Site built in dist/.")


if __name__ == "__main__":
    try:
        main()
    except Exception as exc:
        print(f"Stock validation failed: {exc}", file=sys.stderr)
        sys.exit(1)
