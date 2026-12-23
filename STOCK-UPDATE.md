# Weekly medicine stock updates

1. Download the latest `medicine-stock.xlsx` from GitHub.
2. On the Stock sheet, replace all previous rows with the complete actual inventory. Keep row 5 as the header row, starting at B5. You may reorder the original headers, remove optional columns (delete the entire Excel column), or leave optional columns completely blank.
3. Medicine name (Brand / medicine) is required. All other existing template fields can be omitted unless hospital mode is enabled, in which case Generic name, Manufacturer, PTR (INR) and PTC (INR) are required. Do not remove required disclosure fields. Quantity and prices, when provided, must be nonnegative numbers.
4. On Stock Details enter the actual verification date in C5 and set C6 to Publish. Pending mode requires no rows and no date.
5. Save as medicine-stock.xlsx and upload at the repository root on main. Check Actions for a green deployment tick.
6. The website displays only uploaded, populated columns in Excel order. Empty optional columns disappear and no missing values are invented. Quantity-based filters appear only when quantity is published. The website's Columns menu changes a visitor's view and CSV export, not what is publicly uploaded. Reset restores all published columns.
7. For permanent non-disclosure, delete the entire optional column and its values before uploading. Do not merely hide Excel columns: GitHub is public and uploaded spreadsheets and historical commits can be viewed. Never include patient/customer data, secrets, or confidential commercial data. Only use the approved template headers (unknown headers are rejected).

The URL and QR code never change. Update weekly. The date must reflect the actual checked inventory; GitHub cannot independently verify medicine availability. If validation fails, the last successful version stays online.

Pharmacy identity and design are maintained separately from the workbook.