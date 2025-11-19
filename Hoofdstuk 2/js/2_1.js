// QuerySelector op basis van id.
// De label en het tekstvak selecteren.
const lbl = document.querySelector('#lblMessage');
const inp = document.querySelector('#inpTest');
// Tekst printen op basis van de gevonden waarde in het tekstvak.
lbl.innerHTML = `tekst in het tekstvak: ${inp.value}`;
// Queryeselector op basis van een CSS selector.
// In het nav-gedeelte wordt de link van het actieve list item geselecteerd.
const activeLink = document.querySelector('nav li.active a');
// Tekst printen op basis van de eigenschappen van de actieve link.
console.log(`actief menu item is "${activeLink.innerHTML}"`);
console.log(`dit item linkt naar ${activeLink.href}`);