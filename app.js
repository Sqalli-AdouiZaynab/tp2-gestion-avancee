function ajouterapprenant() {
    const champ = document.getElementById("nom");
        const nom = champ.value.trim();
        if (nom.length < 2) {
        alert("Le nom doit contenir au moins deux caractères.");
        return; 
    }
    if (nom === "") {
        alert("Veuillez saisir un nom.");
        return;
    }
    const element = document.createElement("li");
    element.textContent = nom;
    document.getElementById("liste").appendChild(element);
    champ.value = "";
}
