// De elementen met id lblMessage en btnHello selecteren.
const lblMessage = document.querySelector('#lblMessage');
const btnHello = document.querySelector('#btnHello');

// De functie zegHallo aanmaken.
function zegHallo() {
   lblMessage.innerHTML = 'Hallo daar';
}

// Wanneer op de button geklikt wordt, de functie zegHallo oproepen.
btnHello.addEventListener('click', zegHallo);