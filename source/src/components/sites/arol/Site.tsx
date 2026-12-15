import { cats, projects, services, topics, img, EMAIL, PHONE, PHONE_LABEL, WHATSAPP, PORTFOLIO, GITHUB, LINKEDIN, FACEBOOK } from "./content";
import * as I from "./icons";

const PER_PAGE = 6;

function Pill({ cat }: { cat: keyof typeof cats }) {
  const c = cats[cat];
  return <span className="ad-pill" style={{ background: c.color }}>{c.label}</span>;
}

function Logo({ small = false }: { small?: boolean }) {
  return (
    <a href="#top" className={`ad-logo${small ? " is-small" : ""}`} aria-label="Arol Djoutsop, accueil">
      <span className="ad-logo-mark"><img src={img("logo-mark.png")} alt="" width={44} height={44} /></span>
      <span className="ad-logo-text"><strong>Arol Djoutsop</strong><small>DEJESUS</small></span>
    </a>
  );
}

const nav = [
  { href: "#projets", label: "Projets" },
  { href: "#services", label: "Services" },
  { href: "#domaines", label: "Domaines" },
  { href: "#methode", label: "Méthode" },
  { href: "#contact", label: "Contact" },
  { href: "#a-propos", label: "À propos" },
];

const method = [
  { n: "01", t: "Échange et cadrage", d: "On parle de votre besoin, gratuitement et sans engagement." },
  { n: "02", t: "Devis clair", d: "Un prix et un délai précis, sans surprise ensuite." },
  { n: "03", t: "Développement suivi", d: "Des points réguliers et une démo à chaque étape." },
  { n: "04", t: "Livraison et suivi", d: "Mise en ligne, formation et accompagnement après le lancement." },
];

