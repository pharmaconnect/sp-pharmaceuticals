// Owner: replace stock with verified records and set actual lastUpdated before publishing.
// pharmacyType: "hospital", "retail", or null (not confirmed).
// sampleStock is illustrative only and automatically disappears once verified stock is published.
window.PHARMACY_DATA = {
  licenceHolder: null,
  pharmacist: { name: null, registration: null, photo: null },
  phone: "9988331445", email: "shivpratap.sp2@gmail.com", hours: "24 × 7 (Open 24 hours)", pharmacyType: null,
  lastUpdated: null,
  stock: [],
  sampleStock: [
    {name:"Paracetamol",generic:"Paracetamol",form:"Tablet"},
    {name:"Cetirizine",generic:"Cetirizine",form:"Tablet"},
    {name:"ORS",generic:"Oral rehydration salts",form:"Powder sachet"},
    {name:"Antacid",generic:"Antacid (generic example)",form:"Suspension"},
    {name:"Saline",generic:"Sodium chloride",form:"Nasal drops"}
  ]
};
// Verified stock fields: name, generic, manufacturer, strength, form, quantity, unit, ptr, ptc.
// lastUpdated must be YYYY-MM-DD, the actual inventory verification date.
