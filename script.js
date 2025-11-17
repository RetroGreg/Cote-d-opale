// ===== CONFIGURATION =====
const CONFIG = {
    map: {
        center: [50.7264, 1.6147],
        bounds: [[50.2, 1.3], [51.1, 2.4]],
        defaultZoom: 10,
        detailZoom: 13,
        maxZoom: 18,
        minZoom: 8
    },
    tour: {
        baseSpeed: 5000,
        minSpeed: 1000,
        maxSpeed: 10000
    },
    search: {
        minLength: 2,
        debounceDelay: 300
    },
    storage: {
        prefix: 'coteOpale_',
        keys: {
            darkMode: 'darkMode',
            favorites: 'favorites',
            visitedPlaces: 'visitedPlaces',
            tourSpeed: 'tourSpeed'
        }
    },
    animation: {
        duration: 300,
        easing: 'ease-out'
    }
};

// ===== ICON LIBRARY (SVG) =====
const ICONS = {
    // Categories
    leaf: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>',

    landmark: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 21 18 0"/><path d="m6 21 0-16"/><path d="m18 21 0-16"/><path d="m2 9 20 0"/><path d="M12 2v7"/><path d="M8 9V2"/><path d="M16 9V2"/></svg>',

    building: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="16" height="20" x="4" y="2" rx="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01"/><path d="M16 6h.01"/><path d="M12 6h.01"/><path d="M12 10h.01"/><path d="M12 14h.01"/><path d="M16 10h.01"/><path d="M16 14h.01"/><path d="M8 10h.01"/><path d="M8 14h.01"/></svg>',

    theater: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12a5 5 0 0 0 5 5 8 8 0 0 1 5 2 8 8 0 0 1 5-2 5 5 0 0 0 5-5V7h-5a8 8 0 0 0-5 2 8 8 0 0 0-5-2H2Z"/><path d="M6 11c1.5 0 3 .5 3 2-2 0-3 0-3-2Z"/><path d="M18 11c-1.5 0-3 .5-3 2 2 0 3 0 3-2Z"/></svg>',

    // Navigation
    map: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"/><path d="M15 5.764v15"/><path d="M9 3.236v15"/></svg>',

    target: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>',

    shuffle: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 18h1.4c1.3 0 2.5-.6 3.3-1.7l6.1-8.6c.7-1.1 2-1.7 3.3-1.7H22"/><path d="m18 2 4 4-4 4"/><path d="M2 6h1.9c1.5 0 2.9.9 3.6 2.2"/><path d="M22 18h-5.9c-1.3 0-2.6-.7-3.3-1.8l-.5-.8"/><path d="m18 14 4 4-4 4"/></svg>',

    // UI Elements
    home: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>',

    star: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',

    starFilled: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',

    moon: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>',

    sun: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>',

    mapPin: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/></svg>',

    waves: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/></svg>',

    cloud: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg>',

    // Actions
    navigation: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="3 11 22 2 13 21 11 13 3 11"/></svg>',

    search: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>',

    share: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><polyline points="16 6 12 2 8 6"/><line x1="12" x2="12" y1="2" y2="15"/></svg>',

    close: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>',

    chevronLeft: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>',

    chevronRight: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>',

    // Information icons
    clock: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',

    calendar: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/></svg>',

    globe: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>',

    phone: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',

    euro: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10h12"/><path d="M4 14h9"/><path d="M19 6a7.7 7.7 0 0 0-5.2-2A7.9 7.9 0 0 0 6 12a7.9 7.9 0 0 0 7.8 8 7.7 7.7 0 0 0 5.2-2"/></svg>',

    info: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>',

    accessibility: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="16" cy="4" r="1"/><path d="m18 19 1-7-6 1"/><path d="m5 8 3-3 5.5 3-2.36 3.5"/><path d="M4.24 14.5a5 5 0 0 0 6.88 6"/><path d="M13.76 17.5a5 5 0 0 0-6.88-6"/></svg>',

    parkingIcon: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 17V7h4a3 3 0 0 1 0 6H9"/></svg>',

    clockHours: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',

    book: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>',

    users: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',

    checkCircle: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="m9 11 3 3L22 4"/></svg>',

    mobile: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/></svg>'
};

// ===== CATEGORIES =====
const CATEGORIES = {
    nature: {
        color: '#28a745',
        icon: ICONS.leaf,
        label: 'Nature',
        description: 'Espaces naturels et paysages'
    },
    histoire: {
        color: '#dc3545',
        icon: ICONS.landmark,
        label: 'Histoire',
        description: 'Sites historiques et patrimoine'
    },
    villes: {
        color: '#007bff',
        icon: ICONS.building,
        label: 'Villes',
        description: 'Centres urbains et villages'
    },
    culture: {
        color: '#6f42c1',
        icon: ICONS.theater,
        label: 'Culture',
        description: 'Lieux culturels et événements'
    }
};

