document.getElementById("laadBtn").addEventListener("click", function() {

    let opgeslagen = localStorage.getItem("persoon");

    if (opgeslagen) {
        let persoon = JSON.parse(opgeslagen);

        document.getElementById("toonNaam").textContent = persoon.naam;
        document.getElementById("toonLeeftijd").textContent = persoon.leeftijd;
    } else {
        alert("Er zijn nog geen gegevens opgeslagen.");
    }
});