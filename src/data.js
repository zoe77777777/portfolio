// Tout le contenu du portfolio est ici : modifiez ce fichier pour mettre le site à jour.

export const profil = {
  nom: 'Miguel-Stephane Zoe Mezui',
  titre: 'Bonjour, je suis Miguel-Stephane.',
  presentation:
    "Ingénieur en génie informatique et développeur full-stack, je crée des applications web et mobiles utiles au quotidien. Voici celles auxquelles j'ai contribué.",
  photo: '/images/miguel-stephane.webp',
  email: 'zoemiguell77@gmail.com',
  telephone: { texte: '+237 650 79 60 74', lien: 'tel:+237650796074' },
  whatsapp: { texte: '+237 690 92 09 71', lien: 'https://wa.me/237690920971' },
  github: ['miguelzoe', 'zoe77777777'],
}

export const menu = [
  { texte: 'Réalisations', lien: '#realisations' },
  { texte: 'Parcours', lien: '#parcours' },
  { texte: 'Contact', lien: '#contact' },
]

// Logos et écrans affichés tout en haut de la page
export const accueil = {
  applis: [
    { nom: 'Cartronic', lien: '#cartronic', logo: '/images/logo-cartronic.webp' },
    { nom: 'CartroMall', lien: '#cartromall', logo: '/images/logo-cartromall.webp' },
    { nom: 'ArrdelBee', lien: '#arrdel', logo: '/images/logo-arrdel.webp' },
  ],
  ecrans: [
    { src: '/images/cartronic-accueil.webp', alt: 'Accueil de Cartronic : boutons Urgence et Planifier, carte de Yaoundé et techniciens proches' },
    { src: '/images/cartromall-accueil.webp', alt: 'Accueil de CartroMall : location, vente de véhicules et pièces détachées' },
  ],
}

/*
  Une réalisation :
  - couleur : sky (bleu), peach (pêche), mist (vert pâle) ou honey (jaune)
  - liens   : icone parmi apple, play, vercel, cloud, globe
  - statut  : pastille « Momentanément indisponible » (supprimez la ligne pour l'enlever)
  - note    : petite précision à côté du bouton
  - ecrans (deux captures de téléphone), capture (écran d'ordinateur) ou embleme (grand logo)
*/
export const applications = [
  {
    id: 'cartronic',
    nom: 'Cartronic',
    couleur: 'sky',
    logo: { src: '/images/logo-cartronic.webp', alt: 'Logo Cartronic' },
    textes: [
      "L'application qui met les automobilistes en relation avec des techniciens. On signale une panne, on planifie un entretien et on suit l'arrivée du technicien sur la carte.",
      "J'ai participé au développement mobile : écrans, parcours utilisateurs, authentification et connexion aux API.",
    ],
    technos: 'React Native, Expo, TypeScript',
    liens: [
      { texte: 'App Store', icone: 'apple', url: 'https://apps.apple.com/fr/app/cartronic/id6762895193' },
      { texte: 'Google Play', icone: 'play', url: 'https://play.google.com/store/apps/details?id=com.kvara77.cartronic' },
    ],
    ecrans: [
      { src: '/images/cartronic-suivi.webp', alt: "Suivi d'une intervention Cartronic sur la carte de Yaoundé" },
      { src: '/images/cartronic-urgence.webp', alt: "Demande urgente Cartronic avec le type de problème et l'estimation" },
    ],
  },
  {
    id: 'cartromall',
    nom: 'CartroMall',
    couleur: 'peach',
    logo: { src: '/images/logo-cartromall.webp', alt: 'Logo CartroMall' },
    textes: [
      "La marketplace automobile de l'écosystème Cartronic. On y achète des pièces détachées, on y trouve un véhicule à louer ou à vendre, et on suit ses commandes.",
      "J'ai développé cette application mobile au sein de l'équipe Cartronic.",
    ],
    technos: 'React Native, Expo, TypeScript',
    liens: [
      { texte: 'App Store', icone: 'apple', url: 'https://apps.apple.com/fr/app/cartromall/id6793560470' },
    ],
    ecrans: [
      { src: '/images/cartromall-vehicules.webp', alt: 'Liste de véhicules à louer dans CartroMall' },
      { src: '/images/cartromall-pieces.webp', alt: 'Pièces détachées dans CartroMall' },
    ],
  },
]