// ===== LOCATION DATA =====
const locations = [
    {
        id: 1,
        name: "Cap Blanc-Nez",
        coords: [50.9150, 1.7630],
        category: "nature",
        description: "Le Cap Blanc-Nez est une falaise de craie située sur la Côte d'Opale. Il offre une vue imprenable sur la Manche et les falaises de Douvres par temps clair.",
        longDescription: "Culminant à 134 mètres, le Cap Blanc-Nez est l'un des sites les plus emblématiques de la Côte d'Opale. Par temps clair, on peut apercevoir les côtes anglaises à seulement 34 km. Le site est classé Grand Site de France depuis 2011 et fait partie des sites des Deux Caps.",
        image: "blancnez.webp",
        tags: ["falaise", "vue panoramique", "randonnée", "Grand Site de France"],
        rating: 4.8,
        address: "Escalles, 62179 Wissant",
        visitTime: "2-3 heures",
        openingHours: "Accès libre 24h/24",
        price: "Gratuit",
        bestSeason: "Printemps-Été (avril à septembre)",
        amenities: ["sentiers balisés", "tables de pique-nique", "panneaux d'information"],
        parking: "Parking gratuit de 300 places",
        accessibility: "Sentier accessible aux personnes à mobilité réduite (boucle courte)",
        history: "Durant la Seconde Guerre mondiale, le Cap Blanc-Nez servit de point d'observation pour l'opération Seelöwe (invasion de l'Angleterre). Le site abrite le monument Dover Patrol commémorant la surveillance du détroit.",
        website: "https://www.lesdeuxcaps.fr",
        phone: "+33 3 21 21 62 22"
    },
    {
        id: 2,
        name: "Cap Gris-Nez",
        coords: [50.8685, 1.5963],
        category: "nature",
        description: "Le Cap Gris-Nez est une falaise rocheuse qui marque le point le plus proche de l'Angleterre. C'est un lieu idéal pour observer les oiseaux migrateurs.",
        longDescription: "Point le plus proche de l'Angleterre (28 km), le Cap Gris-Nez est un site exceptionnel pour l'observation des oiseaux migrateurs et du trafic maritime dans le détroit du Pas-de-Calais. Son phare de 72 mètres guide les navires depuis 1957.",
        image: "grisnez.webp",
        tags: ["falaise", "ornithologie", "phare", "vue mer"],
        rating: 4.7,
        address: "Audinghen, 62179",
        visitTime: "1-2 heures",
        openingHours: "Accès libre 24h/24 • Phare : 14h-18h (mai-sept)",
        price: "Gratuit • Phare : 4€/adulte",
        bestSeason: "Automne (migrations d'oiseaux)",
        amenities: ["phare visitable", "musée du Mur de l'Atlantique", "sentiers côtiers"],
        parking: "Parking gratuit",
        accessibility: "Sentiers non accessibles PMR (terrain accidenté)",
        history: "Le Cap Gris-Nez fut un point stratégique de la Ligne Maginot maritime. On y trouve encore de nombreux bunkers allemands de la Seconde Guerre mondiale, témoins du Mur de l'Atlantique.",
        website: "https://www.lesdeuxcaps.fr",
        phone: "+33 3 21 32 97 33"
    },
    {
        id: 3,
        name: "Wissant",
        coords: [50.8895, 1.6638],
        category: "nature",
        description: "Wissant est un charmant village de pêcheurs connu pour ses plages de sable fin et ses activités nautiques.",
        longDescription: "Nichée entre les deux caps, Wissant offre une immense plage de sable fin de 13 km, très prisée des amateurs de sports de glisse. Le village conserve son authenticité avec ses traditionnelles maisons de pêcheurs.",
        image: "wissant.webp",
        tags: ["plage", "kitesurf", "village", "sports nautiques"],
        rating: 4.6,
        address: "Place de la Mairie, 62179 Wissant",
        visitTime: "Demi-journée à journée complète",
        openingHours: "Plage accessible 24h/24",
        price: "Gratuit • Location matériel kite : à partir de 25€/h",
        bestSeason: "Été (juin à août) • Printemps pour le kitesurf",
        amenities: ["plage surveillée", "écoles de kitesurf", "restaurants", "commerces"],
        parking: "Parkings payants (2€/h en été)",
        accessibility: "Plage accessible PMR avec tapis de mise à l'eau",
        history: "Wissant était le port de départ des Romains vers la Bretagne (Britannia). Jules César y aurait embarqué en 55 av. J.-C. pour sa conquête de l'Angleterre.",
        website: "https://www.wissant.fr",
        phone: "+33 3 21 82 48 00"
    },
    {
        id: 4,
        name: "Baie de Canche",
        coords: [50.5184, 1.5833],
        category: "nature",
        description: "La Baie de Canche est une réserve naturelle offrant une grande diversité de paysages entre dunes, marais et estuaire.",
        longDescription: "Véritable mosaïque de milieux naturels, la Baie de Canche s'étend sur 1200 hectares. C'est un lieu privilégié pour l'observation des oiseaux migrateurs et des phoques.",
        image: "canche.webp",
        tags: ["réserve naturelle", "ornithologie", "estuaire", "phoques"],
        rating: 4.5,
        address: "Étaples-sur-Mer, 62630",
        visitTime: "3-4 heures",
        openingHours: "Accès libre • Maison de la Baie : 10h-12h30 / 14h-18h",
        price: "Gratuit • Visites guidées : 5€/adulte",
        bestSeason: "Toute l'année • Printemps-automne pour les oiseaux",
        amenities: ["sentiers balisés", "observatoires ornithologiques", "Maison de la Baie"],
        parking: "Parking gratuit à la Maison de la Baie",
        accessibility: "Sentiers partiellement accessibles PMR",
        history: "Au Moyen Âge, la Baie de Canche abritait le port de Quentovic, l'un des plus importants d'Europe du Nord pour le commerce avec l'Angleterre.",
        website: "https://www.eden62.fr",
        phone: "+33 3 21 84 57 77"
    },
    {
        id: 5,
        name: "Platier d'Oye",
        coords: [50.9830, 2.0833],
        category: "nature",
        description: "Le Platier d'Oye est une réserve naturelle située entre Calais et Dunkerque, zone humide d'importance internationale.",
        longDescription: "Classée réserve naturelle en 1987, cette zone humide de 391 hectares est une étape cruciale pour les oiseaux migrateurs. Plus de 320 espèces d'oiseaux y ont été recensées.",
        image: "oye.webp",
        tags: ["réserve naturelle", "migration", "zones humides", "ornithologie"],
        rating: 4.4,
        address: "Route de la Digue, 62215 Oye-Plage",
        visitTime: "2-3 heures",
        openingHours: "Accès libre • Visites guidées sur réservation",
        price: "Gratuit",
        bestSeason: "Printemps et automne (migrations)",
        amenities: ["observatoires", "sentiers pédagogiques", "panneaux explicatifs"],
        parking: "Parking gratuit",
        accessibility: "Sentiers non accessibles PMR (terrain naturel)",
        history: "Le site fut poldérisé au XVIIe siècle mais a retrouvé son caractère naturel. Pendant la guerre 1914-1918, c'était une zone stratégique du front.",
        website: "https://www.eden62.fr",
        phone: "+33 3 21 87 90 90"
    },
    {
        id: 6,
        name: "Dunes d'Écault",
        coords: [50.6663, 1.5755],
        category: "nature",
        description: "Les Dunes d'Écault sont un espace naturel protégé alliant dunes, forêt et plage.",
        longDescription: "S'étendant sur 57 hectares, ce site Natura 2000 offre un écosystème dunaire exceptionnel avec plus de 400 espèces végétales. La forêt domaniale d'Écault ajoute à sa diversité.",
        image: "dunes.webp",
        tags: ["dunes", "forêt", "sentiers", "biodiversité"],
        rating: 4.3,
        address: "Saint-Étienne-au-Mont, 62360",
        visitTime: "1-2 heures",
        openingHours: "Accès libre 24h/24",
        price: "Gratuit",
        bestSeason: "Printemps-été (floraisons)",
        amenities: ["sentiers balisés", "panneaux pédagogiques", "aire de pique-nique"],
        parking: "Parking gratuit (limité)",
        accessibility: "Sentiers sur sable, non accessibles PMR",
        history: "Ces dunes abritaient des blockhaus durant la Seconde Guerre mondiale. Aujourd'hui, elles sont protégées pour préserver leur riche biodiversité florale.",
        phone: "+33 3 21 87 83 83"
    },
    {
        id: 7,
        name: "Château d'Hardelot",
        coords: [50.6656, 1.6150],
        category: "histoire",
        description: "Le Château d'Hardelot est un château médiéval restauré.",
        image: "chateauhardelot.webp",
        tags: ["château", "histoire", "expositions"],
        rating: 4.6,
        address: "1 Rue de la Source, 62360 Condette",
        visitTime: "1h30-2 heures",
        openingHours: "Avril à septembre : 10h-18h. Octobre à mars : 14h-17h30. Fermé le lundi (sauf juillet-août)",
        price: "Plein tarif : 8€, Réduit : 5€, Gratuit -18 ans",
        bestSeason: "Toute l'année (expositions et concerts réguliers)",
        amenities: ["Centre culturel", "Expositions", "Concerts", "Théâtre anglais", "Jardin médiéval"],
        parking: "Parking gratuit de 150 places",
        accessibility: "Accessible aux personnes à mobilité réduite (rez-de-chaussée uniquement)",
        history: "Reconstruit en 1848 dans le style néo-Tudor, le château abrite aujourd'hui un centre culturel franco-britannique. Son architecture unique mélange histoire médiévale et romantisme victorien.",
        website: "https://www.chateau-hardelot.fr",
        phone: "+33 3 21 21 73 65"
    },
    {
        id: 8,
        name: "Citadelle de Montreuil",
        coords: [50.4656, 1.7578],
        category: "histoire",
        description: "La Citadelle de Montreuil est une forteresse du XVIe siècle.",
        image: "citadelle.webp",
        tags: ["fortification", "architecture militaire"],
        rating: 4.5,
        address: "Citadelle Royale, 62170 Montreuil-sur-Mer",
        visitTime: "1h30-2 heures",
        openingHours: "Avril à octobre : 10h-12h30 et 14h-18h. Novembre à mars : 14h-17h",
        price: "Plein tarif : 6€, Réduit : 4€, Gratuit -12 ans",
        bestSeason: "Printemps-été (visites guidées et spectacles)",
        amenities: ["Visites guidées", "Remparts accessibles", "Expositions", "Point de vue panoramique"],
        parking: "Parking gratuit à proximité",
        accessibility: "Partiellement accessible (remparts non accessibles PMR)",
        history: "Édifiée entre 1567 et 1673, la citadelle fut renforcée par Vauban. Elle servit de prison au XIXe siècle et inspira Victor Hugo pour Les Misérables.",
        website: "https://www.tourisme-montreuillois.com",
        phone: "+33 3 21 06 04 27"
    },
    {
        id: 9,
        name: "Musée de la Seconde Guerre Mondiale",
        coords: [50.8147, 1.6025],
        category: "histoire",
        description: "Musée retraçant l'histoire de la Seconde Guerre mondiale dans la région.",
        image: "musee.webp",
        tags: ["musée", "WW2", "histoire"],
        rating: 4.4,
        address: "Route de Calais, 62250 Ambleteuse",
        visitTime: "1h30-2 heures",
        openingHours: "Avril à septembre : 10h-18h tous les jours. Octobre à mars : 10h-17h (fermé le lundi)",
        price: "Plein tarif : 9€, Réduit : 7€, Enfant (6-12 ans) : 5€",
        bestSeason: "Toute l'année (collection permanente + expositions temporaires)",
        amenities: ["Collection de 5000 objets", "Scènes reconstituées", "Véhicules militaires", "Audioguides", "Boutique"],
        parking: "Parking gratuit de 100 places",
        accessibility: "Accessible aux personnes à mobilité réduite",
        history: "Le musée présente plus de 5000 objets authentiques et reconstitue la vie quotidienne sous l'Occupation. Il abrite notamment une impressionnante collection de véhicules et uniformes.",
        website: "https://www.musee-39-45.com",
        phone: "+33 3 21 87 33 01"
    },
    {
        id: 10,
        name: "Blockhaus d'Équihen-Plage",
        coords: [50.6792, 1.5856],
        category: "histoire",
        description: "Vestige de la Seconde Guerre Mondiale sur la plage.",
        image: "blockhaus.webp",
        tags: ["WW2", "Mur de l'Atlantique"],
        rating: 4.2,
        address: "Plage d'Équihen, 62224 Équihen-Plage",
        visitTime: "30 min - 1 heure",
        openingHours: "Accès libre 24h/24",
        price: "Gratuit",
        bestSeason: "Marée basse (pour accès optimal)",
        amenities: ["Panneaux d'information", "Plage à proximité", "Point de vue historique"],
        parking: "Parking gratuit en front de mer",
        accessibility: "Accès par la plage (non accessible PMR en fauteuil)",
        history: "Ces blockhaus du Mur de l'Atlantique, construits en 1942-1943, s'enfoncent progressivement dans le sable en raison de l'érosion côtière. Ils témoignent de la fortification allemande du littoral.",
        phone: "+33 3 21 99 09 00"
    },
    {
        id: 11,
        name: "Cimetière militaire de Wimereux",
        coords: [50.7706, 1.6068],
        category: "histoire",
        description: "Lieu de mémoire pour les soldats de la Première Guerre Mondiale.",
        image: "cimetiere.webp",
        tags: ["mémorial", "WW1", "Commonwealth"],
        rating: 4.7,
        address: "Rue Nouvelle, 62930 Wimereux",
        visitTime: "30 min - 1 heure",
        openingHours: "Accès libre 24h/24",
        price: "Gratuit",
        bestSeason: "Toute l'année (cérémonies le 11 novembre)",
        amenities: ["Registre des tombes", "Panneaux historiques", "Jardin commémoratif"],
        parking: "Parking gratuit à l'entrée",
        accessibility: "Accessible aux personnes à mobilité réduite",
        history: "Ce cimetière du Commonwealth abrite 2 847 tombes de soldats britanniques morts durant la Première Guerre mondiale. Le lieutenant-colonel John McCrae, auteur du poème 'In Flanders Fields', y est enterré.",
        website: "https://www.cwgc.org",
        phone: "+33 1 60 14 12 90"
    },
    {
        id: 12,
        name: "Boulogne-sur-Mer (Nausicaá)",
        coords: [50.7264, 1.6147],
        category: "villes",
        description: "Ville portuaire avec Nausicaá, l'un des plus grands aquariums d'Europe.",
        image: "nausicaa.webp",
        tags: ["aquarium", "port", "vieille ville"],
        rating: 4.8,
        address: "Boulevard Sainte-Beuve, 62200 Boulogne-sur-Mer",
        visitTime: "3-4 heures (Nausicaá)",
        openingHours: "9h30-18h30 (horaires étendus en été). Fermé 3 semaines en janvier",
        price: "Adulte : 32,50€, Enfant (3-12 ans) : 24€, Gratuit -3 ans",
        bestSeason: "Toute l'année (éviter les vacances scolaires pour moins d'affluence)",
        amenities: ["10 000 animaux marins", "Bassin de 10 millions de litres", "Mantas et requins", "Restaurant", "Boutique", "Audioguide"],
        parking: "Parking payant à proximité (5€/jour)",
        accessibility: "Entièrement accessible aux personnes à mobilité réduite",
        history: "Nausicaá, ouvert en 1991, est le plus grand aquarium d'Europe avec 60 000 visiteurs par an. Il abrite le plus grand bassin d'Europe (10 000 m³) depuis 2018.",
        website: "https://www.nausicaa.fr",
        phone: "+33 3 21 30 99 99"
    },
    {
        id: 13,
        name: "Le Touquet-Paris-Plage",
        coords: [50.5214, 1.5820],
        category: "villes",
        description: "Station balnéaire élégante avec plages et villas Belle Époque.",
        image: "touquet.webp",
        tags: ["station balnéaire", "architecture", "golf"],
        rating: 4.7,
        address: "Palais de l'Europe, 62520 Le Touquet-Paris-Plage",
        visitTime: "Demi-journée à journée complète",
        openingHours: "Accès libre (Office de Tourisme : 9h30-12h30 et 14h-18h)",
        price: "Gratuit (hors activités payantes)",
        bestSeason: "Toute l'année (été pour la plage, automne pour le golf)",
        amenities: ["12 km de plage", "3 golfs 18 trous", "Casino", "Marché couvert", "Centre équestre", "Thalasso"],
        parking: "Parkings payants en centre-ville (gratuit en périphérie)",
        accessibility: "Centre-ville accessible PMR, plage avec tiralo",
        history: "Surnommée 'Paris-Plage' dès 1882, la station accueillit l'élite parisienne et britannique. Elle conserve plus de 1000 villas de style anglo-normand et Art déco.",
        website: "https://www.letouquet.com",
        phone: "+33 3 21 06 72 00"
    },
    {
        id: 14,
        name: "Berck-sur-Mer",
        coords: [50.4021, 1.5639],
        category: "villes",
        description: "Station balnéaire réputée pour son festival de cerfs-volants.",
        image: "berck.webp",
        tags: ["plage", "cerfs-volants", "char à voile"],
        rating: 4.5,
        address: "Place de l'Entonnoir, 62600 Berck",
        visitTime: "Demi-journée",
        openingHours: "Accès libre (Office de Tourisme : 9h-12h30 et 14h-18h)",
        price: "Gratuit (hors activités payantes)",
        bestSeason: "Printemps (Rencontres Internationales de Cerfs-Volants en avril)",
        amenities: ["12 km de plage", "Char à voile", "Longe-côte", "Véloroute", "Parc d'attractions Bagatelle"],
        parking: "Parkings gratuits en front de mer",
        accessibility: "Accessible PMR, plages avec tiralo et hippocampe",
        history: "Les Rencontres Internationales de Cerfs-Volants, créées en 1987, attirent plus de 500 000 visiteurs chaque année. Berck fut également une station climatique réputée au XIXe siècle.",
        website: "https://www.berck-sur-mer.com",
        phone: "+33 3 21 09 50 00"
    },
    {
        id: 15,
        name: "Audresselles",
        coords: [50.8238, 1.5936],
        category: "villes",
        description: "Village de pêcheurs pittoresque avec maisons traditionnelles.",
        image: "Audresselles.webp",
        tags: ["village", "pêche", "fruits de mer"],
        rating: 4.6,
        address: "Rue de la Mer, 62164 Audresselles",
        visitTime: "2-3 heures",
        openingHours: "Accès libre (restaurants ouverts midi et soir)",
        price: "Gratuit",
        bestSeason: "Été (pour les restaurants de fruits de mer)",
        amenities: ["Plage", "Restaurants de fruits de mer", "Sentier de randonnée", "Port de pêche artisanale"],
        parking: "Parking gratuit au village",
        accessibility: "Village accessible PMR, plage avec rampe",
        history: "Audresselles est l'un des derniers villages de pêcheurs authentiques de la Côte d'Opale. Ses maisons colorées et ses flobart (bateaux traditionnels) témoignent d'un patrimoine maritime vivant.",
        website: "https://www.audresselles.fr",
        phone: "+33 3 21 32 93 93"
    },
    {
        id: 16,
        name: "Saint-Omer",
        coords: [50.7466, 2.2566],
        category: "villes",
        description: "Ville historique avec cathédrale gothique et canaux.",
        image: "StOmer.webp",
        tags: ["patrimoine", "cathédrale", "marais"],
        rating: 4.5,
        address: "Place Foch, 62500 Saint-Omer",
        visitTime: "Demi-journée",
        openingHours: "Accès libre (Office de Tourisme : 9h30-12h30 et 14h-18h)",
        price: "Gratuit (musées payants)",
        bestSeason: "Toute l'année (marais en barque au printemps-été)",
        amenities: ["Cathédrale Notre-Dame", "Marais audomarois", "Musées", "Jardins publics", "Balades en bacôve"],
        parking: "Parkings gratuits et payants en centre-ville",
        accessibility: "Centre-ville accessible PMR",
        history: "Fondée au VIIe siècle, Saint-Omer fut une place forte stratégique. Sa cathédrale Notre-Dame, classée monument historique, abrite un remarquable Grand Orgue du XVIIIe siècle.",
        website: "https://www.tourisme-saintomer.com",
        phone: "+33 3 21 98 08 51"
    },
    {
        id: 17,
        name: "Montreuil-sur-Mer",
        coords: [50.4644, 1.7615],
        category: "villes",
        description: "Ville fortifiée avec remparts bien conservés.",
        image: "montreuil.webp",
        tags: ["cité médiévale", "remparts", "Victor Hugo"],
        rating: 4.7,
        address: "Place Darnétal, 62170 Montreuil-sur-Mer",
        visitTime: "Demi-journée",
        openingHours: "Accès libre (Citadelle : 10h-18h en été)",
        price: "Gratuit (Citadelle : 6€)",
        bestSeason: "Printemps-été (festival Les Misérables en juillet)",
        amenities: ["Remparts du XIIIe siècle", "Citadelle", "Églises", "Restaurants gastronomiques", "Boutiques d'artisans"],
        parking: "Parkings gratuits hors remparts",
        accessibility: "Centre-ville pavé, partiellement accessible PMR",
        history: "Ancienne ville fortifiée, Montreuil inspira Victor Hugo pour Les Misérables. Ses remparts de 2 km offrent une vue panoramique sur la vallée de la Canche.",
        website: "https://www.tourisme-montreuillois.com",
        phone: "+33 3 21 06 04 27"
    },
    {
        id: 18,
        name: "Musée Sandelin",
        coords: [50.7466, 2.2571],
        category: "culture",
        description: "Musée d'art et d'objets historiques à Saint-Omer.",
        image: "Sandelin.webp",
        tags: ["musée", "beaux-arts", "céramique"],
        rating: 4.4,
        address: "14 Rue Carnot, 62500 Saint-Omer",
        visitTime: "1h30-2 heures",
        openingHours: "Mercredi-dimanche : 10h-12h et 14h-18h. Fermé lundi-mardi",
        price: "Plein tarif : 5€, Réduit : 3€, Gratuit -18 ans et 1er dimanche du mois",
        bestSeason: "Toute l'année",
        amenities: ["Collection de céramiques", "Peintures flamandes", "Orfèvrerie", "Jardin du XVIIIe", "Boutique"],
        parking: "Parking public à 200m",
        accessibility: "Accessible aux personnes à mobilité réduite",
        history: "Installé dans un hôtel particulier du XVIIIe siècle, le musée abrite une exceptionnelle collection de céramiques et le célèbre 'Pied de croix de Saint-Bertin', chef-d'œuvre d'orfèvrerie du XIIe siècle.",
        website: "https://www.musees-saint-omer.fr",
        phone: "+33 3 21 38 00 94"
    },
    {
        id: 19,
        name: "Festival de cerfs-volants",
        coords: [50.4021, 1.5639],
        category: "culture",
        description: "Festival international de cerfs-volants de Berck.",
        image: "cerfvolants.webp",
        tags: ["festival", "événement", "spectacle"],
        rating: 4.9,
        address: "Plage de Berck-sur-Mer, 62600 Berck",
        visitTime: "Journée complète",
        openingHours: "Mi-avril (10 jours). Horaires : 10h-18h",
        price: "Gratuit",
        bestSeason: "Avril (dates exactes variables chaque année)",
        amenities: ["500 000 visiteurs", "Cerfs-volants géants", "Spectacles nocturnes", "Ateliers pour enfants", "Restauration sur place"],
        parking: "Parkings gratuits aménagés pour l'événement",
        accessibility: "Accès plage difficile PMR (sable)",
        history: "Créées en 1987, les Rencontres Internationales de Cerfs-Volants sont devenues l'un des plus grands festivals au monde. Plus de 1000 cervolistes venant de 50 pays participent chaque année.",
        website: "https://www.cerf-volant-berck.com",
        phone: "+33 3 21 09 50 00"
    },
    {
        id: 20,
        name: "Fort Mahon",
        coords: [50.8116, 1.6113],
        category: "culture",
        description: "Fortification côtière du XVIIe siècle.",
        image: "fortmahon.webp",
        tags: ["fort", "Vauban", "architecture militaire"],
        rating: 4.3,
        address: "Fort d'Ambleteuse, 62164 Ambleteuse",
        visitTime: "1 heure",
        openingHours: "Juillet-août : 14h30-18h30 tous les jours. Reste de l'année : visites guidées sur RDV",
        price: "Plein tarif : 5€, Réduit : 3€, Gratuit -12 ans",
        bestSeason: "Été (visites guidées régulières)",
        amenities: ["Fortification Vauban", "Expositions historiques", "Point de vue sur la mer", "Visites guidées"],
        parking: "Parking gratuit à 300m",
        accessibility: "Partiellement accessible (escaliers)",
        history: "Construit en 1680 par Vauban sur ordre de Louis XIV, ce fort défendait l'embouchure de la Slack. Il est l'un des rares exemples de fort Vauban sur îlot rocheux en France.",
        website: "https://www.ambleteuse.fr",
        phone: "+33 3 21 87 33 01"
    },
    {
        id: 21,
        name: "Forêt de Desvres",
        coords: [50.6667, 1.8333],
        category: "culture",
        description: "Espace naturel avec sentiers de randonnée.",
        image: "foret.webp",
        tags: ["forêt", "randonnée", "nature"],
        rating: 4.2,
        address: "Forêt Domaniale de Desvres, 62240 Desvres",
        visitTime: "2-4 heures",
        openingHours: "Accès libre 24h/24",
        price: "Gratuit",
        bestSeason: "Printemps (floraison) et automne (couleurs)",
        amenities: ["Sentiers balisés", "VTT", "Équitation", "Aires de pique-nique", "Observation de la faune"],
        parking: "Parkings gratuits à plusieurs entrées",
        accessibility: "Chemins forestiers accessibles PMR (principaux axes)",
        history: "Cette forêt de 1 200 hectares est l'une des plus importantes du Pas-de-Calais. Elle abrite une faune riche (chevreuils, sangliers) et une flore variée dont des orchidées sauvages.",
        phone: "+33 3 21 83 20 20"
    },
    {
        id: 22,
        name: "Rang-du-Fliers",
        coords: [50.4216, 1.6343],
        category: "culture",
        description: "Commune connue pour ses marchés locaux.",
        image: "rangduflier.webp",
        tags: ["marché", "produits locaux", "terroir"],
        rating: 4.0,
        address: "Place de la Mairie, 62180 Rang-du-Fliers",
        visitTime: "1-2 heures",
        openingHours: "Marché : jeudi matin 8h-13h",
        price: "Gratuit",
        bestSeason: "Toute l'année (marché hebdomadaire)",
        amenities: ["Marché traditionnel", "Produits du terroir", "Commerces locaux", "Parc de Bagatelle à proximité"],
        parking: "Parking gratuit place du marché",
        accessibility: "Centre-bourg accessible PMR",
        history: "Village typique du Pas-de-Calais, Rang-du-Fliers tire son nom des 'fliers' (zones marécageuses). Son marché hebdomadaire perpétue la tradition des marchés ruraux de la région.",
        phone: "+33 3 21 84 34 80"
    },
    {
        id: 23,
        name: "Hardelot-Plage",
        coords: [50.6253, 1.5722],
        category: "culture",
        description: "Station balnéaire avec plage de sable fin.",
        image: "hardelot.webp",
        tags: ["plage", "station balnéaire", "golf"],
        rating: 4.5,
        address: "Avenue François 1er, 62152 Neufchâtel-Hardelot",
        visitTime: "Demi-journée à journée complète",
        openingHours: "Accès libre 24h/24",
        price: "Gratuit (hors activités payantes)",
        bestSeason: "Été (plage) et toute l'année (golf)",
        amenities: ["2 km de plage", "2 golfs 18 trous", "Centre équestre", "Char à voile", "Restaurants", "Spa"],
        parking: "Parkings gratuits en front de mer",
        accessibility: "Plage accessible PMR avec tiralo",
        history: "Station balnéaire créée au début du XXe siècle, Hardelot est réputée pour ses villas anglo-normandes et ses deux golfs classés parmi les meilleurs d'Europe. La plage accueillit les premiers bains de mer thérapeutiques.",
        website: "https://www.hardelot-tourisme.com",
        phone: "+33 3 21 83 51 02"
    },
    {
        id: 24,
        name: "Hesdin",
        coords: [50.3743, 2.0415],
        category: "culture",
        description: "Ville historique avec centre-ville médiéval.",
        image: "hesdin.webp",
        tags: ["patrimoine", "médiéval", "marché"],
        rating: 4.1,
        address: "Place d'Armes, 62140 Hesdin",
        visitTime: "2-3 heures",
        openingHours: "Accès libre (Office de Tourisme : 9h-12h et 14h-17h)",
        price: "Gratuit",
        bestSeason: "Toute l'année (marché du jeudi matin)",
        amenities: ["Hôtel de ville du XVIe siècle", "Église Notre-Dame", "Marché traditionnel", "Commerces", "Restaurants"],
        parking: "Parkings gratuits en centre-ville",
        accessibility: "Centre-ville accessible PMR",
        history: "Fondée au XIIIe siècle par Philippe Auguste, Hesdin conserve un riche patrimoine architectural. Son hôtel de ville Renaissance et sa grande place sont classés monuments historiques.",
        website: "https://www.tourisme7vallees.com",
        phone: "+33 3 21 86 19 19"
    },
    {
        id: 25,
        name: "Marais Audomarois",
        coords: [50.7466, 2.2566],
        category: "culture",
        description: "Zone humide protégée unique en France.",
        image: "marais.webp",
        tags: ["marais", "biodiversité", "balade en barque"],
        rating: 4.6,
        address: "Clairmarais, 62500 Saint-Omer",
        visitTime: "2-3 heures",
        openingHours: "Balades en bacôve : avril-octobre, 10h-18h (sur réservation)",
        price: "Balade en bacôve : 8-12€ par personne",
        bestSeason: "Printemps-été (floraison et oiseaux)",
        amenities: ["3 726 hectares de marais", "Balades en bacôve", "Sentiers balisés", "Observation ornithologique", "Maison du Marais"],
        parking: "Parkings gratuits à Clairmarais",
        accessibility: "Maison du Marais accessible PMR, bacôves adaptées disponibles",
        history: "Seul marais maraîcher habité de France, le Marais Audomarois est cultivé depuis le Moyen Âge. Classé Réserve de Biosphère UNESCO, il abrite 230 espèces d'oiseaux et une agriculture unique sur parcelles aquatiques.",
        website: "https://www.emarais.fr",
        phone: "+33 3 21 11 96 10"
    }
];

