---
title: À propos
titre_seo: "À propos d'Arol Djoutsop, ingénieur logiciel et IA"
permalink: /a-propos/
hero: /assets/img/a-propos-hero.jpg
description: "Arol Djoutsop, ingénieur logiciel et IA basé à Yaoundé, au Cameroun : son parcours, son diplôme de l'IAI, sa mission, ses valeurs et la raison d'être de ce blog."
---
Je m'appelle **Arol Djoutsop**. Je suis ingénieur logiciel et IA, basé au Cameroun. Je conçois, je sécurise et j'automatise des systèmes numériques (sites, applications mobiles et web, infrastructure DevOps, automatisations par l'IA) pour des entreprises, des écoles et des organisations, au Cameroun et à l'international.

## Mon parcours

Voici quelques photos de ma remise de diplôme d'ingénieur à l'Institut Africain d'Informatique (IAI), promotion 2024.

<div class="ad-gallery">
{%- for i in (1..12) -%}{%- capture n %}{% if i < 10 %}0{% endif %}{{ i }}{% endcapture -%}
<a href="{{ '/assets/img/parcours/diplome-iai-' | append: n | append: '.jpg' | relative_url }}" target="_blank" rel="noopener"><img src="{{ '/assets/img/parcours/diplome-iai-' | append: n | append: '-min.jpg' | relative_url }}" alt="Arol Djoutsop à sa remise de diplôme d'ingénieur à l'IAI, photo {{ i }}" loading="lazy" width="600" height="800"></a>
{%- endfor -%}
</div>

## Pourquoi ce blog ?

Beaucoup d'entrepreneurs et de responsables veulent un site, une application ou des outils numériques plus sûrs et plus automatisés, mais ne savent pas par où commencer, combien prévoir ni à qui faire confiance. J'ai créé ce blog pour partager, simplement, ce que j'apprends en construisant des projets réels : les bons choix, les erreurs à éviter et les étapes qui comptent.

## Ma mission

Aider les entrepreneurs, les écoles et les organisations africaines à utiliser le numérique pour gagner des clients, gagner du temps et mieux servir leur public, avec des outils modernes, fiables et adaptés au téléphone.

## Ma vision

Je crois que les meilleures solutions pour l'Afrique se construisent ici, avec les usages d'ici : le Mobile Money, le téléphone comme premier écran, des connexions parfois lentes. Je veux que chaque projet que je livre soit pensé pour ces réalités.

## Mes valeurs

- **Clarté** : j'explique ce que je fais, sans jargon, pour que vous décidiez en connaissance de cause.
- **Qualité** : un code propre, testé sur ordinateur et sur téléphone, et une mise en ligne fiable.
- **Engagement** : je reste disponible après la livraison, pour faire évoluer votre outil.
- **Honnêteté** : si une solution plus simple suffit, je vous le dis.

## Ce que je fais

- Sites web modernes et adaptés au téléphone
- Applications mobiles Android et iPhone
- Applications web et plateformes sur mesure
- DevOps : mise en ligne, hébergement, intégration continue et maintenance
- Cybersécurité : protection des serveurs, des applications et des données
- Automatisation par l'IA : tâches répétitives, assistants et intégrations
- Référencement sur Google et dans les IA (SEO et GEO)
- Design, motion design et vidéo

Vous voulez voir ce que j'ai déjà réalisé ? Rendez-vous sur la page [Réalisations](/realisations/) ou sur [mon site]({{ site.data.site.portfolio }}){:target="_blank" rel="noopener"}. Pour me parler de votre projet, passez par la page [Contact](/contact/).
