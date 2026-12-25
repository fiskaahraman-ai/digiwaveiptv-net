import Pic from './Pic';
import Plans from './Plans';
import SignalCheck from './SignalCheck';
import { rich } from '@/lib/rich';
import { posts } from '@/data/posts';
import { pictures } from '@/data/pictures';

const reel = ['arena-basketball-drive-crowd', 'hockey-arena-black-white', 'skates-spraying-ice-closeup', 'cinema-crowd-red-seats', 'basketball-timeout-huddle-court', 'basketball-jump-shot-defender', 'toronto-skyline-night-lights', 'couple-popcorn-sofa-laptop'];

function Strip() {
  return (
    <div className="dw-reel">
      <div className="dw-reeltrack">
        {reel.map((n) => <Pic key={n} name={n} />)}
        <div className="dw-reelcopy" aria-hidden="true">
          {reel.map((n) => <img key={n} src={`/pics/${n}.webp`} alt="" width={pictures[n].w} height={pictures[n].h} loading="lazy" />)}
        </div>
      </div>
    </div>
  );
}

function Item({ item }) {
  if (typeof item === 'string') return <p>{rich(item)}</p>;
  if (item.h3) return <h3>{item.h3}</h3>;
  if (item.list) return <ul className="dw-list">{item.list.map((t) => <li key={t}>{rich(t)}</li>)}</ul>;
  if (item.steps) return <ol className="dw-steps">{item.steps.map((t) => <li key={t}>{rich(t)}</li>)}</ol>;
  if (item.cards) return <div className="dw-cards">{item.cards.map(([h, t]) => <div key={h} className="dw-card"><p className="dw-cardhead">{h}</p><p>{rich(t)}</p></div>)}</div>;
  if (item.table) return (
    <div className="dw-tablewrap">
      <table>
        <thead><tr>{item.table.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
        <tbody>{item.table.rows.map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={i}>{rich(c)}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
  if (item.img) return <figure className="dw-fig"><Pic name={item.img} /><figcaption>{item.cap}</figcaption></figure>;
  if (item.plans) return <Plans />;
  if (item.check) return <SignalCheck />;
  if (item.strip) return <Strip />;
  if (item.postlist) return (
    <div className="dw-cards">
      {posts.map((p) => (
        <article key={p.path} className="dw-card">
          <Pic name={p.img} />
          <h3><a href={p.path}>{p.h1}</a></h3>
          <p>{p.lead}</p>
        </article>
      ))}
    </div>
  );
  return null;
}

export default function Body({ blocks }) {
  return blocks.map(([h2, items]) => (
    <section key={h2} className="dw-sec">
      <div className="dw-wrap">
        <h2>{h2}</h2>
        {items.map((it, i) => <Item key={i} item={it} />)}
      </div>
    </section>
  ));
}
