import { waHref } from '@/data/site';

// [label](/path/) internal link · [label](wa:message) chat link · **bold**
const MARK = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*/g;

export function rich(text) {
  const out = [];
  let at = 0;
  let n = 0;
  for (const m of String(text).matchAll(MARK)) {
    if (m.index > at) out.push(text.slice(at, m.index));
    if (m[3]) out.push(<strong key={n++}>{m[3]}</strong>);
    else if (m[2].startsWith('wa:')) out.push(<a key={n++} href={waHref(m[2].slice(3))} target="_blank" rel="noopener noreferrer">{m[1]}</a>);
    else out.push(<a key={n++} href={m[2]}>{m[1]}</a>);
    at = m.index + m[0].length;
  }
  if (at < text.length) out.push(text.slice(at));
  return out;
}

export const bare = (text) => String(text).replace(MARK, (_, a, _b, c) => a || c);
