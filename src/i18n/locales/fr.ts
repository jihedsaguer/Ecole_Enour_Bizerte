// Brand, navigation, layout and footer texts are real. home and slider are draft
// real text from confirmed facts, approved by the user as drafts but not yet by the
// school (LR-06), as are the root (`/`) texts. mock is temporary content (alt texts
// of the stock photos). Other page texts (contact, notFound) are POC test text, not
// school content.
export const fr = {
  languageName: 'Français',
  brand: { name: 'Ecole Privée Enour' },
  nav: { label: 'Navigation principale', home: 'Accueil', contact: 'Contact' },
  languageSwitcher: { label: 'Choisir la langue' },
  layout: { skipToContent: 'Aller au contenu' },
  mobileNav: {
    open: 'Ouvrir le menu',
    close: 'Fermer le menu',
    title: 'Menu',
  },
  footer: {
    navLabel: 'Navigation de pied de page',
    navHeading: 'Navigation',
    contactHeading: 'Contact',
    address: 'Adresse',
    mobile: 'Mobile',
    email: 'E-mail',
    copyright: '© {{year}} {{name}}. Tous droits réservés.',
  },
  loading: 'Chargement…',
  root: {
    title: 'Ecole Privée Enour : site en français et en arabe',
    description:
      'Site de l’Ecole Privée Enour, école primaire privée à Bizerte, en français et en arabe.',
    line: 'Le site est disponible en français et en arabe.',
  },
  home: {
    title: 'Ecole Privée Enour, école primaire privée à Bizerte',
    description:
      'Ecole Privée Enour à Bizerte (Tunisie) : école primaire privée de la première à la sixième année, enseignement, vie scolaire, académie de football et contact.',
    heading: 'Ecole Privée Enour, école primaire à Bizerte',
    subtitle: 'École primaire privée, de la première à la sixième année.',
    provisionalImages:
      'Images provisoires d’illustration : elles ne montrent pas l’école ni ses élèves.',
    more: 'En savoir plus',
    soon: 'Bientôt',
    quickLinks: {
      label: 'Accès rapides',
      admission: 'Admission',
      menu: 'Menu de la semaine',
      contact: 'Contact',
    },
    overview: {
      school: {
        heading: 'L’école',
        text: 'École primaire privée à Bizerte, de la première à la sixième année.',
      },
      learning: {
        heading: 'Enseignement',
        text: 'Arabe, français, anglais, mathématiques et les autres matières du programme primaire tunisien.',
      },
      schoolLife: {
        heading: 'Vie scolaire',
        text: 'Des activités sportives sont organisées pour les élèves. L’école organise aussi des fêtes de fin d’année et des événements particuliers.',
      },
    },
    highlights: {
      football: {
        heading: 'Académie de football',
        text: 'L’école dispose d’une académie de football : entraîneurs, séances d’entraînement, équipements et compétitions avec d’autres académies et écoles.',
      },
      menu: {
        heading: 'Menu de la semaine',
        text: 'Les menus de la semaine sont publiés et changent régulièrement.',
        pending: 'Le menu de la semaine sera bientôt disponible ici.',
      },
    },
    contactCta: {
      heading: 'Contact et inscription',
      text: 'Pour toute question, y compris sur l’inscription, contactez l’école.',
      button: 'Contacter l’école',
    },
  },
  slider: {
    label: 'Photos d’illustration',
    roleCarousel: 'carrousel',
    roleSlide: 'diapositive',
    slide: 'Photo {{index}} sur {{total}}',
    previous: 'Photo précédente',
    next: 'Photo suivante',
    pause: 'Mettre en pause le défilement des photos',
    play: 'Reprendre la lecture du défilement des photos',
    goTo: 'Afficher la photo {{index}}',
  },
  mock: {
    homeSlides: {
      window:
        'Photo d’illustration : des enfants en uniforme regardent par une grande fenêtre, vus de dos.',
      corridor:
        'Photo d’illustration : des écolières avec des sacs à dos marchent dans un couloir, vues de dos.',
      hallway:
        'Photo d’illustration : des élèves marchent dans un couloir lumineux, vus de dos.',
      desk: 'Photo d’illustration : des élèves écrivent dans leurs cahiers à un bureau.',
      football:
        'Photo d’illustration : des enfants courent sur un terrain de football, vus à travers le filet.',
    },
  },
  contact: {
    title: 'POC : contact (test en français)',
    description: 'Description de la page de contact de test en français.',
    heading: 'Page de contact de test',
    body: 'Aucune coordonnée réelle sur cette page.',
  },
  notFound: {
    title: 'POC : page introuvable',
    description: 'La page demandée n’existe pas.',
    heading: 'Page introuvable',
    back: 'Retour à l’accueil',
  },
  error: { heading: 'Une erreur est survenue' },
}
