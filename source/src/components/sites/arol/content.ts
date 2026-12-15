// Contenu du site d'Arol Djoutsop (textes tirés de aroldjoutsop.tech, réécrits en français).
export const PHONE = "+237682194162";
export const PHONE_LABEL = "+237 682 19 41 62";
export const EMAIL = "aroldjoutsop19@gmail.com";
export const WHATSAPP = "https://wa.me/237682194162?text=Bonjour%20Arol%2C%20j%27ai%20un%20projet%20et%20j%27aimerais%20en%20parler%20avec%20vous.";
export const PORTFOLIO = "https://www.aroldjoutsop.tech/";
export const GITHUB = "https://github.com/aroldjoutsop";
export const LINKEDIN = "https://www.linkedin.com/in/arol-djoutsop-5175182a2";
export const FACEBOOK = "https://www.facebook.com/share/1UgVtAeYqP/";

export const img = (name: string) => `/sites/arol/img/${name}`;

export type Cat = { id: string; label: string; color: string; icon: string };

export const cats: Record<string, Cat> = {
  web: { id: "web", label: "Web", color: "#206a35", icon: "web" },
  mobile: { id: "mobile", label: "Mobile", color: "#f34115", icon: "mobile" },
  vote: { id: "vote", label: "Vote en ligne", color: "#6e3fc9", icon: "vote" },
  vitrine: { id: "vitrine", label: "Site vitrine", color: "#12898f", icon: "vitrine" },
  seo: { id: "seo", label: "SEO & GEO", color: "#c9306f", icon: "seo" },
  devops: { id: "devops", label: "DevOps", color: "#2363c4", icon: "devops" },
  design: { id: "design", label: "Design & motion", color: "#d98a06", icon: "design" },
  ia: { id: "ia", label: "IA appliquée", color: "#0f7f6c", icon: "ia" },
};

export type Project = {
  slug: string;
  title: string;
  cat: keyof typeof cats;
  image: string;
  excerpt: string;
  detail: string;
  stack: string;
  links: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    slug: "postora", title: "Postora, la gestion des réseaux sociaux", cat: "web", image: "postora.jpg", stack: "SaaS · IA",
    excerpt: "Un SaaS pour les community managers : publication sur plusieurs réseaux, statistiques et recommandations de l'IA…",
    detail: "Postora permet de publier sur Instagram, TikTok, LinkedIn, X et d'autres réseaux depuis un seul tableau de bord, de suivre les statistiques et de recevoir des recommandations de l'IA pour faire grandir une audience.",
    links: [],
  },
  {
    slug: "cinezeph", title: "Cinezeph, une plateforme de streaming", cat: "web", image: "cinezeph.jpg", stack: "Streaming",
    excerpt: "Films et séries classés par catégorie, bandes-annonces automatiques, reprise de lecture, liste personnelle et chaînes en direct…",
    detail: "Plateforme de streaming de films et de séries en cours de développement : catalogue par catégorie, bandes-annonces en lecture automatique, reprise de lecture, liste personnelle et chaînes en direct.",
    links: [{ label: "Voir le site", href: "https://cinezeph.vercel.app/" }],
  },
  {
    slug: "votezpco", title: "VotezPCO, le vote en ligne transparent", cat: "vote", image: "votezpco.jpg", stack: "Vote sécurisé",
    excerpt: "Un système de vote en ligne sûr et transparent pour les élections PCO, conçu avec le comité étudiant de l'Université Alassane Ouattara…",
    detail: "Système de vote en ligne transparent et sécurisé pour les élections PCO, réalisé avec le comité étudiant de l'Université Alassane Ouattara (Côte d'Ivoire).",
    links: [{ label: "Voir le site", href: "https://votezpco.foliotsa.net/" }],
  },
  {
    slug: "bal-uao", title: "Bal UAO, l'élection du roi et de la reine", cat: "vote", image: "bal-uao.jpg", stack: "Mobile Money",
    excerpt: "Une plateforme de vote avec paiement Mobile Money, vote sécurisé et résultats en direct pour le bal de l'université…",
    detail: "Plateforme de vote pour l'élection du roi et de la reine du bal de l'Université Alassane Ouattara : paiement Mobile Money, vote sécurisé et résultats en direct.",
    links: [{ label: "Voir le site", href: "https://vote-uao.netlify.app/" }],
  },
  {
    slug: "folio-eschool", title: "Folio E-School, apprendre les langues", cat: "mobile", image: "folio-eschool.jpg", stack: "iOS · Android · Web",
    excerpt: "Anglais, français, allemand et turc avec des experts natifs, sur iOS, Android et le web, avec une architecture en microservices…",
    detail: "Plateforme d'apprentissage des langues (anglais, français, allemand, turc) avec des experts natifs : applications iOS et Android, version web, architecture en microservices, réalisée avec des partenaires allemands.",
    links: [{ label: "Voir le code", href: "https://github.com/aroldjoutsop/E-SCHOOL-V2-LANGINGPAGE" }],
  },
  {
    slug: "nkwel-mobile", title: "NKWEL, faire son marché sans sortir", cat: "mobile", image: "nkwel-mobile.jpg", stack: "Flutter",
    excerpt: "Une application e-commerce en Flutter : vendeurs, catégories, paiement sécurisé et livraison à domicile…",
    detail: "Application mobile e-commerce (Flutter) pour faire ses courses au marché sans quitter la maison : vendeurs, catégories, paiement sécurisé et livraison.",
    links: [
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.nkwelbusiness.nkwel&hl=fr" },
      { label: "App Store", href: "https://apps.apple.com/cm/app/nkwel/id6754893419" },
    ],
  },
  {
    slug: "nkwel-web", title: "NKWEL Web, le lien avec vos partenaires locaux", cat: "web", image: "nkwel-web.jpg", stack: "Web · Paiement",
    excerpt: "Commander, faire le marché, réserver un service, inscrire ses enfants à l'école ou se faire livrer en moto-taxi…",
    detail: "Version web de NKWEL : passer une commande, faire son marché (NKWEL Market), réserver un service, inscrire ses enfants à l'école ou se faire livrer par moto-taxi, avec paiement sécurisé.",
    links: [{ label: "Voir le site", href: "https://nkwel.com/" }],
  },
  {
    slug: "saah-auto", title: "Saah Auto, acheter et vendre une voiture", cat: "mobile", image: "saah-auto.jpg", stack: "Flutter · 2FA",
    excerpt: "Annonces, recherche et mise en relation pour la concession Saah à Yaoundé, avec une console d'administration sécurisée…",
    detail: "Application mobile (Flutter) de vente de voitures pour la concession Saah (Groupe Dema Residence, Yaoundé) : annonces, recherche et mise en relation, plus une console web d'administration protégée par double authentification.",
    links: [],
  },
  {
    slug: "nhguide", title: "NH Guide, l'aide humanitaire en ligne", cat: "web", image: "nhguide.jpg", stack: "Plateforme sociale",
    excerpt: "Hébergements d'urgence, accès au logement et cours d'accompagnement, en collaboration avec le gouvernement américain…",
    detail: "Plateforme d'aide humanitaire et sociale (hébergements d'urgence, accès au logement, cours d'accompagnement) réalisée en collaboration avec le gouvernement américain.",
    links: [{ label: "Voir le site", href: "https://app.nhguide.org/" }],
  },
  {
    slug: "sayes", title: "Sayes Performance, gérer un centre sportif", cat: "web", image: "sayes.jpg", stack: "Gestion",
    excerpt: "Une plateforme de gestion pour une salle qui entraîne des athlètes professionnels, avec des partenaires turcs…",
    detail: "Plateforme de gestion d'une salle dédiée à l'entraînement d'athlètes professionnels (football et autres), en collaboration avec des partenaires turcs.",
    links: [{ label: "Voir le site", href: "https://www.sayesperformance.se/en" }],
  },
  {
    slug: "foliotsa", title: "Foliotsa, étudier à l'étranger", cat: "vitrine", image: "foliotsa.jpg", stack: "Site vitrine",
    excerpt: "Le site de Folio Travel & Education Services, l'agence qui accompagne les étudiants africains vers les études à l'étranger…",
    detail: "Site de Folio Travel & Education Services, une agence qui guide les étudiants africains pour leurs études à l'étranger.",
    links: [{ label: "Voir le site", href: "https://foliotsa.net/" }],
  },
  {
    slug: "folio-disticaret", title: "Folio Disticaret, le matériel agricole", cat: "vitrine", image: "folio-disticaret.jpg", stack: "Site vitrine",
    excerpt: "Un site vitrine pour une entreprise du secteur agricole : machines, tracteurs et équipements…",
    detail: "Site vitrine pour une entreprise du secteur agricole (équipements et tracteurs).",
    links: [],
  },
];

