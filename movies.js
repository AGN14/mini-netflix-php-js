// movies.js

const MOVIES = [
    // --- CATÉGORIE 1 : ACTION ---
    {
        id: 1,
        titre: "Mad Max: Fury Road",
        catégorie: "Action",
        note: 4.8,
        image: "mad_max.jpg",
        description: "Dans un futur post-apocalyptique, Max s'allie à l'Impératrice Furiosa pour échapper au tyran Immortan Joe."
    },
    {
        id: 2,
        titre: "Mission: Impossible - Fallout",
        catégorie: "Action",
        note: 4.5,
        image: "mi_fallout.jpg",
        description: "Ethan Hunt et son équipe se retrouvent dans une course contre la montre après l'échec d'une mission."
    },

    // --- CATÉGORIE 2 : DRAME ---
    {
        id: 3,
        titre: "Forrest Gump",
        catégorie: "Drame",
        note: 4.7,
        image: "forrest_gump.jpg",
        description: "L'histoire touchante d'un homme simple qui traverse les événements marquants de l'histoire américaine."
    },
    {
        id: 4,
        titre: "La Ligne Verte",
        catégorie: "Drame",
        note: 4.9,
        image: "ligne_verte.jpg",
        description: "Un gardien de prison dans les années 30 découvre qu'un condamné à mort possède un don miraculeux."
    },

    // --- CATÉGORIE 3 : COMÉDIE ---
    {
        id: 5,
        titre: "Very Bad Trip",
        catégorie: "Comédie",
        note: 3.9,
        image: "very_bad_trip.jpg",
        description: "Trois amis se réveillent à Las Vegas après une soirée arrosée, sans souvenir et avec le marié disparu."
    },
    {
        id: 6,
        titre: "Le Dîner de Cons",
        catégorie: "Comédie",
        note: 4.3,
        image: "diner_de_cons.jpg",
        description: "Un éditeur organise des dîners où chaque participant doit amener l'invité le plus bête possible."
    },

    // --- CATÉGORIE 4 : ANIMATION ---
    {
        id: 7,
        titre: "Le Roi Lion",
        catégorie: "Animation",
        note: 4.6,
        image: "roi_lion.jpg",
        description: "Le jeune lion Simba doit faire face à son destin après avoir été chassé de la Terre des Lions."
    },
    {
        id: 8,
        titre: "Toy Story",
        catégorie: "Animation",
        note: 4.4,
        image: "toy_story.jpg",
        description: "L'arrivée d'un nouveau jouet met en péril la place de Woody, le jouet préféré d'Andy."
    },

    // --- CATÉGORIE 5 : SCIENCE-FICTION ---
    {
        id: 9,
        titre: "Inception",
        catégorie: "Science-fiction",
        note: 4.7,
        image: "inception.jpg",
        description: "Un voleur expérimenté est chargé d'une mission inverse : implanter une idée dans l'esprit de sa victime."
    },
    {
        id: 10,
        titre: "Blade Runner 2049",
        catégorie: "Science-fiction",
        note: 4.3,
        image: "blade_runner.jpg",
        description: "Trente ans après l'original, un nouveau 'blade runner' découvre un secret longtemps enterré."
    }
];