// ===== UTILITY FUNCTIONS =====
class Utils {
    static debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    static formatTime(seconds) {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }

    static calculateDistance(coords1, coords2) {
        const R = 6371; // Earth radius in km
        const dLat = (coords2[0] - coords1[0]) * Math.PI / 180;
        const dLon = (coords2[1] - coords1[1]) * Math.PI / 180;
        const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
                  Math.cos(coords1[0] * Math.PI / 180) * Math.cos(coords2[0] * Math.PI / 180) *
                  Math.sin(dLon/2) * Math.sin(dLon/2);
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
        return R * c;
    }

    static getUrlParameter(name) {
        const params = new URLSearchParams(window.location.search);
        return params.get(name);
    }

    static updateUrl(params) {
        const url = new URL(window.location);
        Object.keys(params).forEach(key => {
            if (params[key] === null) {
                url.searchParams.delete(key);
            } else {
                url.searchParams.set(key, params[key]);
            }
        });
        window.history.pushState({}, '', url);
    }


    static createElement(tag, className, content = '') {
        const element = document.createElement(tag);
        if (className) element.className = className;
        if (content) element.innerHTML = content;
        return element;
    }

    static getLocationById(id) {
        return locations.find(l => l.id === id);
    }

    static getLocationIndex(location) {
        return locations.indexOf(location);
    }

