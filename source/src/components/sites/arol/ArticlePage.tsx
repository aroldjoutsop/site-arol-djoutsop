import { articles, cats, img, PORTFOLIO, WHATSAPP, type Article } from "./content";
import { Chrome, Blocks, Card, Cover, Pill } from "./Chrome";
import * as I from "./icons";

export function ArticlePage({ a }: { a: Article }) {
  const c = cats[a.cat];
  const same = articles.filter((x) => x.cat === a.cat && x.slug !== a.slug);
  const more = (same.length >= 3 ? same : [...same, ...articles.filter((x) => x.cat !== a.cat && x.slug !== a.slug)]).slice(0, 4);
  const others = articles.filter((x) => x.slug !== a.slug);
  const next = [...others.filter((x) => x.popular), ...others.filter((x) => !x.popular && x.cat !== a.cat)].slice(0, 3);
  return (
    <Chrome>
      <div className="ad-container ad-post-wrap">
        <article className="ad-post" data-reveal>
          <h1>{a.title}</h1>
          <div className="ad-post-meta">
            <span><img src={img("arol-avatar.jpg")} alt="" width={30} height={30} /> <strong>Arol Djoutsop</strong></span>
            <span><I.Clock width={17} height={17} /> {a.minutes} Min de lecture</span>
            <span><I.Award width={17} height={17} /> Difficulté <span className="ad-stars" aria-label={`${a.level} sur 3`}>{[1, 2, 3].map((n) => <I.Star key={n} on={n <= a.level} />)}</span></span>
          </div>
          <div className="ad-post-cover"><Cover a={a} big /></div>
          <div className="ad-post-body"><Blocks body={a.body} /></div>

          <div className="ad-post-tax">
            <p><span>Dans la catégorie :</span> <Pill cat={a.cat} link /></p>
            <p><span>Taggé dans :</span> <span className="ad-tag"><I.Tag width={14} height={14} /> {a.tag}</span></p>
          </div>

          <div className="ad-share" data-share-box>
            <strong>Partager l&apos;article :</strong>
            <div className="ad-share-btns">
              <a href={PORTFOLIO} data-share="facebook" className="is-fb" target="_blank" rel="noopener" aria-label="Partager sur Facebook"><I.Facebook /> Facebook</a>
              <a href={PORTFOLIO} data-share="x" className="is-x" target="_blank" rel="noopener" aria-label="Partager sur X"><I.XLogo /> X</a>
              <a href={PORTFOLIO} data-share="linkedin" className="is-in" target="_blank" rel="noopener" aria-label="Partager sur LinkedIn"><I.LinkedIn /> LinkedIn</a>
              <a href={WHATSAPP} data-share="whatsapp" className="is-wa" target="_blank" rel="noopener" aria-label="Partager sur WhatsApp"><I.WhatsApp width={18} height={18} /> WhatsApp</a>
            </div>
            <div className="ad-copy-row">
              <input readOnly data-copy-url aria-label="Lien de l'article" value="" />
              <button className="ad-btn" data-copy-btn><I.Copy width={16} height={16} /> <span data-copy-label>Copier le lien</span></button>
            </div>
          </div>

          <aside className="ad-author">
            <img src={img("arol-avatar.jpg")} alt="" width={72} height={72} />
            <div>
              <strong>Arol Djoutsop</strong>
              <p>Ingénieur logiciel et IA au Cameroun. Je conçois des sites, des applications mobiles et des outils sur mesure, avec paiement Mobile Money quand il le faut.</p>
              <div className="ad-author-links">
                <a href={PORTFOLIO} target="_blank" rel="noopener">Voir mon site <I.External width={14} height={14} /></a>
                <a href={WHATSAPP} target="_blank" rel="noopener">Me parler de votre projet <I.ArrowRight width={14} height={14} /></a>
              </div>
            </div>
          </aside>
        </article>

        <aside className="ad-more" data-reveal>
          <h3>Plus dans cette catégorie <Pill cat={a.cat} link /></h3>
          <ol>
            {more.map((x, i) => (
              <li key={x.slug}><span className="ad-more-n" style={{ background: cats[x.cat].color }}>{i + 1}</span><a href={`/articles/${x.slug}`}>{x.title}</a></li>
            ))}
          </ol>
          <a href={`/#${c.id}`} className="ad-btn ad-btn-ghost">Voir tous les articles <I.ArrowRight width={16} height={16} /></a>
        </aside>
      </div>

      <section className="ad-container ad-section">
        <h3 className="ad-title"><I.Sparkle /> Articles populaires</h3>
        <div className="ad-grid">{next.map((x) => <Card key={x.slug} a={x} />)}</div>
      </section>
    </Chrome>
  );
}
