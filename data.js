// Owner: replace with verified records only, then republish this Site.
// pharmacyType: "hospital", "retail", or null (not confirmed).
window.PHARMACY_DATA = {
  licenceHolder: null,
  pharmacist: { name: null, registration: null, photo: null },
  phone: null, email: null, hours: null, pharmacyType: null,
  lastUpdated: null,
  stock: []
};
// stock fields: name, generic, manufacturer, strength, form, quantity, unit, ptr, ptc.
// lastUpdated must be YYYY-MM-DD, the actual inventory verification date.
