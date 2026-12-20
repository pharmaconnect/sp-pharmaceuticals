# Weekly stock updates
1. Download the latest `medicine-stock.xlsx` from the main branch.
2. On the Stock sheet, replace the previous list with the complete verified current inventory. Keep all headers and sheet names unchanged. Quantity is numeric, including zero for out of stock. PTR/PTC are numeric and required when the hospital pharmacy setting is enabled.
3. On Stock Details, enter the actual verification date in C5 and set C6 to Publish. Pending is only for an intentionally empty, initial template.
4. Save under the same exact name, `medicine-stock.xlsx`.
5. On GitHub, upload it at repository root on main (or upload on develop and merge a pull request into main). Commit the change.
6. The Deploy pharmacy website workflow validates the file and deploys the current inventory to the existing GitHub Pages URL. Check Actions for a green tick. If validation fails, correct the spreadsheet and upload again; the last successful deployment remains online.

The URL and printed QR code do not change. The existing site indicates when stock is more than seven days old; a scheduled job cannot independently verify pharmacy stock. Update it every week. Do not put customer/patient data, supplier-only information, credentials or other confidential information in this public repository. The workbook is public even though it is not included in the deployed site artifact. Once you have published verified stock, do not reset the file to Pending.

Website design and pharmacy identity remain in the existing HTML, CSS, JS and assets. Edit those separately through develop; do not manually edit the generated stock entries.