    static buildShareUrl(locationId) {
        return `${window.location.origin}${window.location.pathname}?location=${locationId}`;
    }

    static createInfoItem(icon, label, value) {
        return `<div class="info-item">
            <span class="info-icon">${icon}</span>
            <span><strong>${label}:</strong> ${value}</span>
        </div>`;
    }
}

// ===== STORAGE MANAGER =====
class StorageManager {
    constructor(prefix) {
        this.prefix = prefix;
    }

    get(key) {
        try {
            const item = localStorage.getItem(this.prefix + key);
            return item ? JSON.parse(item) : null;
        } catch {
            return null;
        }
    }

    set(key, value) {
        try {
            localStorage.setItem(this.prefix + key, JSON.stringify(value));
            return true;
        } catch {
            return false;
        }
    }

    remove(key) {
        localStorage.removeItem(this.prefix + key);
    }

    clear() {
        Object.keys(localStorage)
            .filter(key => key.startsWith(this.prefix))
            .forEach(key => localStorage.removeItem(key));
    }
}

// ===== TOAST NOTIFICATION SYSTEM =====
class Toast {
    static show(message, type = 'info', duration = 3000) {
        const container = document.getElementById('toast-container');
        const toast = Utils.createElement('div', `toast toast-${type}`);
        
        const icons = {
            success: '✅',
            error: '❌',
            warning: '⚠️',
            info: 'ℹ️'
        };
        
        const iconSpan = Utils.createElement('span', 'toast-icon', icons[type]);
        const messageSpan = Utils.createElement('span', 'toast-message', message);
        
        toast.appendChild(iconSpan);
        toast.appendChild(messageSpan);
        container.appendChild(toast);
        
        // Trigger animation
        requestAnimationFrame(() => {
            toast.classList.add('show');
        });
        
        // Auto remove
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 300);
        }, duration);
    }
}

