import type { ReactNode } from "react";
import { articles, cats, img, EMAIL, PHONE, PHONE_LABEL, WHATSAPP, PORTFOLIO, GITHUB, LINKEDIN, FACEBOOK, type Article, type Block } from "./content";
import * as I from "./icons";

export const nav = [
  { href: "/#web", label: "Sites web" },
  { href: "/#mobile", label: "Mobile" },
  { href: "/#seo", label: "SEO & GEO" },
  { href: "/#cas", label: "Études de cas" },
  { href: PORTFOLIO, label: "Mon site", ext: true },
  { href: "/#a-propos", label: "À propos" },
];

const ext = { target: "_blank", rel: "noopener" };

export function Logo({ small = false }: { small?: boolean }) {
  return (
    <a href="/" className={`ad-logo${small ? " is-small" : ""}`} aria-label="Blog d'Arol Djoutsop, accueil">
      <span className="ad-logo-mark"><img src={img("logo-mark.png")} alt="" width={44} height={44} /></span>
      <span className="ad-logo-text"><strong>Arol Djoutsop</strong><small>LE BLOG</small></span>
    </a>
  );
}

// Texte enrichi : **gras** et [lien](url)
export function Rich({ text }: { text: string }) {
  const out: ReactNode[] = [];
  const re = /\*\*(.+?)\*\*|\[(.+?)\]\((.+?)\)/g;
  let last = 0, m: RegExpExecArray | null, k = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    if (m[1]) out.push(<strong key={k++}>{m[1]}</strong>);
    else { const href = m[3]; const isExt = /^https?:/.test(href); out.push(<a key={k++} href={href} {...(isExt ? ext : {})}>{m[2]}</a>); }
    last = re.lastIndex;
  }
  if (last < text.length) out.push(text.slice(last));
  return <>{out}</>;
}

export function Pill({ cat, link = false }: { cat: string; link?: boolean }) {
  const c = cats[cat];
  return link
    ? <a href={`/#${c.id}`} className="ad-pill is-inline" style={{ background: c.color }}>{c.label}</a>
    : <span className="ad-pill" style={{ background: c.color }}>{c.label}</span>;
}

export function Cover({ a, big = false }: { a: Article; big?: boolean }) {
  const c = cats[a.cat];
  if ("img" in a.cover) return <img src={img(a.cover.img)} alt="" loading={big ? undefined : "lazy"} width={840} height={560} />;
  return (
    <div className="ad-illus" style={{ ["--c" as string]: c.color }}>
      <span className="ad-illus-ring" /><span className="ad-illus-ring is-2" />
      <span className="ad-illus-icon"><I.CatIcon id={c.icon} size={big ? 64 : 54} /></span>
      <ul className="ad-illus-points">{a.cover.illus.map((t) => <li key={t}>{t}</li>)}</ul>
    </div>
  );
}

export function Meta({ a }: { a: Article }) {
  return (
    <div className="ad-meta">
      <img src={img("arol-avatar.jpg")} alt="" width={28} height={28} />
      <span className="ad-meta-name">Arol Djoutsop</span>
      <I.Clock className="ad-meta-icon" width={16} height={16} />
      <span>{a.minutes} Min de lecture</span>
    </div>
  );
}

export function Card({ a, page }: { a: Article; page?: number }) {
  const c = cats[a.cat];
  return (
    <article className="ad-card" data-cat={a.cat} data-page={page} data-reveal>
      <a className="ad-card-hit" href={`/articles/${a.slug}`} aria-label={a.title} />
      <div className="ad-card-media">
        <Cover a={a} />
        <span className="ad-pill" style={{ background: c.color }}>{c.label}</span>
      </div>
      <div className="ad-card-body">
        <h2>{a.title}</h2>
        <p>{a.excerpt}</p>
        <Meta a={a} />
      </div>
    </article>
  );
}

export function Blocks({ body }: { body: Block[] }) {
  return (
    <>
      {body.map((b, i) => {
        if (typeof b === "string") return <p key={i}><Rich text={b} /></p>;
        if ("h" in b) return <h3 key={i}>{b.h}</h3>;
        if ("ul" in b) return <ul key={i}>{b.ul.map((t, j) => <li key={j}><Rich text={t} /></li>)}</ul>;
        if ("ol" in b) return <ol key={i}>{b.ol.map((t, j) => <li key={j}><Rich text={t} /></li>)}</ol>;
        if ("tip" in b) return <p key={i} className="ad-tip"><I.Sparkle width={20} height={20} /><span><Rich text={b.tip} /></span></p>;
        const t = articles.find((x) => x.slug === b.also);
        return t ? <p key={i} className="ad-also"><strong>Lire aussi :</strong> <a href={`/articles/${t.slug}`}>{t.title}</a></p> : null;
      })}
    </>
  );
}

