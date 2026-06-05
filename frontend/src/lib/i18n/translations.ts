export type Language = 'en' | 'rw' | 'fr' | 'sw';

export const languages = {
  en: { name: 'English', flag: '🇬🇧' },
  rw: { name: 'Kinyarwanda', flag: '🇷🇼' },
  fr: { name: 'Français', flag: '🇫🇷' },
  sw: { name: 'Kiswahili', flag: '🇹🇿' },
};

export const translations: Record<Language, Record<string, string>> = {
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.search': 'Search',
    'nav.movies': 'Movies',
    'nav.series': 'Series',
    'nav.genres': 'Genres',
    'nav.watchlist': 'Watchlist',
    'nav.alerts': 'Alerts',
    'nav.messages': 'Messages',
    'nav.profile': 'Profile',
    'nav.admin': 'Admin',
    'nav.signout': 'Sign Out',

    // Hero Banner
    'hero.director': 'Lee Cronin\'s',
    'hero.title': 'THE MUMMY',
    'hero.genre': 'Horror',
    'hero.year': '2026',
    'hero.label': 'Siniya',
    'hero.description': 'The young daughter of a journalist disappears into the desert without a trace. Eight years later, the broken family is shocked when she is returned to them, as what should be a joyful reunion turns into a living nightmare.',
    'hero.play': 'Play',
    'hero.addWatchlist': 'Add to Watchlist',

    // Tabs
    'tab.all': 'All',
    'tab.movies': 'Movies Only',
    'tab.series': 'Series Only',

    // Content Sections
    'content.featured': 'Featured Content',
    'content.mostPopular': 'Most Popular',
    'content.newReleases': 'New Releases',
    'content.comingSoon': 'Coming Soon',
    'content.moviesAndSeries': 'Movies and Series',
    'content.topRated': 'Top Rated',
    'content.trending': 'Trending Now',

    // Buttons
    'btn.watchNow': 'Watch Now',
    'btn.addToWatchlist': 'Add to Watchlist',
    'btn.removeFromWatchlist': 'Remove from Watchlist',
    'btn.play': 'Play',
    'btn.pause': 'Pause',
    'btn.mute': 'Mute',
    'btn.unmute': 'Unmute',
    'btn.fullscreen': 'Fullscreen',
    'btn.exitFullscreen': 'Exit Fullscreen',

    // Common
    'common.loading': 'Loading...',
    'common.error': 'Error',
    'common.success': 'Success',
    'common.cancel': 'Cancel',
    'common.save': 'Save',
    'common.delete': 'Delete',
    'common.edit': 'Edit',
    'common.close': 'Close',
    'common.search': 'Search',
    'common.filter': 'Filter',
    'common.sort': 'Sort',

    // Movie Details
    'movie.duration': 'Duration',
    'movie.rating': 'Rating',
    'movie.releaseDate': 'Release Date',
    'movie.director': 'Director',
    'movie.cast': 'Cast',
    'movie.genre': 'Genre',
    'movie.language': 'Language',
    'movie.subtitles': 'Subtitles',
    'movie.synopsis': 'Synopsis',
    'movie.reviews': 'Reviews',
    'movie.comments': 'Comments',

    // User
    'user.profile': 'Profile',
    'user.settings': 'Settings',
    'user.logout': 'Logout',
    'user.login': 'Login',
    'user.register': 'Register',
    'user.email': 'Email',
    'user.password': 'Password',
    'user.username': 'Username',
    'user.firstName': 'First Name',
    'user.lastName': 'Last Name',

    // Admin
    'admin.dashboard': 'Dashboard',
    'admin.users': 'Users',
    'admin.movies': 'Movies',
    'admin.analytics': 'Analytics',
    'admin.settings': 'Settings',

    // Errors
    'error.notFound': 'Page not found',
    'error.unauthorized': 'Unauthorized',
    'error.serverError': 'Server error',
    'error.tryAgain': 'Try again',
    'error.goHome': 'Go home',
  },

  rw: {
    // Navigation
    'nav.home': 'Ahabanza',
    'nav.search': 'Gushaka',
    'nav.movies': 'Filime',
    'nav.series': 'Urukurikirane',
    'nav.genres': 'Ubwoko',
    'nav.watchlist': 'Urutonde rw\'uko reba',
    'nav.alerts': 'Iyifuzo',
    'nav.messages': 'Ubutumwa',
    'nav.profile': 'Profil',
    'nav.admin': 'Umuyobozi',
    'nav.signout': 'Sohoka',

    // Hero Banner
    'hero.director': 'Lee Cronin\'s',
    'hero.title': 'THE MUMMY',
    'hero.genre': 'Ubwoba',
    'hero.year': '2026',
    'hero.label': 'Siniya',
    'hero.description': 'Umwana w\'umujurnaliste ariko mu mahoro nta gishya. Imyaka 8 nyuma, abo muryango bakunze bakanguka iyo yari yaje kugaruka, icyo cyari kigomba kuba icyifuzo cyiza cyabaye ibyago.',
    'hero.play': 'Reba',
    'hero.addWatchlist': 'Ongereza ku rutonde',

    // Tabs
    'tab.all': 'Zose',
    'tab.movies': 'Filime Gusa',
    'tab.series': 'Serie Gusa',

    // Content Sections
    'content.featured': 'Ibikubiye',
    'content.mostPopular': 'Ikinini cyane',
    'content.newReleases': 'Ibya Vuba',
    'content.comingSoon': 'Bizaza',
    'content.moviesAndSeries': 'Filime n\'Urukurikirane',
    'content.topRated': 'Ikinini cyane',
    'content.trending': 'Ibigenda',

    // Buttons
    'btn.watchNow': 'Reba Noneho',
    'btn.addToWatchlist': 'Ongereza ku rutonde',
    'btn.removeFromWatchlist': 'Gusiba mu rutonde',
    'btn.play': 'Reba',
    'btn.pause': 'Hagarika',
    'btn.mute': 'Kuvimba',
    'btn.unmute': 'Kubika',
    'btn.fullscreen': 'Kuzuza Igenamigambi',
    'btn.exitFullscreen': 'Gusiba Kuzuza',

    // Common
    'common.loading': 'Irateguye...',
    'common.error': 'Ikosa',
    'common.success': 'Byagenze neza',
    'common.cancel': 'Guhagarika',
    'common.save': 'Kubika',
    'common.delete': 'Gusiba',
    'common.edit': 'Guhindura',
    'common.close': 'Gufunga',
    'common.search': 'Gushaka',
    'common.filter': 'Gucakanya',
    'common.sort': 'Gutondeka',

    // Movie Details
    'movie.duration': 'Igihe',
    'movie.rating': 'Igipimo',
    'movie.releaseDate': 'Itariki y\'Iyoherezwa',
    'movie.director': 'Umuyobozi',
    'movie.cast': 'Abakozi',
    'movie.genre': 'Ubwoko',
    'movie.language': 'Ururimi',
    'movie.subtitles': 'Ibisobanuro',
    'movie.synopsis': 'Ibisobanuro',
    'movie.reviews': 'Ibitekerezo',
    'movie.comments': 'Ibitekerezo',

    // User
    'user.profile': 'Profil',
    'user.settings': 'Igenamigambi',
    'user.logout': 'Sohoka',
    'user.login': 'Injira',
    'user.register': 'Kwiyandikisha',
    'user.email': 'Email',
    'user.password': 'Ijambo ry\'ibanga',
    'user.username': 'Izina ry\'umukoresha',
    'user.firstName': 'Izina Ryambere',
    'user.lastName': 'Izina Ryanyuma',

    // Admin
    'admin.dashboard': 'Paneli',
    'admin.users': 'Abakoresha',
    'admin.movies': 'Filime',
    'admin.analytics': 'Ibisobanuro',
    'admin.settings': 'Igenamigambi',

    // Errors
    'error.notFound': 'Paji ntabwo yaboneka',
    'error.unauthorized': 'Nta mahirwe',
    'error.serverError': 'Ikosa ry\'apareta',
    'error.tryAgain': 'Gerageza noneho',
    'error.goHome': 'Gezeyo ahabanza',
  },

  fr: {
    // Navigation
    'nav.home': 'Accueil',
    'nav.search': 'Rechercher',
    'nav.movies': 'Films',
    'nav.series': 'Séries',
    'nav.genres': 'Genres',
    'nav.watchlist': 'Ma liste',
    'nav.alerts': 'Alertes',
    'nav.messages': 'Messages',
    'nav.profile': 'Profil',
    'nav.admin': 'Admin',
    'nav.signout': 'Déconnexion',

    // Hero Banner
    'hero.director': 'De Lee Cronin',
    'hero.title': 'THE MUMMY',
    'hero.genre': 'Horreur',
    'hero.year': '2026',
    'hero.label': 'Siniya',
    'hero.description': 'La jeune fille d\'un journaliste disparaît dans le désert sans laisser de trace. Huit ans plus tard, la famille brisée est choquée de la voir revenir, car ce qui devrait être une joyeuse réunion se transforme en cauchemar vivant.',
    'hero.play': 'Regarder',
    'hero.addWatchlist': 'Ajouter à ma liste',

    // Tabs
    'tab.all': 'Tous',
    'tab.movies': 'Films Seulement',
    'tab.series': 'Séries Seulement',

    // Content Sections
    'content.featured': 'Contenu en vedette',
    'content.mostPopular': 'Les plus populaires',
    'content.newReleases': 'Nouvelles sorties',
    'content.comingSoon': 'À venir',
    'content.moviesAndSeries': 'Films et séries',
    'content.topRated': 'Les mieux notés',
    'content.trending': 'Tendances',

    // Buttons
    'btn.watchNow': 'Regarder maintenant',
    'btn.addToWatchlist': 'Ajouter à ma liste',
    'btn.removeFromWatchlist': 'Retirer de ma liste',
    'btn.play': 'Lecture',
    'btn.pause': 'Pause',
    'btn.mute': 'Muet',
    'btn.unmute': 'Son',
    'btn.fullscreen': 'Plein écran',
    'btn.exitFullscreen': 'Quitter le plein écran',

    // Common
    'common.loading': 'Chargement...',
    'common.error': 'Erreur',
    'common.success': 'Succès',
    'common.cancel': 'Annuler',
    'common.save': 'Enregistrer',
    'common.delete': 'Supprimer',
    'common.edit': 'Modifier',
    'common.close': 'Fermer',
    'common.search': 'Rechercher',
    'common.filter': 'Filtrer',
    'common.sort': 'Trier',

    // Movie Details
    'movie.duration': 'Durée',
    'movie.rating': 'Note',
    'movie.releaseDate': 'Date de sortie',
    'movie.director': 'Réalisateur',
    'movie.cast': 'Distribution',
    'movie.genre': 'Genre',
    'movie.language': 'Langue',
    'movie.subtitles': 'Sous-titres',
    'movie.synopsis': 'Synopsis',
    'movie.reviews': 'Avis',
    'movie.comments': 'Commentaires',

    // User
    'user.profile': 'Profil',
    'user.settings': 'Paramètres',
    'user.logout': 'Déconnexion',
    'user.login': 'Connexion',
    'user.register': 'S\'inscrire',
    'user.email': 'E-mail',
    'user.password': 'Mot de passe',
    'user.username': 'Nom d\'utilisateur',
    'user.firstName': 'Prénom',
    'user.lastName': 'Nom',

    // Admin
    'admin.dashboard': 'Tableau de bord',
    'admin.users': 'Utilisateurs',
    'admin.movies': 'Films',
    'admin.analytics': 'Analytique',
    'admin.settings': 'Paramètres',

    // Errors
    'error.notFound': 'Page non trouvée',
    'error.unauthorized': 'Non autorisé',
    'error.serverError': 'Erreur serveur',
    'error.tryAgain': 'Réessayer',
    'error.goHome': 'Aller à l\'accueil',
  },

  sw: {
    // Navigation
    'nav.home': 'Nyumbani',
    'nav.search': 'Tafuta',
    'nav.movies': 'Filamu',
    'nav.series': 'Mfululizo',
    'nav.genres': 'Aina',
    'nav.watchlist': 'Orodha ya Kutazama',
    'nav.alerts': 'Arifa',
    'nav.messages': 'Ujumbe',
    'nav.profile': 'Wasifu',
    'nav.admin': 'Msimamizi',
    'nav.signout': 'Toka',

    // Hero Banner
    'hero.director': 'Lee Cronin\'s',
    'hero.title': 'THE MUMMY',
    'hero.genre': 'Hofu',
    'hero.year': '2026',
    'hero.label': 'Siniya',
    'hero.description': 'Binti wa mwandishi wa habari hufa katika jangwa bila kuacha alama. Miaka 8 baadaye, familia iliyovunjika inashangilia kumkuta, lakini kile kinachokuwa kuwa furaha inakuwa ndoto mbaya.',
    'hero.play': 'Tazama',
    'hero.addWatchlist': 'Ongeza kwenye Orodha',

    // Tabs
    'tab.all': 'Zote',
    'tab.movies': 'Filamu Tu',
    'tab.series': 'Mfululizo Tu',

    // Content Sections
    'content.featured': 'Maudhui Yaliyochaguliwa',
    'content.mostPopular': 'Maadhimisho Zaidi',
    'content.newReleases': 'Kutolewa Mpya',
    'content.comingSoon': 'Inakuja',
    'content.moviesAndSeries': 'Filamu na Mfululizo',
    'content.topRated': 'Yenye Kiwango Cha Juu',
    'content.trending': 'Inayokamatia',

    // Buttons
    'btn.watchNow': 'Tazama Sasa',
    'btn.addToWatchlist': 'Ongeza kwenye Orodha',
    'btn.removeFromWatchlist': 'Ondoa Kwenye Orodha',
    'btn.play': 'Cheza',
    'btn.pause': 'Simama',
    'btn.mute': 'Zima Sauti',
    'btn.unmute': 'Washa Sauti',
    'btn.fullscreen': 'Skrini Kamili',
    'btn.exitFullscreen': 'Toka Skrini Kamili',

    // Common
    'common.loading': 'Inapakia...',
    'common.error': 'Hitilafu',
    'common.success': 'Imefanikiwa',
    'common.cancel': 'Ghairi',
    'common.save': 'Hifadhi',
    'common.delete': 'Futa',
    'common.edit': 'Hariri',
    'common.close': 'Funga',
    'common.search': 'Tafuta',
    'common.filter': 'Chuja',
    'common.sort': 'Panga',

    // Movie Details
    'movie.duration': 'Muda',
    'movie.rating': 'Kiwango',
    'movie.releaseDate': 'Tarehe ya Kutolewa',
    'movie.director': 'Mkurugenzi',
    'movie.cast': 'Waigizaji',
    'movie.genre': 'Aina',
    'movie.language': 'Lugha',
    'movie.subtitles': 'Manukuu',
    'movie.synopsis': 'Muhtasari',
    'movie.reviews': 'Maoni',
    'movie.comments': 'Maoni',

    // User
    'user.profile': 'Wasifu',
    'user.settings': 'Mipangilio',
    'user.logout': 'Toka',
    'user.login': 'Ingia',
    'user.register': 'Jisajili',
    'user.email': 'Barua Pepe',
    'user.password': 'Neno la Siri',
    'user.username': 'Jina la Mtumiaji',
    'user.firstName': 'Jina la Kwanza',
    'user.lastName': 'Jina la Mwisho',

    // Admin
    'admin.dashboard': 'Dashibodi',
    'admin.users': 'Watumiaji',
    'admin.movies': 'Filamu',
    'admin.analytics': 'Uchambuzi',
    'admin.settings': 'Mipangilio',

    // Errors
    'error.notFound': 'Ukurasa haupatikani',
    'error.unauthorized': 'Haukuruhusu',
    'error.serverError': 'Hitilafu ya Seva',
    'error.tryAgain': 'Jaribu Tena',
    'error.goHome': 'Rudi Nyumbani',
  },
};