// ===== APPLICATION STATE =====
class AppState {
    constructor() {
        this.storage = new StorageManager(CONFIG.storage.prefix);
        this.currentView = 'home';
        this.currentLocationIndex = 0;
        this.isPlaying = false;
        this.isDarkMode = this.storage.get(CONFIG.storage.keys.darkMode) ?? false;
        this.activeFilters = new Set(Object.keys(CATEGORIES));
        this.favorites = new Set(this.storage.get(CONFIG.storage.keys.favorites) ?? []);
        this.visitedPlaces = new Set(this.storage.get(CONFIG.storage.keys.visitedPlaces) ?? []);
        this.tourSpeed = this.storage.get(CONFIG.storage.keys.tourSpeed) ?? 2;
        this.tourInterval = null;
        this.tourStartTime = null;
        this.searchResults = [];
        this.routeControl = null;
    }

    setDarkMode(enabled) {
        this.isDarkMode = enabled;
        this.storage.set(CONFIG.storage.keys.darkMode, enabled);
        document.body.classList.toggle('dark-mode', enabled);
    }

    toggleFavorite(locationId) {
        if (this.favorites.has(locationId)) {
            this.favorites.delete(locationId);
            Toast.show('Retiré des favoris', 'info');
        } else {
            this.favorites.add(locationId);
            Toast.show('Ajouté aux favoris', 'success');
        }
        this.storage.set(CONFIG.storage.keys.favorites, Array.from(this.favorites));
        return this.favorites.has(locationId);
    }

    markAsVisited(locationId) {
        this.visitedPlaces.add(locationId);
        this.storage.set(CONFIG.storage.keys.visitedPlaces, Array.from(this.visitedPlaces));
    }

    setTourSpeed(speed) {
        this.tourSpeed = speed;
        this.storage.set(CONFIG.storage.keys.tourSpeed, speed);
    }

    getTourDelay() {
        const speedMap = {
            1: 20000, 2: 15000, 3: 12000, 4: 10000, 5: 8000,
            6: 7000, 7: 6000, 8: 5000, 9: 4000, 10: 3000
        };
        return speedMap[this.tourSpeed] ?? 15000;
    }
}

// ===== MAIN APPLICATION =====
class CoteOpaleMap {
    constructor() {
        this.state = new AppState();
        this.map = null;
        this.markers = [];
        this.markerLayer = null;
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.setupMobileMenu();
        this.applyDarkMode();
        this.checkUrlParameters();
        this.updateFavoritesDisplay();
    }

    // ===== EVENT LISTENERS =====
    setupEventListeners() {
        // Navigation
        this.addClickListener('start-map', () => this.showMap());
        this.addClickListener('start-tour', () => this.startTour());
        this.addClickListener('start-random', () => this.showRandomLocation());
        
        // Popup controls
        this.addClickListener('popup-close', () => this.closeDetail());
        this.addClickListener('popup-favorite', () => this.toggleCurrentFavorite());
        this.addClickListener('popup-share', () => this.shareLocation());
        this.addClickListener('popup-directions', () => this.showDirections());
        this.addClickListener('popup-weather', () => this.showWeather());
        this.addClickListener('popup-nearby', () => this.showNearby());
        
        // Tour controls
        this.addClickListener('tour-play-pause', () => this.toggleTour());
        this.addClickListener('tour-stop', () => this.stopTour());
        this.addClickListener('tour-restart', () => this.restartTour());
        this.addClickListener('tour-next', () => this.nextTourLocation(true));
        this.addClickListener('tour-prev', () => this.previousTourLocation());
        this.addClickListener('tour-toggle', () => this.toggleTourAdvanced());
        
        // Tour speed
        const speedSlider = document.getElementById('tour-speed-slider');
        speedSlider?.addEventListener('input', (e) => this.handleSpeedChange(e));
        
        // Search
        const searchInput = document.getElementById('search-input');
        searchInput?.addEventListener('input', 
            Utils.debounce((e) => this.handleSearch(e.target.value), CONFIG.search.debounceDelay)
        );
        this.addClickListener('search-clear', () => this.clearSearch());
        
        // Dark mode
        this.addClickListener('dark-mode-toggle', () => this.toggleDarkMode());
        
        // Share modal
        document.querySelectorAll('.share-option').forEach(btn => {
            btn.addEventListener('click', (e) => this.handleShare(e.target.dataset.share));
        });
        this.addClickListener('modal-close', () => this.closeShareModal());
        
        // Keyboard
        document.addEventListener('keydown', (e) => this.handleKeyboard(e));
        
        // Window events
        window.addEventListener('resize', () => this.handleResize());
        window.addEventListener('popstate', () => this.checkUrlParameters());
    }

    addClickListener(id, handler) {
        document.getElementById(id)?.addEventListener('click', handler);
    }

    // ===== URL HANDLING =====
    checkUrlParameters() {
        const locationId = Utils.getUrlParameter('location');
        if (locationId) {
            const location = Utils.getLocationById(parseInt(locationId));
            if (location) {
                this.showMap();
                setTimeout(() => {
                    this.showLocationDetail(location, Utils.getLocationIndex(location));
                }, 500);
            }
        }
    }


    // ===== MAP INITIALIZATION =====
    showMap() {
        this.state.currentView = 'map';
        document.getElementById('home').style.display = 'none';
        document.getElementById('map').style.display = 'block';
        
        if (!this.map) {
            this.initializeMap();
        }
        
        setTimeout(() => this.map.invalidateSize(), 100);
    }

