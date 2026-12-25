'use client';
import { useState } from 'react';
import { terms, priceFor, waHref } from '@/data/site';

export default function Plans() {
  const [screens, setScreens] = useState(1);
  return (
    <div className="dw-plans">
      <div className="dw-switch" role="group" aria-label="Number of screens">
        {[1, 2, 3].map((n) => (
          <button key={n} type="button" className="dw-chip" aria-pressed={screens === n} onClick={() => setScreens(n)}>{n} {n === 1 ? 'screen' : 'screens'}</button>
        ))}
      </div>
      <div className="dw-plancards">
        {terms.map((t, i) => {
          const total = priceFor(t.price, screens);
          const prev = i ? priceFor(terms[i - 1].price, screens) : 0;
          const extra = i ? t.months - terms[i - 1].months : 0;
          const best = t.months === 12;
          return (
            <article key={t.months} className={best ? 'dw-plan dw-best' : 'dw-plan'}>
              <p className="dw-planterm">{t.months} months</p>
              <p className="dw-planprice">C${total}</p>
              <p className="dw-planmonth">C${(total / t.months).toFixed(2)} a month</p>
              <p className="dw-planstep">{i ? `C$${total - prev} more than ${terms[i - 1].months} months, for ${extra} extra months` : 'The shortest term we offer'}</p>
              <p className="dw-plannote">{t.note}</p>
              <ul>
                <li>{screens} {screens === 1 ? 'screen' : 'screens'} at the same time</li>
                <li>40,000+ live channels</li>
                <li>200,000+ films and series</li>
                <li>4K and FHD, with TV guide</li>
                <li>Smart TV, stick, box, phone, computer</li>
                <li>Free test before you pay</li>
                <li>5-day refund on unsolved faults</li>
                <li>Support 24/7</li>
              </ul>
              <a className={best ? 'dw-btn' : 'dw-ghost'} href={waHref(`Hello, I would like the ${t.months}-month plan for ${screens} screen(s) at C$${total}.`)} target="_blank" rel="noopener noreferrer">Get started</a>
            </article>
          );
        })}
      </div>
    </div>
  );
}
