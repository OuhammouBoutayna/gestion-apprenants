function afficherMessage() {
    document.getElementById("message").textContent =
        "Application prête à être utilisée !";
}
function rechercherApprenant() {
    const nom = document.getElementById("recherche").value.trim();
    document.getElementById("message").textContent =
        nom ? "Recherche de : " + nom : "Veuillez saisir un nom.";
}