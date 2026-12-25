'use client';
import { useEffect, useState } from 'react';

export default function Burger({ items }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
  }, [open]);
  return (
    <div className="dw-burger">
      <button type="button" className="dw-toggle" aria-controls="mobile-menu" aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}><i /><i /><i /></button>
      <nav id="mobile-menu" className={open ? 'dw-drawer is-open' : 'dw-drawer'} aria-label="Phone menu">
        {items.map(([h, t]) => <a key={h} href={h}>{t}</a>)}
      </nav>
    </div>
  );
}
