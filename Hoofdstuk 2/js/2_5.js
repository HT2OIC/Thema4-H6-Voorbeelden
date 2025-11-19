// Elementen selecteren op basis van hun id.
const img1 = document.querySelector('#img1');
const msg = document.querySelector('#message');
// De tekst van msg aanpassen mbv innerHTML.
// De breedte en hoogte van de afbeelding img1 oproepen en printen.
msg.innerHTML = `afmetingen: ${img1.naturalWidth} x ${img1.naturalHeight}`;