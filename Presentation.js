const modale = document.getElementById("ma-modale");

document.getElementById("ouvrir").addEventListener("click", () => {
    modale.showModal();   // ouvre en mode modal
});

document.getElementById("fermer").addEventListener("click", () => {
    modale.close();       // ferme
});