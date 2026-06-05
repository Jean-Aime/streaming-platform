/**
 * Movie Translations - Each movie has descriptions in all 4 languages
 * This ensures every movie displays correctly regardless of language selection
 */

export interface MovieTranslation {
  title: string;
  description: string;
  subtitle: string;
}

export type Language = 'en' | 'rw' | 'fr' | 'sw';

export const movieTranslations: Record<string, Record<Language, MovieTranslation>> = {
  // XO, Kitty
  'xo-kitty': {
    en: {
      title: 'XO, Kitty',
      subtitle: 'Jovi',
      description: 'Kitty Song Covey is a confident, high-spirited senior who loves to help her friends with their love lives despite her own lack of dating experience. When she gets a chance to turn things around for a new friend group at a new school, she jumps at the opportunity, but her meddling in their affairs leads to a love triangle that she never expected.',
    },
    rw: {
      title: 'XO, Kitty',
      subtitle: 'Jovi',
      description: 'Kitty Song Covey ni umwigire w\'umwanya wa kabiri w\'ishuri ushobora guha inzira z\'urwendo kandi akunda gufasha inzira z\'abayobozi be mu mahoro ye. Iyo akakira inzira yo gusobanuza inzira z\'itsinda ry\'abayobozi bashya mu ishuri rishya, akakira inzira, ariko gufasha nabi mu mahoro yabo bikamutwara mu mahoro y\'urwendo atari yabigishe.',
    },
    fr: {
      title: 'XO, Kitty',
      subtitle: 'Jovi',
      description: 'Kitty Song Covey est une lycéenne confiante et enthousiaste qui adore aider ses amis dans leurs histoires d\'amour malgré son propre manque d\'expérience en matière de rencontres. Quand elle a la chance de changer les choses pour un nouveau groupe d\'amis dans une nouvelle école, elle saute sur l\'occasion, mais son ingérence dans leurs affaires la conduit à un triangle amoureux auquel elle ne s\'attendait pas.',
    },
    sw: {
      title: 'XO, Kitty',
      subtitle: 'Jovi',
      description: 'Kitty Song Covey ni mwanafunzi wa juu ambaye ana ujasiri na upendo wa kusaidia marafiki zake katika masuala ya upendo licha ya ukosefu wa uzoefu wake mwenyewe. Wakati akakuta fursa ya kubadilisha mambo kwa kundi jipya la marafiki katika shule mpya, anakubali haraka, lakini kuingilia kwa matatizo yao kumfanya akumbane na pembetatu ya upendo ambayo hakutaka.',
    },
  },

  // Tom Clancy's Jack Ryan
  'jack-ryan': {
    en: {
      title: 'Tom Clancy\'s Jack Ryan',
      subtitle: 'Sikov',
      description: 'Jack Ryan, an intelligent and principled CIA analyst, is thrust into a dangerous world of international espionage when he uncovers a financial conspiracy that could threaten global security. As he digs deeper, he must navigate treacherous political waters while protecting his family and uncovering the truth.',
    },
    rw: {
      title: 'Tom Clancy\'s Jack Ryan',
      subtitle: 'Sikov',
      description: 'Jack Ryan, umwigire w\'ubwenge n\'ubwenge bwa CIA, arafutwa mu mahoro y\'ubwiyunge bw\'amahoro iyo akakiza icyifuzo cy\'amafaranga cyakora inzira y\'amahoro. Iyo akakira inzira, agomba gukora inzira z\'ubwiyunge bw\'amahoro habimenyerera abo muryango be n\'akakiza uko byari.',
    },
    fr: {
      title: 'Tom Clancy\'s Jack Ryan',
      subtitle: 'Sikov',
      description: 'Jack Ryan, un analyste de la CIA intelligent et de principe, est plongé dans un monde dangereux d\'espionnage international quand il découvre un complot financier qui pourrait menacer la sécurité mondiale. En approfondissant ses recherches, il doit naviguer dans des eaux politiques dangereuses tout en protégeant sa famille et en découvrant la vérité.',
    },
    sw: {
      title: 'Tom Clancy\'s Jack Ryan',
      subtitle: 'Sikov',
      description: 'Jack Ryan, mchanganuzi wa CIA akiwa na akili na kanuni, anakabiliwa na dunia hatari ya ujasusi wa kimataifa wakati akagundua njama ya fedha inayoweza kuhatarisha usalama wa ulimwengu. Akiwa akiendelea, lazima anavigeti maji ya kisiasa hatari wakati akinalinda familia yake na kugundua ukweli.',
    },
  },

  // My Strange Hero
  'my-strange-hero': {
    en: {
      title: 'My Strange Hero',
      subtitle: 'Savimbi',
      description: 'A man with a troubled past returns to his hometown to find that his former classmates have become successful. Determined to prove himself, he enrolls in the same high school as a teacher, leading to unexpected friendships and revelations about their shared past.',
    },
    rw: {
      title: 'My Strange Hero',
      subtitle: 'Savimbi',
      description: 'Umuntu w\'inzira y\'inzira agaruka mu mahoro ye akakiza ko abayobozi be b\'amashuri bakunze. Akiyemeza kugaragaza ubwenge bwe, akiyandikisha mu ishuri rimwe nk\'umwigisha, bikamutwara mu mahoro y\'ubwiyunge n\'ubwiyunge bw\'amashuri.',
    },
    fr: {
      title: 'My Strange Hero',
      subtitle: 'Savimbi',
      description: 'Un homme au passé troublé retourne dans sa ville natale pour découvrir que ses anciens camarades de classe sont devenus prospères. Déterminé à se prouver, il s\'inscrit dans le même lycée en tant qu\'enseignant, ce qui mène à des amitiés inattendues et des révélations sur leur passé commun.',
    },
    sw: {
      title: 'My Strange Hero',
      subtitle: 'Savimbi',
      description: 'Mtu mwenye historia ngumu ya zamani anarudi kwenye kijiji chake akakuta kwamba wenzake wa zamani wamekuwa na mafanikio. Akiwa na azimio la kujithibitisha, anajisajili katika shule sawa kama mwalimu, ambayo inasababisha ushirikiano usiojatarajiwa na kufichua ukweli wa zamani yao.',
    },
  },

  // The Price of Confession
  'price-of-confession': {
    en: {
      title: 'The Price of Confession',
      subtitle: 'Mungeli',
      description: 'A gripping drama about a woman who must confront her past when a dark secret threatens to destroy her carefully built life. As she navigates through lies and betrayals, she discovers the true cost of keeping secrets.',
    },
    rw: {
      title: 'The Price of Confession',
      subtitle: 'Mungeli',
      description: 'Igihembe cy\'umugore ugomba kubwira uko byari iyo icyibanga cy\'ubwoba cyakora inzira y\'ubwiyunge bw\'ubwiyunge. Akikora inzira z\'ubwiyunge n\'ubwiyunge, akakiza igiciro cy\'ubwiyunge bw\'icyibanga.',
    },
    fr: {
      title: 'The Price of Confession',
      subtitle: 'Mungeli',
      description: 'Un drame captivant sur une femme qui doit affronter son passé quand un secret sombre menace de détruire sa vie soigneusement construite. Alors qu\'elle navigue à travers les mensonges et les trahisons, elle découvre le vrai prix de garder les secrets.',
    },
    sw: {
      title: 'The Price of Confession',
      subtitle: 'Mungeli',
      description: 'Hadithi ya kusisimua kuhusu mwanamke ambaye lazima akabili historia yake wakati siri nyingi zinataka kuanguka maisha yake. Akiwa akinavigeti uongo na ufala, akagundua bei ya kweli ya kusimama kwa siri.',
    },
  },

  // Golden Scenery of Tomorrow
  'golden-scenery': {
    en: {
      title: 'Golden Scenery of Tomorrow',
      subtitle: 'B.Man',
      description: 'An inspiring story about a young artist who pursues her dreams despite overwhelming obstacles. Through determination and passion, she transforms her vision into reality and inspires those around her.',
    },
    rw: {
      title: 'Golden Scenery of Tomorrow',
      subtitle: 'B.Man',
      description: 'Igihembe cy\'umwigire w\'ubwenge ushobora gukora inzira ye mu mahoro y\'ubwiyunge. Mu mahoro y\'ubwiyunge n\'ubwiyunge, akakiza ubwiyunge bwe n\'akafasha abo muryango be.',
    },
    fr: {
      title: 'Golden Scenery of Tomorrow',
      subtitle: 'B.Man',
      description: 'Une histoire inspirante sur une jeune artiste qui poursuit ses rêves malgré des obstacles écrasants. Grâce à la détermination et à la passion, elle transforme sa vision en réalité et inspire ceux qui l\'entourent.',
    },
    sw: {
      title: 'Golden Scenery of Tomorrow',
      subtitle: 'B.Man',
      description: 'Hadithi ya kuinspire kuhusu msanii mchanga anayefuata ndoto zake licha ya vikwazo vikubwa. Kupitia azimio na shauku, anabadilisha mawazo yake kuwa kweli na kuinspire wale wanayomzunguka.',
    },
  },

  // Brothers Under the Sun
  'brothers-sun': {
    en: {
      title: 'Brothers Under the Sun',
      subtitle: 'Siniya',
      description: 'An epic tale of brotherhood, loyalty, and redemption. Two brothers separated by fate must overcome their differences and face a common enemy to save their family and honor.',
    },
    rw: {
      title: 'Brothers Under the Sun',
      subtitle: 'Siniya',
      description: 'Igihembe cy\'ubwiyunge, ubwiyunge, n\'ubwiyunge. Abakozi babiri bahagaritswe n\'ubwiyunge bagomba gukora inzira n\'ubwiyunge kugira ngo babone abo muryango be n\'ubwiyunge.',
    },
    fr: {
      title: 'Brothers Under the Sun',
      subtitle: 'Siniya',
      description: 'Un conte épique de fraternité, de loyauté et de rédemption. Deux frères séparés par le destin doivent surmonter leurs différences et affronter un ennemi commun pour sauver leur famille et leur honneur.',
    },
    sw: {
      title: 'Brothers Under the Sun',
      subtitle: 'Siniya',
      description: 'Hadithi ya kuvutia ya ndugu, uaminifu, na ufufuo. Ndugu wawili waliojitenga na bahati lazima kushinda tofauti zao na kukabili adui wa kawaida kuokoa familia yao.',
    },
  },

  // An Empress and I
  'empress-and-i': {
    en: {
      title: 'An Empress and I',
      subtitle: 'Vj Tcr',
      description: 'A romantic drama about a commoner who falls in love with an empress. Their forbidden love must overcome political intrigue, family opposition, and the demands of duty.',
    },
    rw: {
      title: 'An Empress and I',
      subtitle: 'Vj Tcr',
      description: 'Igihembe cy\'urwendo cy\'umuntu w\'ubwiyunge ushobora gukundanya n\'umwigisha w\'ubwiyunge. Urwendo rwabo rw\'ubwiyunge rugomba gukora inzira z\'ubwiyunge, ubwiyunge bw\'abo muryango, n\'ubwiyunge bw\'ubwiyunge.',
    },
    fr: {
      title: 'An Empress and I',
      subtitle: 'Vj Tcr',
      description: 'Un drame romantique sur un roturier qui tombe amoureux d\'une impératrice. Leur amour interdit doit surmonter les intrigues politiques, l\'opposition familiale et les exigences du devoir.',
    },
    sw: {
      title: 'An Empress and I',
      subtitle: 'Vj Tcr',
      description: 'Hadithi ya upendo kuhusu mtu wa kawaida anayejatia upendo malkia. Upendo wao unaozuiwa lazima kushinda njama za kisiasa, upinzani wa familia, na mahitaji ya wajibu.',
    },
  },

  // My Dearest
  'my-dearest': {
    en: {
      title: 'My Dearest',
      subtitle: 'Siniya',
      description: 'A sweeping historical romance set during a time of war and political upheaval. Two souls from opposing sides find love amidst chaos and must choose between duty and their hearts.',
    },
    rw: {
      title: 'My Dearest',
      subtitle: 'Siniya',
      description: 'Igihembe cy\'urwendo rw\'amashuri mu gihe cy\'intambara n\'ubwiyunge bw\'ubwiyunge. Amahoro abiri bakakarana urwendo mu mahoro y\'ubwiyunge n\'bagomba guhitamo hagati y\'ubwiyunge n\'ubwiyunge.',
    },
    fr: {
      title: 'My Dearest',
      subtitle: 'Siniya',
      description: 'Une romance historique grandiose se déroulant pendant une période de guerre et de bouleversements politiques. Deux âmes de côtés opposés trouvent l\'amour au milieu du chaos et doivent choisir entre le devoir et leurs cœurs.',
    },
    sw: {
      title: 'My Dearest',
      subtitle: 'Siniya',
      description: 'Hadithi ya upendo wa kihistoria inayotokea wakati wa vita na mabadiliko ya kisiasa. Roho mbili kutoka pande tofauti hupata upendo katikati ya machafuko na lazima kuchagua kati ya wajibu na mioyo yao.',
    },
  },
};

/**
 * Get movie translation for a specific language
 * Falls back to English if translation not found
 */
export function getMovieTranslation(
  movieId: string,
  language: Language
): MovieTranslation | null {
  const movie = movieTranslations[movieId];
  if (!movie) return null;
  return movie[language] || movie['en'];
}

/**
 * Get all movie translations
 */
export function getAllMovieTranslations() {
  return movieTranslations;
}
