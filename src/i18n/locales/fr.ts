// Brand, navigation, layout and footer texts are real. home, slider, root (`/`),
// preRegistration, school (Q-44, Q-49), schoolLife, footballAcademy, pending, provisionalPhoto, pageLinks
// and the navigation labels of those pages are draft text from confirmed facts,
// approved by the user as drafts but not yet by the school (LR-06). Exception:
// schoolLife.sports.individual (boxing) is a user-supplied statement of 2026-12-04,
// not verified by the school (Q-47).
// mock is temporary content (alt texts of the stock photos). Other page texts (contact, notFound) are POC test text, not
// school content.
export const fr = {
  languageName: 'Français',
  brand: { name: 'Ecole Privée Enour' },
  nav: {
    label: 'Navigation principale',
    home: 'Accueil',
    school: 'Qui sommes-nous',
    'school-life': 'Vie scolaire',
    'football-academy': 'Académie de football',
    'pre-registration': 'Pré-inscription',
    contact: 'Contact',
  },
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
      preRegistration: 'Pré-inscription',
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
    enrolment: {
      heading: 'Pré-inscription',
      text: 'Vous souhaitez inscrire votre enfant ? Vous pouvez préparer une demande de pré-inscription à envoyer à l’école.',
      button: 'Faire une pré-inscription',
    },
    contactCta: {
      heading: 'Contact',
      text: 'Pour toute question, contactez l’école.',
      button: 'Contacter l’école',
    },
  },
  preRegistration: {
    title: 'Pré-inscription | Ecole Privée Enour',
    description:
      'Préparer une demande de pré-inscription à l’Ecole Privée Enour, école primaire privée à Bizerte, ou contacter l’école par téléphone ou par e-mail.',
    heading: 'Pré-inscription',
    intro:
      'Ce formulaire prépare un e-mail de demande de pré-inscription adressé à l’école. Il s’ouvre dans votre application de messagerie : vous pouvez le relire avant de l’envoyer.',
    form: {
      heading: 'Demande de pré-inscription',
      requiredNote: 'Les champs marqués « obligatoire » doivent être remplis.',
      required: 'obligatoire',
      optional: 'facultatif',
      parentName: 'Nom complet du parent',
      phone: 'Téléphone',
      phoneHint: 'Chiffres, espaces et « + » acceptés.',
      email: 'E-mail',
      childName: 'Prénom de l’enfant',
      level: 'Année souhaitée',
      levelPlaceholder: 'Choisir une année',
      grade1: '1re année',
      grade2: '2e année',
      grade3: '3e année',
      grade4: '4e année',
      grade5: '5e année',
      grade6: '6e année',
      message: 'Message',
      messageHint: '{{max}} caractères au maximum.',
      consent:
        'J’accepte que ces informations soient envoyées à l’école par e-mail, depuis ma messagerie.',
      privacy:
        'Ces informations servent à l’école pour vous répondre au sujet de la pré-inscription. Ce site ne les enregistre pas : elles partent de votre messagerie vers l’adresse e-mail de l’école.',
      submit: 'Préparer l’e-mail',
      errorPrefix: 'Erreur :',
      summaryTitle: 'Le formulaire contient des erreurs. Corrigez les champs suivants :',
      errors: {
        parentNameRequired: 'Indiquez le nom complet du parent.',
        phoneRequired: 'Indiquez un numéro de téléphone.',
        phoneInvalid:
          'Indiquez un numéro de téléphone valide : de {{min}} à {{max}} chiffres, avec des espaces ou un « + » si besoin.',
        emailInvalid: 'Indiquez une adresse e-mail valide, par exemple nom@exemple.com.',
        levelRequired: 'Choisissez l’année souhaitée.',
        consentRequired: 'Cochez la case pour accepter l’envoi des informations à l’école.',
      },
      opened:
        'Votre application de messagerie devrait s’ouvrir avec un e-mail prêt pour l’école. Vérifiez-le, puis envoyez-le. Si rien ne s’ouvre, écrivez ou appelez l’école avec les coordonnées indiquées sur cette page.',
    },
    direct: {
      heading: 'Contacter l’école directement',
      text: 'Vous pouvez aussi appeler l’école ou lui écrire.',
    },
    // The prepared email is always written in French, whatever the page language.
    email: {
      subject: 'Demande de pré-inscription',
      // Short labels keep the mailto: URL short.
      greeting: 'Bonjour,',
      intro: 'Demande préparée sur le site de l’école.',
      parentName: 'Parent',
      phone: 'Téléphone',
      email: 'E-mail',
      childName: 'Enfant',
      level: 'Année',
      message: 'Message',
      notProvided: 'Non indiqué',
      consent: 'Consentement à l’envoi par e-mail : oui',
    },
  },
  school: {
    title: 'Qui sommes-nous | Ecole Privée Enour',
    description:
      'L’Ecole Privée Enour, école primaire privée à Bizerte de la première à la sixième année : enseignement, activités sportives, académie de football et fêtes.',
    heading: 'Qui sommes-nous',
    intro:
      'L’Ecole Privée Enour est une école primaire privée située à Bizerte. Elle accueille les élèves de la première à la sixième année.',
    teaching: {
      heading: 'Enseignement',
      text: 'L’enseignement comprend l’arabe, le français, l’anglais, les mathématiques et les autres matières du programme primaire tunisien.',
    },
    daily: {
      heading: 'L’école au quotidien',
      sports:
        'Des activités sportives sont organisées pour les élèves, et l’école dispose d’une académie de football.',
      events: 'L’école organise des fêtes de fin d’année et des événements particuliers.',
      menu: 'Les menus de la semaine sont publiés et changent régulièrement.',
      schoolLifeLink: 'Découvrir la vie scolaire',
      footballLink: 'Découvrir l’académie de football',
    },
    pending:
      'Les valeurs éducatives, le bien-être des élèves, l’histoire de l’école et le message de la direction seront précisés par l’école.',
  },
  schoolLife: {
    title: 'Vie scolaire | Ecole Privée Enour',
    description:
      'Vie scolaire à l’Ecole Privée Enour, école primaire privée à Bizerte : activités sportives, académie de football, fêtes de fin d’année et événements particuliers.',
    heading: 'Vie scolaire',
    intro:
      'La vie scolaire comprend des activités sportives, des fêtes de fin d’année et des événements particuliers.',
    sports: {
      heading: 'Activités sportives',
      text: 'Des activités sportives sont organisées pour les élèves.',
      football: 'L’école dispose aussi d’une académie de football.',
      footballLink: 'Découvrir l’académie de football',
      team: { heading: 'Sports collectifs' },
      // User-supplied statement (2026-12-04), not verified by the school (Q-47).
      // Boxing is named only here: not in titles, descriptions, alt texts or other pages.
      individual: {
        heading: 'Sports individuels',
        text: 'L’école propose aussi des sports individuels, par exemple la boxe.',
        pending:
          'Les sports individuels pratiqués et les informations pratiques seront précisés par l’école.',
      },
    },
    events: {
      heading: 'Fêtes et événements',
      text: 'L’école organise des fêtes de fin d’année et des événements particuliers.',
      pending: 'Les dates et la description des événements seront précisées par l’école.',
    },
  },
  footballAcademy: {
    title: 'Académie de football | Ecole Privée Enour',
    description:
      'Académie de football de l’Ecole Privée Enour à Bizerte : entraîneurs, séances d’entraînement, équipements et compétitions avec d’autres académies et écoles.',
    heading: 'Académie de football',
    intro: 'L’Ecole Privée Enour dispose d’une académie de football.',
    bands: { training: 'Entraîneurs et séances d’entraînement' },
    items: {
      coaches: {
        heading: 'Entraîneurs',
        text: 'Les entraînements sont encadrés par des entraîneurs.',
      },
      training: {
        heading: 'Séances d’entraînement',
        text: 'Des séances d’entraînement sont organisées.',
      },
      equipment: {
        heading: 'Équipements',
        text: 'L’académie dispose d’équipements pour la pratique du football.',
      },
      competitions: {
        heading: 'Compétitions',
        text: 'L’académie participe à des compétitions avec d’autres académies et écoles.',
      },
    },
    pending: 'Les informations pratiques (entraîneurs, horaires…) seront précisées par l’école.',
    schoolLifeLink: 'Voir les activités sportives de l’école',
  },
  pending: { label: 'En attente de l’école' },
  provisionalPhoto: { caption: 'Photo d’illustration provisoire' },
  pageLinks: {
    heading: 'Contact et pré-inscription',
    text: 'Pour toute question, contactez l’école ou préparez une demande de pré-inscription.',
    contact: 'Contacter l’école',
    preRegistration: 'Faire une pré-inscription',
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
    sportPhotos: {
      heroHuddle:
        'Photo d’illustration provisoire : de jeunes footballeurs en maillot se regroupent sur un terrain, vus de dos.',
      pitchWalk:
        'Photo d’illustration provisoire : des enfants en tenue de football marchent sur un terrain vers un but, vus de dos.',
      cones:
        'Photo d’illustration provisoire : une pile de plots d’entraînement sur un terrain synthétique, devant un but.',
      ballNet:
        'Photo d’illustration provisoire : un ballon de football au fond d’un filet de but, sur l’herbe.',
      hallSilhouette:
        'Photo d’illustration provisoire : la silhouette d’une personne dans une salle de sport, à contre-jour.',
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
