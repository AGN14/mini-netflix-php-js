# 🎬 Mini Netflix : Catalogue de Films (PHP/JS)

Salut ! Bienvenue sur le dépôt de notre projet Mini Netflix. J'ai monté toute la structure côté serveur et la base de la logique pour que tu puisses te concentrer sur l'aspect visuel.

On utilise **HTML, CSS, JavaScript** et on lance tout via **PHP sous XAMPP**.

---

## ⚙️ Mon Avancement (Logique & Structure)

J'ai terminé la partie la plus "back-end" du projet. Le site est stable et toutes les données sont chargées correctement.

### Ce que j'ai fait :

* **Structure de base :** J'ai mis en place l'intégralité du squelette (`index.php`), les liens CSS et les scripts.
* **Données (`movies.js`) :** Le catalogue complet des **10 films célèbres** est prêt, avec toutes les infos nécessaires (`titre`, `catégorie`, `note`, etc.).
* **Affichage (`script.js` & `style.css`) :**
    * La fonction `displayMovies()` génère dynamiquement la grille des films.
    * J'ai déjà inclus dans `style.css` un bon **layout de grille responsive** et l'intégralité de l'**effet hover** (assombrissement du poster et apparition des détails).
* **Fonctionnalité :** Le système de **Recherche en temps réel par Titre** est 100% opérationnel dans `script.js`. Tu peux déjà taper un titre et le catalogue se filtre instantanément.

### Ce qu'il me reste à faire (Logique JS) :

* **Filtre par Catégorie :** C'est le prochain point sur ma liste ! Je dois coder la logique pour que, lorsqu'on clique sur un bouton de catégorie, seuls les films correspondants s'affichent.
* **Logique Combinée :** Je dois m'assurer que la recherche par titre et le filtre par catégorie fonctionnent ensemble (par exemple : filtrer par "Action" **puis** chercher "Mission").

---

## 🎨 Ta Mission (Design / UI)

Mon code CSS (`style.css`) donne une bonne base, mais il faut maintenant lui donner du style et le rendre impeccable sur tous les appareils.

### 1. Amélioration Visuelle et Finitions

* **Sélection de Catégorie :** Les boutons de filtre existent, mais ils sont basiques. Peux-tu ajouter un style clair pour indiquer quelle catégorie est **active** (par exemple, un fond rouge vif ou une bordure) ?
* **Icônes :** Ajoutons des icônes pour la loupe (`#search-bar`) et peut-être des étoiles pour la `note` dans l'overlay, pour un aspect plus pro.
* **Typographie :** Assure-toi que la hiérarchie des titres (H1, titres de films, etc.) est claire et qu'on a un look Netflix cohérent.

### 2. Responsive Design

* **Optimisation Mobile :** Vois comment la grille se comporte sur téléphone. Est-ce que les marges sont bonnes ? Est-ce que les éléments de l'overlay ne sont pas trop serrés ?
* **Contrôles :** La barre de recherche et les boutons de filtre sont côte à côte. Sur un petit écran, il faudra probablement les afficher sur des lignes séparées (`flex-direction: column` avec des Media Queries) pour qu'ils soient faciles à utiliser.

---

## 🚀 Comment Lancer le Projet

1.  **Clonage :** Clone ce dépôt sur ta machine.
2.  **XAMPP :** Assure-toi qu'Apache est démarré.
3.  **Emplacement :** Place le dossier `mini_netflix` dans ton répertoire `htdocs`.
4.  **Lancement :** Ouvre ton navigateur et va sur : `http://localhost/mini_netflix/index.php`

