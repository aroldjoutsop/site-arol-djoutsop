// Contenu du blog d'Arol Djoutsop. Articles de départ écrits pour Arol, à relire avant publication.
export const PHONE = "+237682194162";
export const PHONE_LABEL = "+237 682 19 41 62";
export const EMAIL = "aroldjoutsop19@gmail.com";
export const WHATSAPP_BASE = "https://wa.me/237682194162";
export const WHATSAPP = `${WHATSAPP_BASE}?text=${encodeURIComponent("Bonjour Arol, je viens de votre blog et j'ai un projet.")}`;
export const PORTFOLIO = "https://www.aroldjoutsop.tech/";
export const GITHUB = "https://github.com/aroldjoutsop";
export const LINKEDIN = "https://www.linkedin.com/in/arol-djoutsop-5175182a2";
export const FACEBOOK = "https://www.facebook.com/share/1UgVtAeYqP/";
export const AUTHOR = "Arol Djoutsop";

export const img = (name: string) => `/sites/arol/img/${name}`;

export type Cat = { id: string; label: string; color: string; icon: string };
export const cats: Record<string, Cat> = {
  web: { id: "web", label: "Sites web", color: "#206a35", icon: "web" },
  mobile: { id: "mobile", label: "Mobile", color: "#f34115", icon: "mobile" },
  seo: { id: "seo", label: "SEO & GEO", color: "#c9306f", icon: "seo" },
  ia: { id: "ia", label: "IA", color: "#6e3fc9", icon: "ia" },
  cas: { id: "cas", label: "Études de cas", color: "#12898f", icon: "cas" },
  devops: { id: "devops", label: "Déploiement", color: "#2363c4", icon: "devops" },
};
export type CatId = keyof typeof cats;

// Bloc d'article : un paragraphe (texte), ou un objet typé. Dans le texte, **gras** et [lien](url).
export type Block = string | { h: string } | { ul: string[] } | { ol: string[] } | { also: string } | { tip: string };

export type Article = {
  slug: string;
  title: string;
  cat: CatId;
  cover: { img: string } | { illus: string[] };
  excerpt: string;
  minutes: number;
  level: 1 | 2 | 3;
  tag: string;
  popular?: boolean;
  body: Block[];
};

