// Fonctionnalité de recherche en cours de développement
// Recherche d'un apprenant par son nom
// Commentaire inutile pour tester git revert
function ajouterapprenant() {
    const champ = document.getElementById("nom");
    const nom = champ.value.trim();
    if (nom === "") {
        alert("Veuillez saisir un nom.");
        return;
    }
    const element = document.createElement("li");
    element.textContent = nom;
    document.getElementById("liste").appendChild(element);
    champ.value = "";
}