    initializeMap() {
        // Initialize map
        this.map = L.map('map', {
            center: CONFIG.map.center,
            zoom: CONFIG.map.defaultZoom,
            maxBounds: CONFIG.map.bounds,
            maxBoundsViscosity: 1.0,
            zoomControl: false,
            minZoom: CONFIG.map.minZoom,
            maxZoom: CONFIG.map.maxZoom
        });

        // Add zoom control
        L.control.zoom({ position: 'topright' }).addTo(this.map);

        // Add tile layer
        this.addTileLayer();
        
        // Create marker layer
        this.markerLayer = L.layerGroup().addTo(this.map);
        
        // Add markers
        this.addLocationMarkers();

        // Add controls
        this.addMapControls();

        // Update mobile filters
        this.updateMobileFilters();
    }

    addTileLayer() {
        const tileUrl = this.state.isDarkMode 
            ? 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png'
            : 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';
        
        L.tileLayer(tileUrl, {
            attribution: '© OpenStreetMap contributors',
            maxZoom: 19
        }).addTo(this.map);
    }

    addLocationMarkers() {
        locations.forEach((location, index) => {
            const marker = this.createLocationMarker(location, index);
            this.markers.push(marker);
            this.markerLayer.addLayer(marker);
        });
    }

    createLocationMarker(location, index) {
        const category = CATEGORIES[location.category];
        const isVisited = this.state.visitedPlaces.has(location.id);
        const isFavorite = this.state.favorites.has(location.id);
        
        // Create custom icon
        const iconHtml = this.createMarkerIconHtml(category, isVisited, isFavorite, location.category);
        
        const icon = L.divIcon({
            className: 'custom-marker',
            html: iconHtml,
            iconSize: [40, 40],
            iconAnchor: [20, 40]
        });
        
        const marker = L.marker(location.coords, { icon });
        
        // Create popup
        const popupContent = this.createMarkerPopupContent(location, category, index);
        const popup = marker.bindPopup(popupContent, {
            maxWidth: 300,
            className: 'custom-popup'
        });

        // Add event listener for popup details button
        marker.on('popupopen', () => {
            const detailsBtn = document.querySelector('.popup-details-btn');
            if (detailsBtn) {
                detailsBtn.addEventListener('click', () => {
                    const idx = parseInt(detailsBtn.dataset.locationIndex);
                    this.showLocationDetail(locations[idx], idx);
                });
            }
        });

        marker.locationData = { ...location, index };
        return marker;
    }

    createMarkerIconHtml(category, isVisited, isFavorite, categoryName) {
        const visitedClass = isVisited ? 'visited' : '';
        const favoriteHtml = isFavorite ? `<span class="marker-favorite">${ICONS.starFilled}</span>` : '';
        
        return `
            <div class="marker-pin ${categoryName} ${visitedClass}" 
                 style="background-color: ${category.color}">
                <span class="marker-icon">${category.icon}</span>
                ${favoriteHtml}
            </div>
        `;
    }

    createMarkerPopupContent(location, category, index) {
        return `
            <div class="marker-popup">
                <h4>${location.name}</h4>
                <p class="popup-category">${category.icon} ${category.label}</p>
                <p class="popup-description">${location.description}</p>
                ${location.rating ? `<p class="popup-rating">${ICONS.star} ${location.rating}/5</p>` : ''}
                <button class="popup-details-btn" data-location-index="${index}">
                    Voir les détails →
                </button>
            </div>
        `;
    }

    addMapControls() {
        this.addFilterControl();
        this.addHomeControl();
        this.addFavoritesControl();
    }

    addFilterControl() {
        const control = L.control({ position: 'topleft' });
        control.onAdd = () => {
            const container = L.DomUtil.create('div', 'filter-controls');
            this.updateFilterControlContent(container);
            L.DomEvent.disableClickPropagation(container);
            return container;
        };
        control.addTo(this.map);
    }

    updateFilterControlContent(container) {
        const filterItems = Object.entries(CATEGORIES).map(([key, category]) => `
            <label class="filter-item">
                <input type="checkbox" 
                       class="filter-checkbox" 
                       data-category="${key}" 
                       ${this.state.activeFilters.has(key) ? 'checked' : ''}>
                <span class="filter-label">
                    ${category.icon} ${category.label}
                </span>
            </label>
        `).join('');
        
        container.innerHTML = `
            <h4>Filtres</h4>
            ${filterItems}
            <button class="filter-reset">Réinitialiser</button>
        `;
        
        this.setupFilterEvents(container);
    }

    setupFilterEvents(container) {
        container.querySelectorAll('.filter-checkbox').forEach(checkbox => {
            checkbox.addEventListener('change', (e) => {
                this.toggleFilter(e.target.dataset.category, e.target.checked);
            });
        });
        
        container.querySelector('.filter-reset')?.addEventListener('click', () => {
            this.resetFilters(container);
        });
    }

    addHomeControl() {
        const control = L.control({ position: 'topright' });
        control.onAdd = () => {
            const div = L.DomUtil.create('div', 'home-control');
            const btn = L.DomUtil.create('button', 'home-map-btn', div);
            btn.innerHTML = `${ICONS.home} <span>Accueil</span>`;
            btn.onclick = () => this.goHome();
            L.DomEvent.disableClickPropagation(div);
            return div;
        };
        control.addTo(this.map);
    }

    addFavoritesControl() {
        const control = L.control({ position: 'topleft' });
        control.onAdd = () => {
            const div = L.DomUtil.create('div', 'favorites-control');
            const btn = L.DomUtil.create('button', 'favorites-toggle-btn', div);
            btn.innerHTML = `${ICONS.star} <span>Favoris</span>`;
            btn.onclick = () => this.toggleFavoritesPanel();
            L.DomEvent.disableClickPropagation(div);
            return div;
        };
        control.addTo(this.map);
    }

    // ===== FILTER FUNCTIONALITY =====
    toggleFilter(category, isActive) {
        if (isActive) {
            this.state.activeFilters.add(category);
        } else {
            this.state.activeFilters.delete(category);
        }
        this.updateMarkerVisibility();
        this.updateVisibleCount();
    }

    resetFilters(container) {
        Object.keys(CATEGORIES).forEach(category => {
            this.state.activeFilters.add(category);
        });
        
        container.querySelectorAll('.filter-checkbox').forEach(cb => {
            cb.checked = true;
        });
        
        this.updateMarkerVisibility();
        this.updateVisibleCount();
    }

    updateMarkerVisibility() {
        this.markers.forEach(marker => {
            const isVisible = this.state.activeFilters.has(marker.locationData.category);
            if (isVisible) {
                this.markerLayer.addLayer(marker);
            } else {
                this.markerLayer.removeLayer(marker);
            }
        });
    }

    updateVisibleCount() {
        const count = this.markers.filter(m =>
            this.state.activeFilters.has(m.locationData.category)
        ).length;

        const element = document.getElementById('visible-markers');
        if (element) {
            const plural = count > 1;
            element.textContent = `${count} lieu${plural ? 'x' : ''} visible${plural ? 's' : ''}`;
        }
    }

    // ===== LOCATION DETAILS =====
    showLocationDetail(location, index) {
        this.state.currentLocationIndex = index;
        this.state.markAsVisited(location.id);

        const popup = document.getElementById('location-popup');
        const content = document.getElementById('popup-content');

        // Add tour-mode class if in tour mode
        const isTourMode = this.state.currentView === 'tour';
        if (isTourMode) {
            popup.classList.add('tour-mode');
        } else {
            popup.classList.remove('tour-mode');
        }

        content.innerHTML = this.createDetailContent(location, index);

        // Lazy load image
        const img = content.querySelector('.lazy-image');
        if (img && img.dataset.src) {
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
        }

        // Update favorite button
        const favBtn = document.getElementById('popup-favorite');
        if (favBtn) {
            favBtn.classList.toggle('active', this.state.favorites.has(location.id));
        }

        // Show popup
        popup.style.display = 'flex';

        // Update URL
        Utils.updateUrl({ location: location.id });

        // Center map
        if (this.map) {
            this.map.setView(location.coords, CONFIG.map.detailZoom, {
                animate: true,
                duration: 1
            });
            this.updateMarkers();
        }
    }