export type Service = { slug: string; title: string; cat: keyof typeof cats; excerpt: string; points: string[] };

export const services: Service[] = [
  { slug: "web", title: "Sites et applications web", cat: "web", excerpt: "Des sites vitrines aux plateformes SaaS sur mesure : modernes, rapides et sécurisés, avec React, Next.js et Node.js.", points: ["React & Next.js", "API Node.js", "E-commerce & SaaS"] },
  { slug: "mobile", title: "Applications mobiles iOS et Android", cat: "mobile", excerpt: "Une seule base de code Flutter pour iOS et Android, avec paiement Mobile Money et publication sur les stores.", points: ["Flutter", "Mobile Money", "Publication stores"] },
  { slug: "seo", title: "Référencement SEO et GEO", cat: "seo", excerpt: "Être visible sur Google et cité dans les réponses de ChatGPT, Gemini ou Perplexity : audit, contenu et données structurées.", points: ["Audit technique", "Présence dans les IA", "Schema.org"] },
  { slug: "devops", title: "Déploiement et maintenance", cat: "devops", excerpt: "Une mise en ligne fiable et un suivi dans la durée : cloud, VPS, intégration et livraison continues.", points: ["Cloud & VPS", "CI/CD", "Suivi & support"] },
  { slug: "design", title: "Design, motion et vidéo", cat: "design", excerpt: "Interfaces UI/UX, affiches, motion design et vidéos animées générées par le code avec Remotion.", points: ["UI/UX", "Motion design", "Remotion"] },
  { slug: "ia", title: "Intelligence artificielle appliquée", cat: "ia", excerpt: "Intégrer l'IA dans vos produits par API, et automatiser les tâches répétitives de votre équipe.", points: ["API d'IA", "Automatisation", "Assistants"] },
];

export const topics = [
  { cat: "web", count: projects.filter((p) => p.cat === "web").length },
  { cat: "mobile", count: projects.filter((p) => p.cat === "mobile").length },
  { cat: "vote", count: projects.filter((p) => p.cat === "vote").length },
  { cat: "vitrine", count: projects.filter((p) => p.cat === "vitrine").length },
  { cat: "seo", count: 1 },
] as const;