export const articles: Article[] = [
  {
    slug: "preparer-son-projet-digital-en-une-page",
    title: "Préparer son projet digital en une page avant de contacter un développeur",
    cat: "web", cover: { illus: ["Objectif", "Public", "Budget"] }, minutes: 4, level: 1, tag: "Débutant",
    excerpt: "Avant de demander un devis, une seule page bien remplie vous fait gagner des semaines. Voici les questions à vous poser, dans l'ordre…",
    body: [
      "La plupart des projets de sites ou d'applications qui dérapent n'ont pas un problème technique au départ. Ils ont un problème de clarté. Le client sait qu'il veut « un site » ou « une application », mais pas encore ce qu'il en attend. Le développeur devine, le devis change trois fois, et tout le monde perd du temps.",
      "La bonne nouvelle, c'est qu'il suffit souvent d'**une seule page** pour éviter cela. Pas un cahier des charges de quarante pages : une page simple, que vous pouvez écrire en une heure.",
      { h: "1. L'objectif, en une phrase" },
      "Commencez par ce que le projet doit changer pour vous. « Recevoir plus de demandes de devis », « vendre en ligne sans passer par WhatsApp », « permettre aux parents de payer la scolarité depuis leur téléphone ». Si vous n'arrivez pas à l'écrire en une phrase, c'est le premier point à éclaircir.",
      { h: "2. Pour qui ?" },
      "Décrivez les personnes qui vont utiliser le site ou l'application. Sont-elles plutôt sur téléphone ou sur ordinateur ? Paient-elles par Mobile Money, par carte, en espèces ? Lisent-elles en français, en anglais, les deux ? Ces réponses changent beaucoup de choses dans la conception.",
      { h: "3. Les fonctionnalités indispensables" },
      "Listez seulement ce qui est indispensable pour le lancement. Le reste ira dans une deuxième liste « plus tard ». Par exemple :",
      { ul: ["Présenter les services et les prix", "Formulaire de contact et bouton WhatsApp", "Paiement Mobile Money (plus tard)", "Espace client (plus tard)"] },
      { also: "site-vitrine-boutique-ou-application-web" },
      { h: "4. Des exemples que vous aimez" },
      "Notez deux ou trois sites ou applications que vous trouvez réussis, et pourquoi. « J'aime la simplicité de celui-ci », « j'aime la façon dont celui-là présente ses produits ». C'est la manière la plus rapide de se comprendre sur le style.",
      { h: "5. Le budget et la date" },
      "Beaucoup hésitent à donner un budget, de peur de payer plus. En réalité, une fourchette permet au développeur de vous proposer la solution qui tient dedans, plutôt qu'une solution idéale hors de portée. Ajoutez la date à laquelle le projet doit être en ligne, et si cette date est fixe (un événement, une rentrée scolaire) ou souple.",
      { tip: "Avec cette page, un premier échange de trente minutes suffit souvent pour obtenir un devis clair. C'est d'ailleurs ce que je demande en premier quand on me contacte." },
    ],
  },
  {
    slug: "site-vitrine-boutique-ou-application-web",
    title: "Site vitrine, boutique en ligne ou application web : lequel choisir ?",
    cat: "web", cover: { illus: ["Vitrine", "E-commerce", "SaaS"] }, minutes: 5, level: 1, tag: "Débutant", popular: true,
    excerpt: "Les trois mots reviennent dans toutes les demandes de devis, mais ils ne désignent pas du tout la même chose. Voici comment choisir sans se tromper…",
    body: [
      "Quand une entreprise me contacte, la première question n'est pas technique. C'est : de quoi avez-vous vraiment besoin ? Car derrière le mot « site », il y a trois familles de projets très différentes, avec des délais et des budgets qui n'ont rien à voir.",
      { h: "Le site vitrine : être trouvé et inspirer confiance" },
      "Un site vitrine présente votre activité : qui vous êtes, ce que vous proposez, comment vous contacter. Il n'y a pas de compte client ni de paiement. C'est souvent le bon point de départ pour une PME, une école, un cabinet ou un centre de santé.",
      "Son rôle est simple : quand quelqu'un entend parler de vous, il vous cherche sur Google, tombe sur un site clair et rassurant, et vous écrit. Un bon site vitrine se construit en quelques jours à deux semaines.",
      { h: "La boutique en ligne : vendre sans être présent" },
      "Une boutique en ligne ajoute un catalogue, un panier, le paiement et le suivi des commandes. Elle a du sens si vous vendez des produits qui peuvent être commandés sans discussion préalable. Au Cameroun, la vraie question est souvent celle du paiement : Mobile Money, paiement à la livraison, ou les deux.",
      { also: "integrer-orange-money-et-mtn-momo" },
      { h: "L'application web : un outil qui travaille pour vous" },
      "Une application web est un logiciel accessible depuis le navigateur : gestion des inscriptions d'une école, plateforme de vote, outil de réservation, tableau de bord interne. Chaque utilisateur a un compte, des données, des droits. C'est le projet le plus riche, mais aussi celui qui peut transformer le fonctionnement d'une organisation.",
      { h: "Comment choisir ?" },
      { ul: ["Vous voulez surtout être trouvé et contacté : **site vitrine**.", "Vous voulez encaisser des ventes en ligne : **boutique en ligne**.", "Vous voulez automatiser un processus ou servir des utilisateurs connectés : **application web**."] },
      "Rien n'empêche de commencer petit. Beaucoup de mes clients démarrent avec un site vitrine, puis ajoutent un espace de commande ou un outil interne quand le besoin est confirmé. C'est souvent la manière la plus sûre d'investir.",
    ],
  },
  {
    slug: "ce-qui-fait-varier-le-prix-dun-site-web",
    title: "Ce qui fait vraiment varier le prix d'un site web",
    cat: "web", cover: { illus: ["Pages", "Fonctions", "Contenus"] }, minutes: 4, level: 1, tag: "Débutant",
    excerpt: "Deux devis pour « un site » peuvent aller du simple au décuple. Ce n'est pas forcément de l'arnaque : voici les cinq facteurs qui font la différence…",
    body: [
      "« Combien coûte un site ? » C'est la question que l'on me pose le plus. La réponse honnête est : cela dépend. Mais cela dépend de choses précises, que vous pouvez comprendre et maîtriser.",
      { h: "1. Le nombre de pages et de modèles" },
      "Un site d'une page n'a pas le même coût qu'un site de vingt pages. Ce qui compte surtout, c'est le nombre de **modèles différents** : une page d'accueil, une page service, une page article. Dix pages construites sur le même modèle coûtent moins cher que cinq pages toutes différentes.",
      { h: "2. Les fonctionnalités" },
      "Formulaire de contact, prise de rendez-vous, paiement Mobile Money, espace membre, tableau de bord : chaque fonctionnalité ajoute du développement, des tests et de la maintenance. C'est souvent ici que les écarts entre devis se creusent.",
      { h: "3. Les contenus" },
      "Qui écrit les textes ? Qui fournit les photos ? Si tout est prêt, le projet avance vite. S'il faut rédiger, traduire en anglais, faire des photos ou des visuels, il faut le prévoir dans le devis.",
      { h: "4. Le sur-mesure ou le modèle" },
      "Un site basé sur un modèle existant est plus rapide à livrer. Un design sur mesure prend plus de temps mais reflète mieux votre marque. Les deux ont leur place, l'important est de savoir ce que l'on achète.",
      { h: "5. Ce qui se passe après la mise en ligne" },
      "Hébergement, nom de domaine, sauvegardes, mises à jour, référencement : un site n'est pas terminé le jour où il est en ligne. Demandez toujours ce qui est inclus après la livraison, et ce qui sera facturé à part.",
      { also: "mettre-son-site-en-ligne-sans-stress" },
      { tip: "Pour comparer deux devis, demandez-leur la même liste : pages, fonctionnalités, contenus, délai et suivi après livraison. Les écarts deviennent alors faciles à comprendre." },
    ],
  },
  {
    slug: "integrer-orange-money-et-mtn-momo",
    title: "Intégrer Orange Money et MTN MoMo dans votre application : comment ça marche",
    cat: "mobile", cover: { illus: ["Orange Money", "MTN MoMo", "Webhook"] }, minutes: 6, level: 2, tag: "Intermédiaire", popular: true,
    excerpt: "Au Cameroun, une application qui ne prend pas le Mobile Money perd une grande partie de ses clients. Voici le parcours d'un paiement, étape par étape…",
    body: [
      "J'ai intégré le paiement Mobile Money dans plusieurs projets, dont une plateforme de vote et une application de commande. À chaque fois, les clients me posent les mêmes questions : est-ce sûr, est-ce compliqué, combien de temps faut-il ? Voici l'essentiel, sans jargon.",
      { h: "Le parcours d'un paiement" },
      { ol: ["Le client choisit Orange Money ou MTN MoMo et saisit son numéro.", "Votre serveur envoie une demande de paiement à l'opérateur ou à un agrégateur.", "Le client reçoit une notification sur son téléphone et confirme avec son code secret.", "L'opérateur prévient votre serveur du résultat (succès, échec, expiration).", "Votre application valide la commande seulement après cette confirmation."] },
      "Le point le plus important est le dernier : **on ne valide jamais une commande sur la seule parole du téléphone du client**. C'est le serveur qui vérifie le statut du paiement auprès de l'opérateur.",
      { h: "Passer par l'opérateur ou par un agrégateur ?" },
      "Les opérateurs proposent leurs propres interfaces de programmation, mais l'accès demande des démarches administratives et un contrat par opérateur. Les agrégateurs de paiement locaux regroupent plusieurs moyens de paiement derrière une seule intégration. Ils prennent une commission, mais vous font gagner beaucoup de temps.",
      "Pour une petite structure qui démarre, je conseille généralement un agrégateur. Pour un volume important, une intégration directe peut devenir intéressante.",
      { h: "Les pièges à éviter" },
      { ul: ["Oublier les paiements en attente : un client peut confirmer plusieurs minutes après.", "Créer deux commandes quand le client appuie deux fois sur « Payer ».", "Ne pas garder de trace : chaque transaction doit avoir une référence unique.", "Tester uniquement avec de petits montants en production, sans environnement de test."] },
      { also: "etude-de-cas-vote-en-ligne-mobile-money" },
      { h: "Combien de temps faut-il ?" },
      "Une fois les comptes marchands ouverts, l'intégration elle-même prend quelques jours, tests compris. Ce sont souvent les démarches d'ouverture de compte qui prennent le plus de temps : lancez-les dès le début du projet.",
    ],
  },
  {
    slug: "une-seule-application-pour-android-et-iphone",
    title: "Une seule application pour Android et iPhone : pourquoi je travaille avec Flutter",
    cat: "mobile", cover: { illus: ["Flutter", "Android", "iOS"] }, minutes: 4, level: 1, tag: "Débutant",
    excerpt: "Développer deux applications séparées coûte cher. Flutter permet d'écrire une seule base de code pour les deux plateformes. Voici ce que cela change pour vous…",
    body: [
      "Il y a quelques années, lancer une application mobile voulait souvent dire payer deux développements : un pour Android, un pour iPhone. Deux équipes, deux budgets, et des versions qui ne se ressemblent jamais tout à fait.",
      "Aujourd'hui, je construis mes applications mobiles avec **Flutter**, le framework créé par Google. Le principe : on écrit le code une seule fois, et on obtient une application Android et une application iOS.",
      { h: "Ce que cela change pour un client" },
      { ul: ["**Un seul budget** de développement pour les deux plateformes.", "**Les mêmes fonctionnalités** le même jour sur Android et sur iPhone.", "**Des corrections plus rapides** : un bug corrigé l'est partout.", "**Une application fluide**, proche de ce que donne une application native."] },
      { h: "Est-ce adapté à tous les projets ?" },
      "Pour la grande majorité des applications de commerce, de réservation, de gestion ou de services, oui. Les applications que j'ai réalisées pour la vente de véhicules ou la commande au marché en sont de bons exemples.",
      "Il existe des cas plus particuliers, comme certains jeux très exigeants ou des fonctions très spécifiques d'un appareil, où d'autres choix peuvent être préférables. On en parle toujours au moment du cadrage.",
      { also: "etude-de-cas-nkwel" },
      { h: "Et le web ?" },
      "Flutter peut aussi produire une version web. Dans la pratique, pour un site public qui doit être bien référencé sur Google, je préfère souvent un site construit avec des outils web classiques, et garder Flutter pour l'application mobile. Chaque outil à sa place.",
    ],
  },
  {
    slug: "publier-son-application-sur-google-play",
    title: "Publier son application sur Google Play : les étapes à prévoir",
    cat: "mobile", cover: { illus: ["Compte", "Tests", "Publication"] }, minutes: 5, level: 2, tag: "Intermédiaire",
    excerpt: "Votre application est prête, mais elle n'est pas encore sur le Play Store. Entre le compte développeur, les tests fermés et la fiche, voici ce qui vous attend…",
    body: [
      "Beaucoup de porteurs de projet pensent que l'application terminée sera en ligne le lendemain. Sur Google Play, il faut compter avec plusieurs étapes, dont certaines prennent du temps. Mieux vaut les connaître dès le début.",
      { h: "1. Le compte développeur" },
      "Il faut un compte Google Play Console, avec des frais d'inscription uniques, et une vérification d'identité. Pour une entreprise, le compte doit être ouvert au nom de l'entreprise, avec ses documents. Prévoyez quelques jours pour la vérification.",
      { h: "2. Les tests fermés" },
      "Pour un compte personnel récent, Google demande de faire tester l'application par un groupe de testeurs pendant une période minimale avant de pouvoir la publier pour tout le monde. Il faut donc réunir ces testeurs à l'avance : collègues, amis, premiers clients.",
      { tip: "Vérifiez les conditions exactes dans votre Play Console au moment de publier : Google les fait évoluer régulièrement." },
      { h: "3. La fiche de l'application" },
      "Nom, description courte et longue, captures d'écran, icône, catégorie, coordonnées : la fiche est votre vitrine. Elle doit être soignée, et elle compte pour être trouvé dans les recherches du Play Store.",
      { h: "4. Les déclarations obligatoires" },
      "Politique de confidentialité accessible en ligne, déclaration des données collectées, classification du contenu, public visé : Google vérifie ces informations. Une déclaration incomplète est l'une des causes de refus les plus fréquentes.",
      { h: "5. La revue et la mise en ligne" },
      "Après envoi, l'application est examinée par Google. Cela peut prendre de quelques heures à plusieurs jours. Ensuite, chaque mise à jour repasse par une revue, souvent plus courte.",
      { also: "une-seule-application-pour-android-et-iphone" },
      "Je m'occupe de ces étapes pour mes clients, mais je leur conseille toujours d'ouvrir le compte à leur nom : l'application doit leur appartenir.",
    ],
  },
  {
    slug: "etre-trouve-sur-google-a-yaounde-ou-douala",
    title: "Être trouvé sur Google à Yaoundé ou à Douala : les bases du référencement local",
    cat: "seo", cover: { illus: ["Fiche Google", "Avis", "Pages locales"] }, minutes: 5, level: 1, tag: "Débutant", popular: true,
    excerpt: "Quand quelqu'un cherche « pharmacie à Bastos » ou « garage à Akwa », Google montre une carte et trois adresses. Voici comment faire partie de ces trois…",
    body: [
      "Pour une entreprise locale, la plupart des recherches importantes contiennent un lieu : « restaurant à Bonapriso », « clinique à Odza », « imprimerie Yaoundé ». Google affiche alors une carte avec quelques établissements, avant même les sites web. Être dans cette liste change tout.",
      { h: "1. Créer et compléter votre fiche d'établissement Google" },
      "C'est gratuit, et c'est la base. Renseignez le nom exact, la catégorie, l'adresse ou la zone desservie, les horaires, le numéro de téléphone, le lien vers votre site et des photos réelles. Une fiche complète inspire confiance et apparaît plus souvent.",
      { h: "2. Les mêmes informations partout" },
      "Votre nom, votre adresse et votre numéro doivent être écrits de la même manière sur votre site, votre fiche Google, Facebook et les annuaires. Les incohérences sèment le doute, chez Google comme chez vos clients.",
      { h: "3. Les avis clients" },
      "Demandez à vos clients satisfaits de laisser un avis, et répondez à tous les avis, même aux critiques. Une réponse polie et précise à un avis négatif rassure souvent plus qu'une série d'avis parfaits.",
      { h: "4. Un site qui parle de votre ville" },
      "Votre site doit dire clairement où vous êtes et quels quartiers vous servez. Si vous intervenez dans plusieurs villes, une page par ville avec un contenu utile vaut mieux qu'une liste de noms de villes en bas de page.",
      { h: "5. Un site rapide sur téléphone" },
      "La majorité des recherches locales se font sur téléphone, souvent avec une connexion moyenne. Un site lent fait fuir les visiteurs avant même qu'ils ne voient votre numéro.",
      { also: "etre-cite-par-chatgpt-et-perplexity" },
      { tip: "Commencez par la fiche Google et les avis : c'est ce qui donne le plus de résultats pour le moins d'efforts." },
    ],
  },
  {
    slug: "etre-cite-par-chatgpt-et-perplexity",
    title: "Être cité par ChatGPT et Perplexity : le GEO expliqué simplement",
    cat: "seo", cover: { illus: ["ChatGPT", "Perplexity", "Gemini"] }, minutes: 5, level: 2, tag: "Intermédiaire",
    excerpt: "De plus en plus de clients posent leurs questions à une IA plutôt qu'à Google. Le GEO consiste à faire en sorte que ces assistants parlent de vous…",
    body: [
      "« Quel développeur d'applications recommandes-tu au Cameroun ? » Cette question, beaucoup la posent désormais à ChatGPT, Gemini ou Perplexity. Ces assistants répondent en citant quelques noms et quelques sites. Le **GEO** (Generative Engine Optimization) consiste à travailler pour en faire partie.",
      { h: "Ce qui ne change pas" },
      "Les assistants s'appuient en grande partie sur le web public, souvent à travers des moteurs de recherche. Un site bien référencé sur Google a donc déjà une longueur d'avance. Le GEO ne remplace pas le SEO : il le prolonge.",
      { also: "etre-trouve-sur-google-a-yaounde-ou-douala" },
      { h: "Ce qui compte davantage" },
      { ul: ["**Des réponses claires** : une page qui répond directement à une question est plus facile à citer.", "**Des faits vérifiables** : adresse, services, prix indicatifs, réalisations avec des noms et des liens.", "**Être mentionné ailleurs** : articles, annuaires sérieux, partenaires, presse locale.", "**Des données structurées** (Schema.org) qui décrivent votre entreprise, vos services et vos articles."] },
      { h: "Des actions concrètes pour commencer" },
      { ol: ["Créez une page « Questions fréquentes » avec de vraies questions de clients.", "Rédigez une page « À propos » précise : qui, où, depuis quand, pour qui.", "Publiez régulièrement des articles utiles, comme ceux de ce blog.", "Demandez aux assistants ce qu'ils savent de vous, et corrigez les informations manquantes sur votre site."] },
      "Le GEO évolue vite et personne ne contrôle les réponses d'une IA. Mais les entreprises qui publient des informations claires et fiables sont, de loin, celles qui ont le plus de chances d'être citées.",
    ],
  },
  {
    slug: "cinq-usages-concrets-de-lia-dans-une-petite-entreprise",
    title: "Cinq usages concrets de l'IA dans une petite entreprise",
    cat: "ia", cover: { illus: ["Réponses", "Résumés", "Automatisation"] }, minutes: 4, level: 1, tag: "Débutant",
    excerpt: "Pas besoin d'un grand budget pour profiter de l'intelligence artificielle. Voici cinq usages simples qui font gagner du temps chaque semaine…",
    body: [
      "On entend beaucoup parler d'intelligence artificielle, souvent de manière abstraite. Dans les entreprises que j'accompagne, les gains les plus réels viennent d'usages très simples, intégrés au travail de tous les jours.",
      { h: "1. Préparer les réponses aux clients" },
      "Les questions reviennent souvent : prix, délais, disponibilité. Un assistant peut proposer un brouillon de réponse que l'équipe relit et envoie. On gagne du temps sans perdre le contact humain.",
      { h: "2. Résumer les longs documents" },
      "Appels d'offres, contrats, rapports : l'IA aide à en extraire les points clés en quelques minutes. Il faut toujours vérifier les passages importants dans le document original.",
      { h: "3. Traduire entre le français et l'anglais" },
      "Au Cameroun, beaucoup de clients et de partenaires attendent les deux langues. L'IA donne une première traduction de bonne qualité, à faire relire pour les documents officiels.",
      { h: "4. Extraire des informations de factures ou de formulaires" },
      "Plutôt que de recopier à la main des montants, des dates ou des noms, un outil peut les lire et les ranger dans un tableau. C'est l'un des usages qui rapporte le plus vite.",
      { h: "5. Répondre aux questions fréquentes sur WhatsApp ou sur le site" },
      "Un assistant bien configuré peut répondre aux questions simples à toute heure et passer la main à un humain quand c'est nécessaire.",
      { h: "Les précautions à prendre" },
      { ul: ["Ne jamais confier de données sensibles à un outil sans savoir où elles vont.", "Toujours faire relire ce qui part chez un client.", "Commencer petit, mesurer le temps gagné, puis étendre."] },
      { also: "preparer-son-projet-digital-en-une-page" },
    ],
  },
  {
    slug: "mettre-son-site-en-ligne-sans-stress",
    title: "Mettre son site en ligne sans stress : hébergement, HTTPS et sauvegardes",
    cat: "devops", cover: { illus: ["Hébergement", "HTTPS", "Sauvegardes"] }, minutes: 5, level: 2, tag: "Intermédiaire",
    excerpt: "Un site peut être magnifique et tomber le jour où vous en avez le plus besoin. Voici les bases d'une mise en ligne solide, expliquées simplement…",
    body: [
      "On parle beaucoup du design d'un site, beaucoup moins de ce qui se passe une fois qu'il est en ligne. Pourtant, c'est là que se jouent la sécurité, la vitesse et la tranquillité d'esprit.",
      { h: "Choisir le bon hébergement" },
      "Un site vitrine peut être hébergé sur une plateforme simple, rapide et peu coûteuse. Une application avec des comptes, des paiements et une base de données a besoin d'un serveur (VPS ou cloud) bien configuré. Le bon choix dépend du projet, pas de la mode.",
      { h: "Le HTTPS, obligatoire" },
      "Le petit cadenas dans la barre d'adresse indique que les échanges sont chiffrés. Sans lui, les navigateurs affichent un avertissement qui fait fuir les visiteurs. Des certificats gratuits existent : il n'y a aucune raison de s'en passer.",
      { h: "Les sauvegardes" },
      "La règle que j'applique : des sauvegardes automatiques, régulières, stockées à un autre endroit que le serveur, et **testées**. Une sauvegarde qu'on n'a jamais essayé de restaurer n'est qu'un espoir.",
      { h: "Des mises en ligne sans coupure" },
      "Avec une chaîne d'intégration et de déploiement continus (CI/CD), chaque modification est testée automatiquement puis publiée. Fini les fichiers envoyés à la main un vendredi soir.",
      { h: "La surveillance" },
      "Un outil de surveillance vérifie que le site répond, plusieurs fois par heure, et prévient dès qu'il tombe. Mieux vaut l'apprendre par une alerte que par un client.",
      { ul: ["Hébergement adapté au projet", "HTTPS actif", "Sauvegardes automatiques et testées", "Déploiement automatisé", "Surveillance avec alertes"] },
      { also: "ce-qui-fait-varier-le-prix-dun-site-web" },
    ],
  },
  {
    slug: "etude-de-cas-nkwel",
    title: "Étude de cas : NKWEL, faire son marché depuis son téléphone",
    cat: "cas", cover: { img: "nkwel-mobile.jpg" }, minutes: 4, level: 2, tag: "Retour d'expérience",
    excerpt: "Une application Flutter et un site pour commander au marché, payer en ligne et se faire livrer. Retour sur les choix qui comptent dans ce type de projet…",
    body: [
      "NKWEL est une application e-commerce que j'ai développée avec Flutter. L'idée est simple : faire son marché sans quitter la maison. Le client choisit ses produits auprès de vendeurs, paie de manière sécurisée et se fait livrer.",
      "Le projet comprend aussi une version web, qui va plus loin : passer une commande, faire son marché, réserver un service, inscrire ses enfants à l'école ou se faire livrer par moto-taxi. L'application est disponible sur Google Play et sur l'App Store.",
      { h: "Les fonctionnalités clés" },
      { ul: ["Vendeurs et catégories de produits", "Panier et commande", "Paiement sécurisé", "Suivi de la livraison", "Version web pour les services complémentaires"] },
      { h: "Ce qui compte dans ce type de projet" },
      "Une application de commande au marché ne ressemble pas à une boutique en ligne classique. Les produits changent, les prix bougent, les quantités sont parfois approximatives. L'interface doit rester simple pour des clients qui ne sont pas tous habitués aux achats en ligne.",
      "Le paiement et la livraison sont au cœur de la confiance. Le client doit savoir à chaque instant où en est sa commande, et le paiement ne doit être confirmé qu'une fois réellement reçu.",
      { also: "integrer-orange-money-et-mtn-momo" },
      { h: "Pourquoi Flutter" },
      "Avec une seule base de code, l'application est sortie en même temps sur Android et sur iPhone, et chaque amélioration arrive sur les deux plateformes.",
      "Vous voulez voir le résultat ? L'application et le site sont présentés sur [mon site](https://www.aroldjoutsop.tech/).",
    ],
  },
  {
    slug: "etude-de-cas-vote-en-ligne-mobile-money",
    title: "Étude de cas : organiser une élection en ligne avec paiement Mobile Money",
    cat: "cas", cover: { img: "bal-uao.jpg" }, minutes: 5, level: 2, tag: "Retour d'expérience",
    excerpt: "Deux plateformes de vote réalisées pour l'Université Alassane Ouattara : un vote transparent pour les élections PCO et l'élection du roi et de la reine du bal…",
    body: [
      "J'ai réalisé deux plateformes de vote en ligne pour l'Université Alassane Ouattara, en Côte d'Ivoire. Deux projets proches en apparence, mais avec des besoins bien différents.",
      { h: "VotezPCO : la transparence avant tout" },
      "Pour les élections PCO, conçues avec le comité étudiant, la priorité était la confiance : chaque votant doit être sûr que son vote compte, et chaque candidat doit pouvoir accepter le résultat. La plateforme met l'accent sur la sécurité et la transparence du processus.",
      { h: "Bal UAO : le vote comme événement" },
      "Pour l'élection du roi et de la reine du bal, le vote fait partie de la fête. Les participants votent en payant par Mobile Money, et les résultats s'affichent en direct. L'enjeu technique principal : encaisser beaucoup de petits paiements en peu de temps, sans perdre un seul vote.",
      { also: "integrer-orange-money-et-mtn-momo" },
      { h: "Les règles que j'applique à toute plateforme de vote" },
      { ol: ["Un vote n'est compté qu'après confirmation du paiement par le serveur.", "Chaque transaction a une référence unique, pour ne jamais compter deux fois.", "Les résultats affichés sont calculés à partir des votes enregistrés, pas d'un compteur modifiable.", "La plateforme est testée à plein régime avant le jour J."] },
      { h: "Pour qui ?" },
      "Ce type de plateforme convient aux universités, aux associations, aux concours de beauté ou de talents et aux festivals. Si vous organisez un événement avec un vote du public, [écrivez-moi sur WhatsApp](https://wa.me/237682194162) pour en parler.",
    ],
  },
];

export const bySlug = (slug: string) => articles.find((a) => a.slug === slug);
export const catCount = (cat: string) => articles.filter((a) => a.cat === cat).length;
export const topics: CatId[] = ["web", "mobile", "seo", "cas", "ia"];
