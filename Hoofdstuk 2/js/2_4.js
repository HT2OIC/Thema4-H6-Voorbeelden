// Lijst met fotonamen.
const photos = [
    'img/white.png',
    'img/gray.png',
    'img/black.png',
];

// Element met id img1 selecteren.
const img1 = document.querySelector('#img1');
console.log(`oorspronkelijke url: ${img1.src}`);
 
// Een willekeurige afbeelding kiezen.
const i = Math.floor(Math.random() * photos.length);
// De willekeurige foto tonen en de alt aanpassen.
img1.src = photos[i];
img1.alt = `photo ${i}`;
 
// In de log plaatsen welke foto getoond wordt.
console.log(`foto ${i} geladen`);
console.log(`huidige url: ${img1.src}`);