export function Chrome({ children }: { children: ReactNode }) {
  return (
    <div className="ad-root" id="top">
      <div className="ad-topbar"><a href={WHATSAPP} {...ext}>Me contacter sur WhatsApp : {PHONE_LABEL}</a></div>

      <header className="ad-header" data-header>
        <div className="ad-header-inner">
          <button className="ad-icon-btn ad-only-mobile" data-open-search aria-label="Rechercher"><I.Search /></button>
          <Logo />
          <nav className="ad-nav" aria-label="Navigation principale">
            {nav.map((n) => <a key={n.href} href={n.href} {...(n.ext ? ext : {})}>{n.label}</a>)}
            <button className="ad-icon-btn" data-open-search aria-label="Rechercher"><I.Search /></button>
          </nav>
          <button className="ad-icon-btn ad-only-mobile" data-open-drawer aria-label="Ouvrir le menu"><I.Dots /></button>
        </div>
      </header>

      <div className="ad-drawer" data-drawer aria-hidden="true">
        <div className="ad-drawer-panel">
          <div className="ad-drawer-head"><Logo small /><button className="ad-icon-btn" data-close-drawer aria-label="Fermer le menu"><I.Close /></button></div>
          <nav>{nav.map((n) => <a key={n.href} href={n.href} data-close-drawer {...(n.ext ? ext : {})}>{n.label}</a>)}</nav>
          <a className="ad-btn ad-btn-wa" href={WHATSAPP} {...ext}><I.WhatsApp width={20} height={20} /> Écrire sur WhatsApp</a>
        </div>
      </div>

      <main>{children}</main>

      <footer className="ad-footer">
        <div className="ad-container">
          <details className="ad-acc" id="offres">
            <summary>Offres <span className="ad-acc-icon"><I.Plus width={18} height={18} /></span></summary>
            <ul className="ad-acc-links">
              <li><a href={PORTFOLIO} {...ext}>Sites et applications web</a></li>
              <li><a href={PORTFOLIO} {...ext}>Applications mobiles Android et iOS</a></li>
              <li><a href={PORTFOLIO} {...ext}>Paiement Mobile Money et vote en ligne</a></li>
              <li><a href={PORTFOLIO} {...ext}>Référencement SEO et GEO</a></li>
              <li><a href={PORTFOLIO} {...ext}>Hébergement, déploiement et IA</a></li>
            </ul>
          </details>
          <details className="ad-acc" id="a-propos">
            <summary>À propos <span className="ad-acc-icon"><I.Plus width={18} height={18} /></span></summary>
            <div className="ad-acc-body">
              <p>Je suis Arol Djoutsop, ingénieur logiciel et IA basé au Cameroun. Sur ce blog, je partage ce que j&apos;apprends en construisant des sites, des applications et des outils pour des entreprises, des écoles et des organisations.</p>
              <ul className="ad-acc-links">
                <li><a href={PORTFOLIO} {...ext}>Mon site et mes réalisations</a></li>
                <li><a href="/#articles">Tous les articles</a></li>
              </ul>
            </div>
          </details>
          <details className="ad-acc" id="contact">
            <summary>Contact <span className="ad-acc-icon"><I.Plus width={18} height={18} /></span></summary>
            <ul className="ad-acc-links">
              <li><a href={WHATSAPP} {...ext}><I.WhatsApp width={18} height={18} /> WhatsApp</a></li>
              <li><a href={`tel:${PHONE}`}><I.Phone width={18} height={18} /> {PHONE_LABEL}</a></li>
              <li><a href={`mailto:${EMAIL}`}><I.Mail width={18} height={18} /> {EMAIL}</a></li>
              <li><span><I.Pin width={18} height={18} /> Cameroun, à distance partout</span></li>
            </ul>
            <div className="ad-socials">
              <a href={LINKEDIN} {...ext} aria-label="LinkedIn"><I.LinkedIn /></a>
              <a href={GITHUB} {...ext} aria-label="GitHub"><I.GitHub /></a>
              <a href={FACEBOOK} {...ext} aria-label="Facebook"><I.Facebook /></a>
            </div>
          </details>
          <p className="ad-copy">© Arol Djoutsop, 2024-2026</p>
        </div>
      </footer>

      <a className="ad-float-wa" href={WHATSAPP} {...ext} aria-label="Écrire sur WhatsApp"><I.WhatsApp /></a>
      <button className="ad-float-top" data-to-top aria-label="Revenir en haut"><I.ArrowUp /></button>

      <div className="ad-search" data-search-box role="dialog" aria-modal="true" aria-label="Rechercher un article" aria-hidden="true">
        <button className="ad-search-close" data-close-search aria-label="Fermer la recherche"><I.Close width={30} height={30} /></button>
        <div className="ad-search-inner">
          <input type="search" placeholder="Rechercher un article…" data-search-input aria-label="Rechercher un article" />
          <p className="ad-search-hint" data-search-hint>Exemples : Mobile Money, Flutter, Google, prix d&apos;un site</p>
          <ul className="ad-search-results" data-search-results />
        </div>
        <ul hidden data-search-index>
          {articles.map((a) => (
            <li key={a.slug} data-search={`${a.title} ${cats[a.cat].label} ${a.excerpt}`} data-color={cats[a.cat].color} data-label={cats[a.cat].label}>
              <a href={`/articles/${a.slug}`}>{a.title}</a>
            </li>
          ))}
        </ul>
      </div>

      <script src="/sites/arol/site.js" defer />
    </div>
  );
}
