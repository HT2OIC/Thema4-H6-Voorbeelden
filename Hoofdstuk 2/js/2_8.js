// Selecteer alle buttons en het element met id pBericht.
const buttons = document.querySelectorAll('button');
const lblBericht = document.querySelector('#pBericht');
// Loop alle buttons af.
// Als er geklikt is op een button, 
// een anonieme functie oproepen met als argument het element e waarop je klikt.
// De tekst opbouwen met behulp van de target property en innerHTML.
// De target property bepaalt welke knop. De innerHTML bepaalt de tekst die op de knop staat.
buttons.forEach(btn => {
   btn.addEventListener('click', function(e) {
       lblBericht.innerHTML = `${e.target.innerHTML} geklikt`;
   });
});