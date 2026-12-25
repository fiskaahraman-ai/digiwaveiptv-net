import Body from './Body';
import Pic from './Pic';
import { rich } from '@/lib/rich';
import { byPath } from '@/data/pages';
import { waHref } from '@/data/site';
import { pageGraph } from '@/lib/seo';

const day = (d) => new Date(`${d}T12:00:00Z`).toLocaleDateString('en-CA', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });

// Which anchor wording a page uses for a target rotates with the page's position, so anchors vary.
const turn = (from, to) => (from.length + to.length) % 2;

function Crumbs({ page }) {
  const mid = page.kind === 'guide' ? ['/setup/', 'Setup'] : page.kind === 'post' ? ['/blog/', 'Articles'] : null;
  return (
    <nav className="dw-crumbs" aria-label="Breadcrumb">
      <a href="/">Home</a>
      {mid && <> <span aria-hidden="true">/</span> <a href={mid[0]}>{mid[1]}</a></>}
      <span aria-hidden="true"> / </span><span>{page.crumb}</span>
    </nav>
  );
}

export default function Page({ page }) {
  const home = page.path === '/';
  const links = (page.rel || []).map((r) => byPath.get(r)).filter(Boolean);
  return (
    <main className={home ? 'dw-home' : 'dw-inner'}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageGraph(page)).replace(/</g, '\\u003c') }} />
      {home ? (
        <section className="dw-hero">
          <img className="dw-heroshot" src="/pics/remote-aimed-soccer-match-night.webp" srcSet="/pics/remote-aimed-soccer-match-phone.webp 800w, /pics/remote-aimed-soccer-match-night.webp 1600w" sizes="100vw" alt="Digiwave IPTV evening: a remote aimed at a soccer match on TV" width="1600" height="1067" fetchPriority="high" />
          <div className="dw-wrap">
            <div className="dw-panel">
              <h1>{page.h1}</h1>
              <p>{rich(page.lead)}</p>
              <div className="dw-actions">
                <a className="dw-btn" href={waHref('Hello, I would like to get started.')} target="_blank" rel="noopener noreferrer">Get started</a>
                <a className="dw-ghost" href="/free-trial/">Ask for a test line</a>
              </div>
            </div>
          </div>
        </section>
      ) : (
        <header className="dw-head">
          <div className="dw-wrap">
            <Crumbs page={page} />
            <div className={page.img ? 'dw-headgrid' : undefined}>
              <div>
                <h1>{page.h1}</h1>
                <p className="dw-lead">{rich(page.lead)}</p>
                {page.kind === 'post' && <p className="dw-by">By the <a href="/about/">Support team</a>. Published <time dateTime={page.updated}>{day(page.updated)}</time>, updated <time dateTime={page.updated}>{day(page.updated)}</time>.</p>}
              </div>
              {page.img && <Pic name={page.img} first className="dw-headpic" />}
            </div>
          </div>
        </header>
      )}
      {page.kind === 'legal'
        ? page.body.map(([h, t]) => <section key={h} className="dw-sec"><div className="dw-wrap"><h2>{h}</h2>{t.map((x) => <p key={x}>{x}</p>)}</div></section>)
        : <Body blocks={page.body} />}
      {page.faq && (
        <section className="dw-sec">
          <div className="dw-wrap">
            <h2>Questions about {page.crumb === 'Home' ? 'the service' : page.crumb.toLowerCase()}</h2>
            {page.faq.map(([q, a]) => <details key={q} className="dw-faq"><summary className="faq-q">{q}</summary><p>{rich(a)}</p></details>)}
          </div>
        </section>
      )}
      {links.length > 0 && (
        <section className="dw-sec dw-next">
          <div className="dw-wrap">
            <h2>Where to go from here</h2>
            <ul className="dw-nextlist">
              {links.map((l) => <li key={l.path}><a href={l.path}>{l.a[turn(page.path, l.path)]}</a></li>)}
            </ul>
          </div>
        </section>
      )}
      {page.close && (
        <div className="dw-close">
          <div className="dw-wrap">
            <p>{rich(page.close)}</p>
            <a className="dw-btn" href={waHref('Hello, I have a question before I order.')} target="_blank" rel="noopener noreferrer">Ask us now</a>
          </div>
        </div>
      )}
    </main>
  );
}
