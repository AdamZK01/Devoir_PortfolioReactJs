// ==========================================================
// Le Carnet Gourmand — Gestion des commentaires
// ==========================================================

// ---------- Sélection des éléments du DOM ----------

const form = document.querySelector("#comment-form");
const nameInput = document.querySelector("#name");
const commentInput = document.querySelector("#comment");
const errorMessage = document.querySelector("#error-message");
const commentsList = document.querySelector("#comments-list");

// ---------- Gestion du message d'erreur ----------

// Affiche un message d'erreur sous le formulaire
function showError(message) {
    errorMessage.textContent = message;
    errorMessage.classList.add("visible");
}

// Masque le message d'erreur
function hideError() {
    errorMessage.textContent = "";
    errorMessage.classList.remove("visible");
}

// ---------- Création d'un commentaire ----------

// Crée la carte d'un commentaire et l'ajoute à la liste
function addComment(name, text) {
    // Carte du commentaire
    const comment = document.createElement("div");
    comment.classList.add("comment");

    // Nom de l'auteur
    const author = document.createElement("p");
    author.classList.add("comment-author");
    author.textContent = name;

    // Texte du commentaire
    const content = document.createElement("p");
    content.classList.add("comment-text");
    content.textContent = text;

    // Bouton Supprimer
    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.classList.add("btn-delete");
    deleteButton.textContent = "🗑️ Supprimer";

    // Au clic, le commentaire est retiré de la page
    deleteButton.addEventListener("click", function () {
        comment.remove();
    });

    // Assemblage de la carte
    comment.appendChild(author);
    comment.appendChild(content);
    comment.appendChild(deleteButton);

    // Le nouveau commentaire est placé en haut de la liste
    commentsList.prepend(comment);
}

// ---------- Soumission du formulaire ----------

form.addEventListener("submit", function (event) {
    // Empêche le rechargement de la page
    event.preventDefault();

    // Récupération des valeurs saisies (sans les espaces inutiles)
    const name = nameInput.value.trim();
    const text = commentInput.value.trim();

    // Validation du nom
    if (name.length < 2) {
        showError("Le nom doit contenir au moins 2 caractères.");
        return;
    }

    // Validation du commentaire
    if (text.length < 10) {
        showError("Le commentaire doit contenir au moins 10 caractères.");
        return;
    }

    // Formulaire valide : ajout du commentaire et réinitialisation
    hideError();
    addComment(name, text);
    form.reset();
});
