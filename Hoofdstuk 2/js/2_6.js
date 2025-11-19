// Selecteer de container waarin de knop geplaatst moet worden.
const buttonsContainer = document.getElementById('buttonsContainer');
// Functie om een nieuwe knop te maken en toe te voegen aan de container.
function createButton() {
    // Maak een nieuw 'button' element.
    const newButton = document.createElement('button');
    // Stel de tekst van de knop in.
    newButton.textContent = 'Klik mij';
    // Voeg een id toe aan de knop (optioneel).
    newButton.id = 'dynamicButton';
    // Voeg een CSS-klasse toe aan de knop voor styling (optioneel).
    newButton.className = 'custom-button';
    // Voeg een event listener toe om iets te doen wanneer de knop wordt aangeklikt.
    newButton.addEventListener('click', () => {
        alert('Je hebt op de knop geklikt!');
    });
    // Voeg de knop toe aan de container.
    buttonsContainer.appendChild(newButton);
}
// Roep de functie aan om de knop te creëren.
createButton();