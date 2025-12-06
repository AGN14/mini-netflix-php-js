// script.js

// 1. Cible l'élément dans le DOM où la grille sera insérée.
const moviesGrid = document.getElementById('movies-grid');

// 2. Cible l'input de recherche dans le DOM (Déclaration UNIQUE en haut)
const searchInput = document.getElementById('search-bar'); // GARDER CETTE LIGNE

/**
 * Génère et affiche les cartes de films dans la grille.
 * @param {Array<Object>} moviesList - Le tableau des films à afficher.
 */
function displayMovies(moviesList) {
    // ... Le corps de la fonction displayMovies() ...
    moviesGrid.innerHTML = ''; 

    moviesList.forEach(film => {
        const movieCardHTML = `
            <div class="movie-card" data-id="${film.id}">
                <div class="movie-poster">
                    <img src="./assets/images/${film.image}" alt="${film.titre}">
                    
                    <div class="movie-info-overlay">
                        <h3>${film.titre}</h3>
                        <p class="category-tag">${film.catégorie}</p>
                        <p class="rating">Note: ${film.note} / 5</p>
                        <p class="description-short">${film.description}</p>
                        <button class="view-more-btn">Voir plus</button>
                    </div>
                </div>
            </div>
        `;
        moviesGrid.innerHTML += movieCardHTML;
    });
}


/**
 * Filtre les films en fonction du terme de recherche et met à jour la grille.
 */
function handleSearch(event) {
    const searchTerm = event.target.value.toLowerCase();
    
    // FILTRAGE
    const filteredMovies = MOVIES.filter(film => {
        return film.titre.toLowerCase().includes(searchTerm);
    });
    
    displayMovies(filteredMovies);
}


// --- Exécution initiale et Écouteurs d'événements ---
document.addEventListener('DOMContentLoaded', () => {
    if (typeof MOVIES !== 'undefined') {
        // Affichage initial
        displayMovies(MOVIES);
        
        // Liaison de la fonction de recherche
        searchInput.addEventListener('input', handleSearch); 
        
    } else {
        console.error("Erreur: Le tableau MOVIES n'est pas défini.");
    }
});