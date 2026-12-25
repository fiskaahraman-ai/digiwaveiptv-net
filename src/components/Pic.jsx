import { pictures } from '@/data/pictures';

export default function Pic({ name, first, className }) {
  const p = pictures[name];
  return (
    <img
      className={className}
      src={`/pics/${name}.webp`}
      alt={p.alt}
      width={p.w}
      height={p.h}
      {...(first ? { fetchPriority: 'high' } : { loading: 'lazy', decoding: 'async' })}
    />
  );
}