    createDetailContent(location, index) {
        const category = CATEGORIES[location.category];

        const parts = [];

        // Header
        parts.push('<div class="detail-header">');
        parts.push(`<h2>${location.name}</h2>`);
        parts.push('<div class="detail-badges">');
        parts.push(`<span class="category-badge ${location.category}">${category.icon} ${category.label}</span>`);
        if (location.rating) {
            parts.push(`<span class="rating-badge">${ICONS.star} ${location.rating}/5</span>`);
        }
        parts.push('</div></div>');
        
        // Image with lazy loading
        parts.push('<div class="detail-image">');
        parts.push(`<img
                    src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='600'%3E%3Crect fill='%23f0f0f0'/%3E%3C/svg%3E"
                    data-src="${location.image}"
                    alt="${location.name}"
                    loading="lazy"
                    class="lazy-image"
                    onerror="this.src='data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MDAiIGhlaWdodD0iMzAwIj48cmVjdCBmaWxsPSIjZjBmMGYwIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiM5OTkiIGZvbnQtc2l6ZT0iMjAiPvCfk7cgJHtsb2NhdGlvbi5uYW1lfTwvdGV4dD48L3N2Zz4='">`);
        parts.push('</div>');
        
        // Content
        parts.push('<div class="detail-content">');
        parts.push(`<p class="description">${location.longDescription || location.description}</p>`);
        
        // Tags
        if (location.tags) {
            parts.push('<div class="tags">');
            location.tags.forEach(tag => {
                parts.push(`<span class="tag">#${tag}</span>`);
            });
            parts.push('</div>');
        }
        
        // Info
        const infoItems = [
            { key: 'address', icon: ICONS.mapPin, label: 'Adresse' },
            { key: 'visitTime', icon: ICONS.clock, label: 'Durée de visite' },
            { key: 'openingHours', icon: ICONS.clockHours, label: 'Horaires' },
            { key: 'price', icon: ICONS.euro, label: 'Tarifs' },
            { key: 'bestSeason', icon: ICONS.calendar, label: 'Meilleure période' },
            { key: 'amenities', icon: ICONS.checkCircle, label: 'Sur place', transform: val => val.join(', ') },
            { key: 'parking', icon: ICONS.parkingIcon, label: 'Parking' },
            { key: 'accessibility', icon: ICONS.accessibility, label: 'Accessibilité' }
        ];

        const hasInfo = infoItems.some(item => location[item.key]);
        if (hasInfo) {
            parts.push('<div class="detail-info">');
            infoItems.forEach(item => {
                const value = location[item.key];
                if (value) {
                    const displayValue = item.transform ? item.transform(value) : value;
                    parts.push(Utils.createInfoItem(item.icon, item.label, displayValue));
                }
            });
            parts.push('</div>');
        }

        // History / Fun facts
        if (location.history) {
            parts.push('<div class="detail-info" style="margin-top: 1.5rem;">');
            parts.push(`<div class="info-item" style="border: none; padding: 0;">
                <span class="info-icon">${ICONS.book}</span>
                <div style="flex: 1;">
                    <strong>Le saviez-vous ?</strong>
                    <p style="margin-top: 0.5rem; line-height: 1.6;">${location.history}</p>
                </div>
            </div>`);
            parts.push('</div>');
        }

        // Contact
        if (location.website || location.phone) {
            parts.push('<div class="contact-info">');
            if (location.website) {
                parts.push(`<a href="${location.website}" target="_blank" rel="noopener noreferrer" class="contact-link">${ICONS.globe} Site web</a>`);
            }
            if (location.phone) {
                parts.push(`<a href="tel:${location.phone}" class="contact-link">${ICONS.phone} ${location.phone}</a>`);
            }
            parts.push('</div>');
        }
        
        parts.push('</div>');
        
        // Navigation
        parts.push('<div class="location-nav">');
        parts.push(`<button onclick="app.previousLocation()" ${index === 0 ? 'disabled' : ''}>← Précédent</button>`);
        parts.push(`<span class="nav-counter">${index + 1} / ${locations.length}</span>`);
        parts.push(`<button onclick="app.nextLocation()" ${index === locations.length - 1 ? 'disabled' : ''}>Suivant →</button>`);
        parts.push('</div>');
        
        return parts.join('');
    }

    closeDetail() {
        document.getElementById('location-popup').style.display = 'none';
        Utils.updateUrl({ location: null });
        this.updateMarkers();
    }

    updateMarkers() {
        // Refresh all markers to update their state
        this.markers.forEach((marker, index) => {
            const location = locations[index];
            const category = CATEGORIES[location.category];
            const isVisited = this.state.visitedPlaces.has(location.id);
            const isFavorite = this.state.favorites.has(location.id);
            
            const iconHtml = this.createMarkerIconHtml(category, isVisited, isFavorite, location.category);
            marker.setIcon(L.divIcon({
                className: 'custom-marker',
                html: iconHtml,
                iconSize: [40, 40],
                iconAnchor: [20, 40]
            }));
        });
    }

    // ===== NAVIGATION =====
    nextLocation() {
        const nextIndex = this.state.currentLocationIndex + 1;
        if (nextIndex < locations.length) {
            this.showLocationDetail(locations[nextIndex], nextIndex);
        }
    }

    previousLocation() {
        const prevIndex = this.state.currentLocationIndex - 1;
        if (prevIndex >= 0) {
            this.showLocationDetail(locations[prevIndex], prevIndex);
        }
    }

    showRandomLocation() {
        const randomIndex = Math.floor(Math.random() * locations.length);
        this.showMap();
        setTimeout(() => {
            this.showLocationDetail(locations[randomIndex], randomIndex);
        }, 500);
    }

    goHome() {
        this.stopTour();
        this.closeDetail();
        this.state.currentView = 'home';
        document.getElementById('map').style.display = 'none';
        document.getElementById('home').style.display = 'flex';
    }

    // ===== TOUR FUNCTIONALITY =====
    startTour() {
        this.state.currentView = 'tour';
        this.showMap();
        
        setTimeout(() => {
            this.state.currentLocationIndex = 0;
            this.state.isPlaying = true;
            this.state.tourStartTime = Date.now();
            
            const controls = document.getElementById('tour-controls');
            controls.style.display = 'flex';
            controls.classList.add('playing');
            
            this.updateTourTimer();
            this.nextTourLocation();
        }, 300);
    }

    toggleTour() {
        this.state.isPlaying = !this.state.isPlaying;
        
        const controls = document.getElementById('tour-controls');
        controls.classList.toggle('playing', this.state.isPlaying);
        
        if (this.state.isPlaying) {
            this.nextTourLocation();
        } else {
            clearTimeout(this.state.tourInterval);
        }
    }

    nextTourLocation(manual = false) {
        if (!manual && !this.state.isPlaying) return;
        
        if (this.state.currentLocationIndex < locations.length) {
            const location = locations[this.state.currentLocationIndex];
            this.showLocationDetail(location, this.state.currentLocationIndex);
            this.updateTourProgress();
            
            if (!manual) {
                this.state.tourInterval = setTimeout(() => {
                    this.state.currentLocationIndex++;
                    this.nextTourLocation();
                }, this.state.getTourDelay());
            } else if (this.state.currentLocationIndex < locations.length - 1) {
                this.state.currentLocationIndex++;
            }
        } else {
            this.completeTour();
        }
    }

    previousTourLocation() {
        if (this.state.currentLocationIndex > 0) {
            this.state.currentLocationIndex--;
            const location = locations[this.state.currentLocationIndex];
            this.showLocationDetail(location, this.state.currentLocationIndex);
            this.updateTourProgress();
        }
    }

    stopTour() {
        clearTimeout(this.state.tourInterval);
        this.state.isPlaying = false;
        this.state.currentView = 'map';

        const controls = document.getElementById('tour-controls');
        if (controls) {
            controls.style.display = 'none';
            controls.classList.remove('playing');
        }

        this.closeDetail();
    }

    restartTour() {
        clearTimeout(this.state.tourInterval);
        this.state.currentLocationIndex = 0;
        this.state.isPlaying = true;
        this.state.tourStartTime = Date.now();

        const controls = document.getElementById('tour-controls');
        controls.classList.add('playing');

        this.updateTourTimer();
        this.updateTourProgress();
        this.nextTourLocation();

        Toast.show('🔄 Tour recommencé !', 'info', 2000);
    }

    toggleTourAdvanced() {
        const controls = document.getElementById('tour-controls');
        controls?.classList.toggle('expanded');
    }

    completeTour() {
        this.stopTour();
        Toast.show('🎉 Tour terminé ! Vous avez exploré tous les lieux.', 'success', 5000);
    }

    updateTourProgress() {
        const progress = document.getElementById('tour-progress');
        const counter = document.getElementById('tour-counter');
        const current = this.state.currentLocationIndex + 1;

        if (progress) {
            const percent = (current / locations.length) * 100;
            progress.style.width = `${percent}%`;
        }

        if (counter) counter.textContent = `${current} / ${locations.length}`;
    }

    updateTourTimer() {
        if (!this.state.tourStartTime) return;

        const elapsed = Math.floor((Date.now() - this.state.tourStartTime) / 1000);
        const timeElement = document.getElementById('tour-time');
        if (timeElement) timeElement.textContent = Utils.formatTime(elapsed);

        if (this.state.isPlaying) {
            requestAnimationFrame(() => this.updateTourTimer());
        }
    }

    handleSpeedChange(e) {
        const speed = parseInt(e.target.value);
        this.state.setTourSpeed(speed);
        const delay = this.state.getTourDelay();
        document.getElementById('tour-speed-value').textContent = `${delay / 1000}s`;

        // Apply speed change immediately if tour is playing
        if (this.state.isPlaying && this.state.tourInterval) {
            clearTimeout(this.state.tourInterval);
            this.state.tourInterval = setTimeout(() => {
                this.state.currentLocationIndex++;
                this.nextTourLocation();
            }, delay);
        }
    }

