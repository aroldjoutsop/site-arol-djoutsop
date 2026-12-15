import { articles, cats, topics, catCount, img, PORTFOLIO, WHATSAPP } from "./content";
import { Chrome, Card } from "./Chrome";
import * as I from "./icons";

const PER_PAGE = 6;
const START = "preparer-son-projet-digital-en-une-page";

export function Home() {
  const pages = Math.ceil(articles.length / PER_PAGE);
  const popular = articles.filter((a) => a.popular).slice(0, 3);
  return (
    <Chrome>
      <h1 className="ad-sr">Le blog d&apos;Arol Djoutsop</h1>
      <section className="ad-container ad-hero">
        <div className="ad-hero-text" data-reveal>
          <h2>Vous cherchez des conseils clairs pour réussir votre site, votre application ou votre présence en ligne ?</h2>
          <p>
            Sur ce blog, je partage ce que j&apos;apprends en construisant des <a href="/#web">sites web</a>, des{" "}
            <a href="/#mobile">applications mobiles</a> et des outils pour des entreprises, des écoles et des organisations en Afrique.
          </p>
          <p>
            Paiement <a href="/articles/integrer-orange-money-et-mtn-momo">Orange Money et MTN MoMo</a>, publication sur le Play Store,{" "}
            <a href="/#seo">référencement sur Google et dans les IA</a>, hébergement : <strong>des articles concrets, sans jargon</strong>, pour décider en connaissance de cause.
          </p>
          <p>Si vous êtes nouveau sur ce blog, démarrez avec cet article : <a href={`/articles/${START}`}>{articles.find((a) => a.slug === START)?.title}</a>.</p>
          <p>Pour découvrir mes réalisations et mes services, <a href={PORTFOLIO} target="_blank" rel="noopener">rendez-vous sur mon site</a>.</p>
          <form className="ad-quote" data-subscribe>
            <label htmlFor="ad-sub-email">Recevoir les articles par e-mail</label>
            <div className="ad-quote-row">
              <input id="ad-sub-email" type="email" name="email" placeholder="Saisir votre adresse e-mail" required autoComplete="email" />
              <button type="submit" className="ad-btn">C&apos;est parti</button>
            </div>
            <p className="ad-quote-note" data-subscribe-note hidden>Votre messagerie s&apos;ouvre avec une demande d&apos;inscription prête à envoyer.</p>
          </form>
        </div>
        <div className="ad-hero-photo" data-reveal>
          <img src={img("arol-hero.jpg")} alt="Arol Djoutsop" width={720} height={720} />
        </div>
      </section>

      <section className="ad-container ad-section" id="sujets">
        <h3 className="ad-title"><I.Sparkle /> Sujets populaires</h3>
        <div className="ad-topics" data-reveal>
          <div className="ad-topics-list">
            {topics.map((id) => {
              const c = cats[id];
              return (
                <a key={id} href={`/#${id}`} className="ad-topic" data-filter={id}>
                  <span className="ad-topic-badge" style={{ background: c.color }}>
                    <I.CatIcon id={c.icon} size={30} />
                    <span className="ad-topic-count">{catCount(id)}</span>
                  </span>
                  <span className="ad-topic-label">{c.label}</span>
                </a>
              );
            })}
          </div>
          <span className="ad-topics-or">ou</span>
          <a href="/#articles" className="ad-btn" data-filter="all">Parcourir</a>
        </div>
      </section>

      <section className="ad-container ad-section" id="articles">
        <div className="ad-section-head">
          <h3 className="ad-title"><I.Sparkle /> Articles récents</h3>
          <p className="ad-filter-state" data-filter-state hidden>
            <span data-filter-label /> <a href="/#articles" className="ad-link-btn" data-filter="all">Tout afficher</a>
          </p>
        </div>
        <div className="ad-grid" data-articles>
          {articles.map((a, i) => <Card key={a.slug} a={a} page={Math.floor(i / PER_PAGE) + 1} />)}
        </div>
        <nav className="ad-pager" data-pager data-pages={pages} aria-label="Pages d'articles">
          <button className="ad-btn ad-btn-ghost" data-prev disabled><I.ArrowRight style={{ transform: "rotate(180deg)" }} width={16} height={16} /> Précédent</button>
          <span data-page-label>Page 1 sur {pages}</span>
          <button className="ad-btn" data-next>Suivant <I.ArrowRight width={16} height={16} /></button>
        </nav>
      </section>

      <section className="ad-container ad-section" id="populaires">
        <h3 className="ad-title"><I.Sparkle /> Articles populaires</h3>
        <div className="ad-grid">{popular.map((a) => <Card key={a.slug} a={a} />)}</div>
      </section>

      <section className="ad-container ad-section">
        <div className="ad-cta" data-reveal>
          <div><strong>Un projet en tête ?</strong><p>Site, application mobile, paiement Mobile Money ou référencement : parlons-en.</p></div>
          <div className="ad-cta-actions">
            <a className="ad-btn ad-btn-light" href={WHATSAPP} target="_blank" rel="noopener"><I.WhatsApp width={20} height={20} /> Écrire sur WhatsApp</a>
            <a className="ad-btn ad-btn-light" href={PORTFOLIO} target="_blank" rel="noopener">Voir mon site <I.External width={16} height={16} /></a>
          </div>
        </div>
      </section>
    </Chrome>
  );
}
