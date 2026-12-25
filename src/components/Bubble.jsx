'use client';
import { useState } from 'react';
import { waHref } from '@/data/site';

export default function Bubble() {
  const [tip, setTip] = useState(true);
  return (
    <div className="dw-bubble">
      {tip && (
        <div className="dw-tip">
          <span>Stuck or unsure? Write to us.</span>
          <button type="button" onClick={() => setTip(false)} aria-label="Close this hint">Close</button>
        </div>
      )}
      <a href={waHref('Hello Digiwave IPTV, I need help.')} target="_blank" rel="noopener noreferrer" aria-label="Message us on WhatsApp">
        <svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true"><path fill="currentColor" d="M5 5h22a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H14l-7 5v-5H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zm4 7v2h14v-2zm0 5v2h9v-2z" /></svg>
      </a>
    </div>
  );
}