export const plateformesWeb = [
  {
    id: 'administration',
    nom: 'Administration Cartronic',
    couleur: 'mist',
    logo: { src: '/images/logo-cartronic.webp', alt: 'Logo Cartronic' },
    textes: [
      "L'espace qui pilote les deux applications : utilisateurs, commandes, pièces, véhicules, vendeurs, modération et statistiques.",
    ],
    technos: 'Angular, TypeScript',
    liens: [{ texte: 'Voir sur Vercel', icone: 'vercel', url: 'https://cartronic-administration.vercel.app' }],
    note: "Accès réservé à l'équipe",
    capture: { src: '/images/administration.webp', alt: "Page de connexion de l'administration Cartronic" },
  },
  {
    id: 'site',
    nom: 'Site web Cartronic',
    couleur: 'mist',
    logo: { src: '/images/logo-site.webp', alt: 'Logo Car-Tronic', rond: true },
    textes: [
      'Le site qui présente Cartronic et CartroMall, conçu et développé pour guider les visiteurs vers le bon service.',
    ],
    technos: 'Angular, TypeScript',
    liens: [{ texte: 'Voir le site', icone: 'globe', url: 'https://www.cartronic-system.com' }],
    capture: { src: '/images/site-web.webp', alt: "Page d'accueil du site web Cartronic" },
  },
]

export const arrdel = {
  id: 'arrdel',
  nom: 'ArrdelBee Territorial Digital',
  couleur: 'honey',
  textes: [
    "La plateforme de l'ARRDEL au service des collectivités territoriales : utilisateurs, transactions, projets et données des territoires réunis au même endroit.",
    "J'ai travaillé sur la gestion des utilisateurs, des transactions et des projets, et participé à la visualisation des données.",
  ],
  technos: 'Next.js, React, TypeScript',
  liens: [{ texte: 'Voir sur Google Cloud', icone: 'cloud', url: 'https://ardeleb-client-129417546478.europe-west1.run.app/' }],
  statut: 'Momentanément indisponible',
  embleme: { src: '/images/logo-arrdel.webp', alt: 'Logo ArrdelBee : une abeille sur des alvéoles de miel' },
}

export const parcours = [
  { periode: '2025–2026', titre: 'Responsable informatique', lieu: 'ARRDEL' },
  { periode: '2025–2026', titre: 'Développeur mobile', lieu: 'Cartronic' },
  { periode: '2023–2025', titre: 'Stagiaire académique, puis professionnel', lieu: 'ArrdelBee Territorial Digital' },
  { periode: '2022–2023', titre: 'Stagiaire académique', lieu: 'ENEO Douala Koumassi, plateforme de gestion des incidents' },
  { periode: '2021–2022', titre: 'Stagiaire académique', lieu: 'CRTV Télévision' },
  { periode: '2019–2024', titre: "Diplôme d'ingénieur en génie informatique", lieu: 'École Nationale Supérieure Polytechnique de Yaoundé' },
]

export const competences = [
  { domaine: 'Web et mobile', details: 'React, Next.js, Angular, React Native, Expo, TypeScript, HTML et CSS' },
  { domaine: 'Backend', details: 'Node.js, Django, FastAPI, Spring Boot, API REST' },
  { domaine: 'Données', details: 'PostgreSQL, MySQL, MongoDB, tableaux de bord' },
  { domaine: 'Cloud', details: 'AWS, Vercel, Render, Railway' },
  { domaine: 'Méthodes', details: 'UML, Merise, Git, tests, Agile/Scrum, ITIL® 4' },
  { domaine: 'Langues', details: 'Français et anglais' },
]
