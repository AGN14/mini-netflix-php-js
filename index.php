<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Mini Netflix - PHP & JS</title>
    <link rel="stylesheet" href="style.css"> 
</head>
<body>

    <header>
        <h1>Mini Netflix</h1>
        
        <?php 
            // $current_year = date("Y");
            // echo "<p>Projet réalisé en $current_year</p>"; 
        ?>
        
        <div class="controls">
            <input type="text" id="search-bar" placeholder="Rechercher un film par titre...">
            
            <div id="category-filters">
                <button class="filter-btn" data-category="Tout">Tout</button>
                <button class="filter-btn" data-category="Action">Action</button>
                <button class="filter-btn" data-category="Drame">Drame</button>
                <button class="filter-btn" data-category="Comédie">Comédie</button>
                <button class="filter-btn" data-category="Animation">Animation</button>
                <button class="filter-btn" data-category="Science-fiction">Science-fiction</button>
            </div>
        </div>
    </header>

    <main>
        <h2>Notre Catalogue</h2>
        <section id="movies-grid" class="movie-catalog">
            </section>
    </main>

    <script src="movies.js"></script>
    <script src="script.js"></script>
</body>
</html>