    // ===== SEARCH FUNCTIONALITY =====
    handleSearch(query) {
        if (query.length < CONFIG.search.minLength) {
            this.clearSearch();
            return;
        }
        
        const results = locations.filter(location => 
            location.name.toLowerCase().includes(query.toLowerCase()) ||
            location.description.toLowerCase().includes(query.toLowerCase()) ||
            location.tags?.some(tag => tag.toLowerCase().includes(query.toLowerCase()))
        );
        
        this.displaySearchResults(results);
    }

    displaySearchResults(results) {
        const container = document.getElementById('search-results');
        
        if (results.length === 0) {
            container.innerHTML = '<div class="search-result-item">Aucun résultat trouvé</div>';
        } else {
            const resultsHtml = results.map(location => {
                const category = CATEGORIES[location.category];
                return `
                    <div class="search-result-item" onclick="app.selectSearchResult(${location.id})">
                        <span class="search-result-icon">${category.icon}</span>
                        <div>
                            <div class="search-result-name">${location.name}</div>
                            <div class="search-result-category">${category.label}</div>
                        </div>
                    </div>
                `;
            }).join('');
            
            container.innerHTML = resultsHtml;
        }
        
        container.classList.add('active');
    }

    selectSearchResult(locationId) {
        const location = Utils.getLocationById(locationId);
        if (location) {
            this.showLocationDetail(location, Utils.getLocationIndex(location));
            this.clearSearch();
        }
    }

    clearSearch() {
        const input = document.getElementById('search-input');
        const results = document.getElementById('search-results');

        if (input) input.value = '';
        results?.classList.remove('active');
        if (results) results.innerHTML = '';
    }

    // ===== FAVORITES =====
    toggleFavoritesPanel() {
        const panel = document.getElementById('favorites-panel');
        panel?.classList.toggle('active');
        if (panel?.classList.contains('active')) {
            this.updateFavoritesDisplay();
        }
    }

    updateFavoritesDisplay() {
        const list = document.getElementById('favorites-list');
        if (!list) return;

        if (this.state.favorites.size === 0) {
            list.innerHTML = '<p class="favorites-empty">Aucun favori pour le moment</p>';
        } else {
            const favoritesHtml = Array.from(this.state.favorites)
                .map(id => {
                    const location = Utils.getLocationById(id);
                    return location ? `
                        <div class="favorite-item">
                            <span onclick="app.showFavoriteLocation(${id})">${location.name}</span>
                            <button class="favorite-remove" onclick="app.removeFavorite(${id})">×</button>
                        </div>
                    ` : '';
                })
                .join('');

            list.innerHTML = favoritesHtml;
        }
    }

    showFavoriteLocation(locationId) {
        const location = Utils.getLocationById(locationId);
        if (location) {
            this.showLocationDetail(location, Utils.getLocationIndex(location));
            this.toggleFavoritesPanel();
        }
    }

    removeFavorite(locationId) {
        this.state.toggleFavorite(locationId);
        this.updateFavoritesDisplay();
        this.updateMarkers();
    }

    toggleCurrentFavorite() {
        const location = locations[this.state.currentLocationIndex];
        const isFavorite = this.state.toggleFavorite(location.id);
        
        const btn = document.getElementById('popup-favorite');
        if (btn) {
            btn.classList.toggle('active', isFavorite);
        }
        
        this.updateFavoritesDisplay();
        this.updateMarkers();
    }

    // ===== SHARING =====
    shareLocation() {
        const modal = document.getElementById('share-modal');
        if (modal) modal.style.display = 'flex';
    }

    closeShareModal() {
        const modal = document.getElementById('share-modal');
        if (modal) modal.style.display = 'none';
    }

    handleShare(method) {
        const location = locations[this.state.currentLocationIndex];
        const url = Utils.buildShareUrl(location.id);
        const text = `Découvrez ${location.name} sur la Côte d'Opale`;

        const shareActions = {
            copy: () => navigator.clipboard.writeText(url).then(() => Toast.show('Lien copié !', 'success')),
            facebook: () => window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`),
            twitter: () => window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`),
            whatsapp: () => window.open(`https://wa.me/?text=${encodeURIComponent(text + ' ' + url)}`)
        };

        shareActions[method]?.();
        this.closeShareModal();
    }

    // ===== ADDITIONAL FEATURES =====
    showDirections() {
        const location = locations[this.state.currentLocationIndex];
        const url = `https://www.google.com/maps/dir/?api=1&destination=${location.coords[0]},${location.coords[1]}`;
        window.open(url, '_blank');
    }

    showWeather() {
        Toast.show('Chargement de la météo...', 'info');
        // Here you could integrate a weather API
        // const location = locations[this.state.currentLocationIndex];
    }

    showNearby() {
        const currentLocation = locations[this.state.currentLocationIndex];
        const nearby = locations
            .filter(l => l.id !== currentLocation.id)
            .map(l => ({
                ...l,
                distance: Utils.calculateDistance(currentLocation.coords, l.coords)
            }))
            .sort((a, b) => a.distance - b.distance)
            .slice(0, 3);
        
        const message = `À proximité : ${nearby.map(l => l.name).join(', ')}`;
        Toast.show(message, 'info', 5000);
    }

    // ===== DARK MODE =====
    toggleDarkMode() {
        this.state.setDarkMode(!this.state.isDarkMode);
        
        if (this.map) {
            // Remove current tile layer
            this.map.eachLayer(layer => {
                if (layer instanceof L.TileLayer) {
                    this.map.removeLayer(layer);
                }
            });
            // Add new tile layer
            this.addTileLayer();
        }
    }

    applyDarkMode() {
        document.body.classList.toggle('dark-mode', this.state.isDarkMode);
    }

    // ===== KEYBOARD HANDLING =====
    handleKeyboard(e) {
        const isPopupOpen = document.getElementById('location-popup')?.style.display === 'flex';

        if (isPopupOpen) {
            const keyActions = {
                'ArrowRight': () => this.nextLocation(),
                'ArrowLeft': () => this.previousLocation(),
                'Escape': () => this.closeDetail()
            };

            const action = keyActions[e.key];
            if (action) {
                e.preventDefault();
                action();
            }
        }

        if (this.state.currentView === 'tour' && e.key === ' ') {
            e.preventDefault();
            this.toggleTour();
        }
    }

    // ===== RESIZE HANDLING =====
    handleResize() {
        this.map?.invalidateSize();
    }

    // ===== MOBILE MENU =====
    setupMobileMenu() {
        const elements = {
            burgerBtn: document.getElementById('burger-menu'),
            overlay: document.getElementById('mobile-menu-overlay'),
            panel: document.getElementById('mobile-menu-panel'),
            homeBtn: document.getElementById('mobile-home-btn'),
            favBtn: document.getElementById('mobile-favorites-btn')
        };

        const toggleMenu = () => {
            ['burgerBtn', 'overlay', 'panel'].forEach(key =>
                elements[key]?.classList.toggle('active')
            );
        };

        const closeMenu = () => {
            ['burgerBtn', 'overlay', 'panel'].forEach(key =>
                elements[key]?.classList.remove('active')
            );
        };

        elements.burgerBtn?.addEventListener('click', toggleMenu);
        elements.overlay?.addEventListener('click', closeMenu);
        elements.homeBtn?.addEventListener('click', () => {
            this.goHome();
            closeMenu();
        });
        elements.favBtn?.addEventListener('click', () => {
            this.toggleFavoritesPanel();
            closeMenu();
        });
    }

    updateMobileFilters() {
        const container = document.getElementById('mobile-filter-buttons');
        if (!container) return;

        const filtersHtml = Object.entries(CATEGORIES).map(([key, category]) => {
            const isActive = this.state.activeFilters.has(key);
            return `
                <div class="filter-item" data-filter="${key}">
                    <input type="checkbox"
                           id="mobile-filter-${key}"
                           ${isActive ? 'checked' : ''}
                           class="filter-checkbox">
                    <label for="mobile-filter-${key}" style="flex: 1; cursor: pointer; padding: 0.5rem;">
                        ${category.icon} ${category.label}
                    </label>
                </div>
            `;
        }).join('');

        container.innerHTML = filtersHtml;

        // Add event listeners to mobile filters
        container.querySelectorAll('.filter-item').forEach(item => {
            item.addEventListener('click', () => {
                const filterKey = item.dataset.filter;
                this.state.toggleFilter(filterKey);
                this.updateMarkers();
                this.updateFilterControlContent();
                this.updateMobileFilters();
            });
        });
    }
}

// ===== SERVICE WORKER =====
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js').catch(() => {});
    });
}

// ===== INITIALIZATION =====
let app;

document.addEventListener('DOMContentLoaded', () => {
    app = new CoteOpaleMap();
    window.app = app; // Make globally accessible for onclick handlers
});