export function Site() {
  const pages = Math.ceil(projects.length / PER_PAGE);
  return (
    <div className="ad-root" id="top">
      <div className="ad-topbar">
        <a href={WHATSAPP} target="_blank" rel="noopener">Me contacter sur WhatsApp : {PHONE_LABEL}</a>
      </div>

      <header className="ad-header" data-header>
        <div className="ad-header-inner">
          <button className="ad-icon-btn ad-only-mobile" data-open-search aria-label="Rechercher"><I.Search /></button>
          <Logo />
          <nav className="ad-nav" aria-label="Navigation principale">
            {nav.map((n) => <a key={n.href} href={n.href}>{n.label}</a>)}
            <button className="ad-icon-btn" data-open-search aria-label="Rechercher"><I.Search /></button>
          </nav>
          <button className="ad-icon-btn ad-only-mobile" data-open-drawer aria-label="Ouvrir le menu"><I.Dots /></button>
        </div>
      </header>

      <div className="ad-drawer" data-drawer aria-hidden="true">
        <div className="ad-drawer-panel">
          <div className="ad-drawer-head"><Logo small /><button className="ad-icon-btn" data-close-drawer aria-label="Fermer le menu"><I.Close /></button></div>
          <nav>{nav.map((n) => <a key={n.href} href={n.href} data-close-drawer>{n.label}</a>)}</nav>
          <a className="ad-btn ad-btn-wa" href={WHATSAPP} target="_blank" rel="noopener"><I.WhatsApp width={20} height={20} /> Écrire sur WhatsApp</a>
        </div>
      </div>

      <main>
        <section className="ad-container ad-hero">
          <div className="ad-hero-text" data-reveal>
            <h2>Vous avez un projet de site, d&apos;application ou de logiciel ? Je le construis pour qu&apos;il dure.</h2>
            <p>
              Je suis <strong>Arol Djoutsop</strong>, ingénieur logiciel et IA basé au Cameroun. J&apos;accompagne les entreprises, les écoles et les organisations
              <strong> du premier échange jusqu&apos;à la mise en production</strong> : <a href="#services">sites et applications web</a>,{" "}
              <a href="#services">applications mobiles</a>, référencement, déploiement, design et vidéo.
            </p>
            <p>
              Parcourez mes <a href="#projets">projets récents</a> et les <a href="#services">services</a> que je propose, ou découvrez mon{" "}
              <a href={PORTFOLIO} target="_blank" rel="noopener">portfolio complet</a>. Je réponds à chaque demande <strong>sous 24 heures</strong>.
            </p>
            <form className="ad-quote" data-quote>
              <label htmlFor="ad-quote-email">Recevoir un devis gratuit par e-mail</label>
              <div className="ad-quote-row">
                <input id="ad-quote-email" type="email" name="email" placeholder="Votre adresse e-mail" required autoComplete="email" />
                <button type="submit" className="ad-btn">C&apos;est parti</button>
              </div>
              <p className="ad-quote-note" data-quote-note hidden>Votre messagerie s&apos;ouvre avec une demande de devis prête à envoyer.</p>
            </form>
          </div>
          <div className="ad-hero-photo" data-reveal>
            <img src={img("arol-hero.jpg")} alt="Arol Djoutsop" width={720} height={720} />
          </div>
        </section>

        <section className="ad-container ad-section" id="domaines">
          <h3 className="ad-title"><I.Sparkle /> Domaines populaires</h3>
          <div className="ad-topics" data-reveal>
            <div className="ad-topics-list">
              {topics.map((t) => {
                const c = cats[t.cat];
                return (
                  <button key={t.cat} className="ad-topic" data-filter={t.cat} aria-label={`Voir ${c.label}`}>
                    <span className="ad-topic-badge" style={{ background: c.color }}>
                      <I.CatIcon id={c.icon} size={30} />
                      <span className="ad-topic-count">{t.count}</span>
                    </span>
                    <span className="ad-topic-label">{c.label}</span>
                  </button>
                );
              })}
            </div>
            <span className="ad-topics-or">ou</span>
            <a href="#projets" className="ad-btn" data-filter="all">Parcourir</a>
          </div>
        </section>

        <section className="ad-container ad-section" id="projets">
          <div className="ad-section-head">
            <h3 className="ad-title"><I.Sparkle /> Projets récents</h3>
            <p className="ad-filter-state" data-filter-state hidden>
              <span data-filter-label /> <button className="ad-link-btn" data-filter="all">Tout afficher</button>
            </p>
          </div>
          <div className="ad-grid" data-projects>
            {projects.map((p, i) => (
              <article key={p.slug} className="ad-card" data-cat={p.cat} data-page={Math.floor(i / PER_PAGE) + 1} data-reveal
                data-search={`${p.title} ${cats[p.cat].label} ${p.stack} ${p.excerpt}`}>
                <button className="ad-card-hit" data-open-project={p.slug} aria-label={`Voir le projet ${p.title}`} />
                <div className="ad-card-media">
                  <img src={img(p.image)} alt="" loading="lazy" width={840} height={560} />
                  <Pill cat={p.cat} />
                </div>
                <div className="ad-card-body">
                  <h4>{p.title}</h4>
                  <p>{p.excerpt}</p>
                  <div className="ad-meta">
                    <img src={img("arol-avatar.jpg")} alt="" width={28} height={28} />
                    <span className="ad-meta-name">Arol Djoutsop</span>
                    <I.Clock className="ad-meta-icon" width={16} height={16} />
                    <span>{p.stack}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <div className="ad-pager" data-pager data-pages={pages}>
            <button className="ad-btn ad-btn-ghost" data-prev disabled>Précédent</button>
            <span data-page-label>Page 1 sur {pages}</span>
            <button className="ad-btn" data-next>Suivant</button>
          </div>
        </section>

        <section className="ad-container ad-section" id="services">
          <h3 className="ad-title"><I.Sparkle /> Mes services</h3>
          <div className="ad-grid">
            {services.map((s) => {
              const c = cats[s.cat];
              return (
                <article key={s.slug} className="ad-card ad-card-service" data-reveal data-search={`${s.title} ${c.label} ${s.excerpt} ${s.points.join(" ")}`}>
                  <a className="ad-card-hit" href={`${WHATSAPP.split("?")[0]}?text=${encodeURIComponent(`Bonjour Arol, je suis intéressé par : ${s.title}.`)}`} target="_blank" rel="noopener" aria-label={`Demander un devis pour ${s.title}`} />
                  <div className="ad-card-media ad-illus" style={{ ["--c" as string]: c.color }}>
                    <span className="ad-illus-ring" /><span className="ad-illus-ring is-2" />
                    <span className="ad-illus-icon"><I.CatIcon id={c.icon} size={64} /></span>
                    <ul className="ad-illus-points">{s.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
                    <Pill cat={s.cat} />
                  </div>
                  <div className="ad-card-body">
                    <h4>{s.title}</h4>
                    <p>{s.excerpt}</p>
                    <div className="ad-meta">
                      <img src={img("arol-avatar.jpg")} alt="" width={28} height={28} />
                      <span className="ad-meta-name">Devis gratuit</span>
                      <I.Clock className="ad-meta-icon" width={16} height={16} />
                      <span>Réponse en 24 h</span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="ad-container ad-section" id="methode">
          <h3 className="ad-title"><I.Sparkle /> Comment je travaille</h3>
          <ol className="ad-steps" data-reveal>
            {method.map((m) => (
              <li key={m.n}><span className="ad-step-n">{m.n}</span><strong>{m.t}</strong><p>{m.d}</p></li>
            ))}
          </ol>
          <div className="ad-cta" data-reveal>
            <div>
              <strong>Un projet en tête ?</strong>
              <p>Parlons-en. Le premier échange est gratuit et sans engagement.</p>
            </div>
            <div className="ad-cta-actions">
              <a className="ad-btn ad-btn-wa" href={WHATSAPP} target="_blank" rel="noopener"><I.WhatsApp width={20} height={20} /> WhatsApp</a>
              <a className="ad-btn ad-btn-light" href={`mailto:${EMAIL}?subject=${encodeURIComponent("Demande de devis")}`}><I.Mail width={18} height={18} /> E-mail</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="ad-footer">
        <div className="ad-container">
          <details className="ad-acc" id="offres">
            <summary>Services <span className="ad-acc-icon"><I.Plus width={18} height={18} /></span></summary>
            <ul className="ad-acc-links">
              {services.map((s) => <li key={s.slug}><a href="#services">{s.title}</a></li>)}
            </ul>
          </details>
          <details className="ad-acc" id="a-propos">
            <summary>À propos <span className="ad-acc-icon"><I.Plus width={18} height={18} /></span></summary>
            <div className="ad-acc-body">
              <p>Ingénieur logiciel et IA, je conçois des produits numériques qui durent, du concept à la mise en production. J&apos;ai travaillé avec des écoles, des entreprises, des universités et des institutions, au Cameroun comme à l&apos;international. Le code vous appartient, et je travaille à distance partout dans le monde.</p>
              <ul className="ad-acc-links">
                <li><a href={PORTFOLIO} target="_blank" rel="noopener">Portfolio complet</a></li>
              </ul>
              <div className="ad-socials">
                <a href={LINKEDIN} target="_blank" rel="noopener" aria-label="LinkedIn"><I.LinkedIn /></a>
                <a href={GITHUB} target="_blank" rel="noopener" aria-label="GitHub"><I.GitHub /></a>
                <a href={FACEBOOK} target="_blank" rel="noopener" aria-label="Facebook"><I.Facebook /></a>
              </div>
            </div>
          </details>
          <details className="ad-acc" id="contact">
            <summary>Contact <span className="ad-acc-icon"><I.Plus width={18} height={18} /></span></summary>
            <ul className="ad-acc-links ad-contact">
              <li><a href={WHATSAPP} target="_blank" rel="noopener"><I.WhatsApp width={18} height={18} /> WhatsApp : {PHONE_LABEL}</a></li>
              <li><a href={`tel:${PHONE}`}><I.Phone width={18} height={18} /> {PHONE_LABEL}</a></li>
              <li><a href={`mailto:${EMAIL}`}><I.Mail width={18} height={18} /> {EMAIL}</a></li>
              <li><span><I.Pin width={18} height={18} /> Cameroun, missions à distance partout</span></li>
            </ul>
          </details>
          <p className="ad-copy">© Arol Djoutsop, 2024–2026</p>
        </div>
      </footer>

      <a className="ad-float-wa" href={WHATSAPP} target="_blank" rel="noopener" aria-label="Écrire sur WhatsApp"><I.WhatsApp /></a>
      <button className="ad-float-top" data-to-top aria-label="Revenir en haut"><I.ArrowUp /></button>

      <div className="ad-search" data-search-box aria-hidden="true" role="dialog" aria-label="Recherche">
        <button className="ad-search-close" data-close-search aria-label="Fermer la recherche"><I.Close width={28} height={28} /></button>
        <div className="ad-search-inner">
          <input type="search" placeholder="Rechercher un projet ou un service…" data-search-input aria-label="Rechercher" />
          <p className="ad-search-hint">Tapez un mot, par exemple « mobile », « vote » ou « SEO ». Échap pour fermer.</p>
          <ul className="ad-search-results" data-search-results />
        </div>
      </div>

      <div className="ad-modal" data-modal aria-hidden="true" role="dialog" aria-modal="true" aria-labelledby="ad-modal-title">
        <div className="ad-modal-panel">
          <button className="ad-modal-close" data-close-modal aria-label="Fermer"><I.Close /></button>
          <div data-modal-body />
        </div>
      </div>

      <div hidden>
        {projects.map((p) => (
          <div key={p.slug} id={`detail-${p.slug}`}>
            <div className="ad-modal-media"><img src={img(p.image)} alt="" width={840} height={560} /><Pill cat={p.cat} /></div>
            <div className="ad-modal-text">
              <h4 className="ad-modal-h">{p.title}</h4>
              <p>{p.detail}</p>
              <p className="ad-modal-stack"><I.Check width={16} height={16} /> {p.stack}</p>
              <div className="ad-modal-links">
                {p.links.map((l) => (
                  <a key={l.href} className="ad-btn" href={l.href} target="_blank" rel="noopener">{l.label} <I.External width={16} height={16} /></a>
                ))}
                <a className="ad-btn ad-btn-wa" href={WHATSAPP} target="_blank" rel="noopener"><I.WhatsApp width={18} height={18} /> Un projet similaire ?</a>
              </div>
            </div>
          </div>
        ))}
      </div>

      <script src="/sites/arol/site.js" defer />
    </div>
  );
}
