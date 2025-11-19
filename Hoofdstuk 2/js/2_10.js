// Alle elementen met id engines selecteren.
// Het element met id lblBericht selecteren.
const links = document.querySelectorAll('#engines a');
const lblBericht = document.querySelector('#lblBericht');
// Elke geselecteerde link afgaan.
links.forEach(lnk => {
    // Als er geklikt is op de link een anonieme functie starten.
    // De functie toont de inhoud van het geklikte element.
   lnk.addEventListener('click', function(e) {
        // Wat is er verschillend als je deze regel uit commentaar haalt?
        //e.preventDefault(); 
        lblBericht.innerHTML = `je hebt ${lnk.innerHTML} gekozen`;
   });
});