// Arabic is the text already in the page; French and English replace it on demand.
const T = {
  fr: {
    page: 'Application de la clinique',
    title: 'Prenez rendez-vous à la clinique depuis votre téléphone',
    lead: 'Téléchargez l’application, réservez votre rendez-vous et suivez votre tour en salle d’attente.',
    download: 'Télécharger pour Android',
    meta: 'Gratuit. Wi-Fi conseillé pour le téléchargement.',
    installTitle: 'Comment l’installer',
    s1: 'Téléchargez le fichier', s1d: 'Ouvrez cette page sur votre téléphone et appuyez sur le bouton de téléchargement.',
    s2: 'Ouvrez le fichier', s2d: 'Si Android bloque l’installation, appuyez sur « Paramètres », autorisez ce navigateur, puis revenez et appuyez sur « Installer ». Vous pourrez retirer cette autorisation ensuite.',
    s3: 'Créez votre compte', s3d: 'Utilisez votre numéro de téléphone et votre e-mail, puis saisissez le code reçu par e-mail. Vérifiez aussi les spams.',
    s4: 'Apportez votre pièce d’identité', s4d: 'La réception confirme votre compte lors de votre première visite.',
    usesTitle: 'Ce que vous pouvez faire',
    u1: 'Réserver ou annuler un rendez-vous', u2: 'Suivre votre tour en salle d’attente', u3: 'Consulter ce que le médecin partage avec vous de votre dossier',
    iphone: 'L’application est disponible uniquement sur Android pour le moment. Si vous avez un iPhone, prenez rendez-vous auprès de la réception.',
    footer: 'Téléchargez l’application uniquement depuis cette page. La clinique ne vous demandera jamais votre mot de passe.',
  },
  en: {
    page: 'Clinic app',
    title: 'Book your clinic visit from your phone',
    lead: 'Download the clinic app, book your appointment and follow your turn in the waiting room.',
    download: 'Download for Android',
    meta: 'Free. Wi-Fi recommended for the download.',
    installTitle: 'How to install it',
    s1: 'Download the file', s1d: 'Open this page on your phone and tap the download button.',
    s2: 'Open the file', s2d: 'If Android blocks the installation, tap “Settings”, allow this browser, then go back and tap “Install”. You can remove this permission afterwards.',
    s3: 'Create your account', s3d: 'Use your phone number and email, then enter the code sent to your email. Check your spam folder too.',
    s4: 'Bring your ID card', s4d: 'Reception confirms your account at your first visit.',
    usesTitle: 'What you can do',
    u1: 'Book or cancel an appointment', u2: 'Follow your turn in the waiting room', u3: 'See what the doctor shares with you from your file',
    iphone: 'The app is only available for Android for now. If you have an iPhone, book your appointment with reception.',
    footer: 'Only download the app from this page. The clinic will never ask you for your password.',
  },
};
const nodes = [...document.querySelectorAll('[data-t]')];
T.ar = { page: document.title };
for (const n of nodes) T.ar[n.dataset.t] = n.textContent;

function show(lang) {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.title = T[lang].page;
  for (const n of nodes) n.textContent = T[lang][n.dataset.t];
  for (const b of document.querySelectorAll('[data-lang]')) b.setAttribute('aria-pressed', String(b.dataset.lang === lang));
}
for (const b of document.querySelectorAll('[data-lang]')) b.addEventListener('click', () => show(b.dataset.lang));
