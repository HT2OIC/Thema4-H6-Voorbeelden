document.getElementById("saveForm").addEventListener("submit", function(e) {
    e.preventDefault(); // voorkomt verversen van de pagina

    let naam = document.getElementById("naam").value;
    let leeftijd = document.getElementById("leeftijd").value;

    let persoon = {
        naam: naam,
        leeftijd: leeftijd
    };

    // opslaan als JSON string
    localStorage.setItem("persoon", JSON.stringify(persoon));

    document.getElementById("status").textContent = "Gegevens opgeslagen!";
});