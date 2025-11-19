// Element met id board selecteren.
const table = document.querySelector('#board');
// definieer event op de hele tabel.
// Als er geklikt wordt op de tabel, 
// dan een anonieme functie oproepen met als argument het geklikt element e.
table.addEventListener('click', function(e) {
   // Als er op niet op een td geklikt is, dan niks doen.
   if (e.target.nodeName != 'TD') return;
   // Anders de aangeklikte cel als target gebruiken en de tekst in de cel tonen.
   console.log(`${e.target.innerHTML} geklikt`);
});