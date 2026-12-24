// Owner: replace stock with verified records and set actual lastUpdated before publishing.
// pharmacyType: "hospital", "retail", or null (not confirmed).
// No illustrative stock is displayed; publish verified inventory via medicine-stock.xlsx.
window.PHARMACY_DATA = {
  licenceHolder: null,
  pharmacist: { name: "Shivpratap", registration: "137385", photo: null },
  phone: "9988331445", email: "shivpratap.sp2@gmail.com", hours: "24 × 7 (Open 24 hours)", pharmacyType: null,
  lastUpdated: null,
  stock: [],
  stockColumns: []
};
// Verified stock fields: name, generic, manufacturer, strength, form, quantity, unit, ptr, ptc.
// lastUpdated must be YYYY-MM-DD, the actual inventory verification date.
