// Interface texts. Content (projects, experiences, About) lives in data.json
// as { "en": "...", "fr": "..." } fields.
const strings = {
  en: {
    nav: { home: 'home', about: 'about', work: 'work', skills: 'skills', contact: 'contact' },
    switchLanguage: 'Afficher le site en français',
    pageTitle: 'André Mayala · Data Engineer',
    pageDescription: 'André Mayala, data engineer in Paris (Python, SQL, dbt, Airflow, GCP): projects, experience and CV.',
    header: {
      greeting: "Hi, I'm",
      role: 'Data engineer · Python, SQL, dbt, Airflow, GCP',
      status: 'Available now · Paris',
      projects: 'See my projects',
      cv: 'Download my CV',
    },
    about: {
      title: (
        <>I'm a former <span>Chemist</span>, currently <span>Data Engineer</span> <br />with an MSc <span>Software Architect &amp; Application Developer</span> from Epitech</>
      ),
      me: <>About <span>Me</span></>,
    },
    work: {
      title: <>My Creative <span>Portfolio</span> Section</>,
      filters: { 'Data Engineering': 'Data Engineering', Fullstack: 'Fullstack', All: 'All' },
      showDetails: 'show details',
      liveDemo: 'Live demo',
      close: 'Close',
    },
    skills: {
      title: 'Skills & Experiences',
      familiarWith: 'Familiar with',
      seeMore: 'See more',
      seeLess: 'See less',
    },
    footer: {
      title: 'Take a coffee & chat with me',
      downloadCv: 'Download my CV:',
      name: 'Your Name',
      email: 'Your Email',
      message: 'Your Message',
      send: 'Send Message',
      sending: 'Sending...',
      thanks: 'Thank you for getting in touch!',
      errorEmpty: 'Please fill in your name, email and message.',
      errorEmail: 'Please enter a valid email address.',
      errorSend: 'Something went wrong, your message was not sent. Please email me directly at andre.mayala@outlook.fr.',
    },
    rights: 'All rights reserved',
    cv: 'Download CV',
  },
  fr: {
    nav: { home: 'accueil', about: 'à propos', work: 'projets', skills: 'compétences', contact: 'contact' },
    switchLanguage: 'View the site in English',
    pageTitle: 'André Mayala · Data Engineer',
    pageDescription: 'André Mayala, data engineer à Paris (Python, SQL, dbt, Airflow, GCP) : projets, expériences et CV.',
    header: {
      greeting: 'Bonjour, je suis',
      role: 'Data engineer · Python, SQL, dbt, Airflow, GCP',
      status: 'Disponible immédiatement · Paris',
      projects: 'Voir mes projets',
      cv: 'Télécharger mon CV',
    },
    about: {
      title: (
        <>Ancien <span>chimiste</span>, aujourd'hui <span>data engineer</span> <br />diplômé d'un MSc <span>Architecte logiciel et développeur d'applications</span> d'Epitech</>
      ),
      me: <>À propos de <span>moi</span></>,
    },
    work: {
      title: <>Mes <span>projets</span></>,
      filters: { 'Data Engineering': 'Data Engineering', Fullstack: 'Fullstack', All: 'Tous' },
      showDetails: 'voir le détail',
      liveDemo: 'Démo en ligne',
      close: 'Fermer',
    },
    skills: {
      title: 'Compétences et expériences',
      familiarWith: 'Notions',
      seeMore: 'Voir plus',
      seeLess: 'Voir moins',
    },
    footer: {
      title: 'Prenons un café et discutons',
      downloadCv: 'Télécharger mon CV :',
      name: 'Votre nom',
      email: 'Votre e-mail',
      message: 'Votre message',
      send: 'Envoyer',
      sending: 'Envoi...',
      thanks: 'Merci pour votre message !',
      errorEmpty: 'Merci de renseigner votre nom, votre e-mail et votre message.',
      errorEmail: 'Merci de saisir une adresse e-mail valide.',
      errorSend: "Une erreur est survenue, votre message n'a pas été envoyé. Écrivez-moi directement à andre.mayala@outlook.fr.",
    },
    rights: 'Tous droits réservés',
    cv: 'Télécharger le CV',
  },
};

export default strings;
