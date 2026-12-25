import Burger from './Burger';
import { site, waHref } from '@/data/site';

const menu = [['/pricing/', 'Plans'], ['/channels/', 'Channels'], ['/setup/', 'Setup'], ['/support/', 'Support'], ['/blog/', 'Articles'], ['/faq/', 'Questions']];

export function Wave() {
  return (
    <svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true">
      <rect width="32" height="32" rx="7" fill="#232160" />
      <path d="M5 20c3-9 7-9 10 0s7 9 12-6" fill="none" stroke="#3be0b0" strokeWidth="3.6" strokeLinecap="round" />
    </svg>
  );
}

export function TopBar() {
  return (
    <header className="dw-top">
      <div className="dw-wrap dw-toprow">
        <a href="/" className="dw-logo"><Wave /><span>Digiwave <b>IPTV</b></span></a>
        <nav className="dw-nav" aria-label="Main">{menu.map(([h, t]) => <a key={h} href={h}>{t}</a>)}</nav>
        <a href="/free-trial/" className="dw-btn dw-small">Get a test</a>
        <Burger items={menu} />
      </div>
    </header>
  );
}

const cols = [
  ['Service', [['/pricing/', 'Plans'], ['/channels/', 'Channels'], ['/features/', 'Guide and replay'], ['/devices/', 'Devices'], ['/free-trial/', 'Test line'], ['/reseller/', 'Resellers']]],
  ['Fix it', [['/iptv-black-screen/', 'Black screen'], ['/iptv-invalid-username/', 'Login rejected'], ['/iptv-channels-not-loading/', 'Channels empty'], ['/4k-iptv-stutters/', 'Stutter'], ['/is-iptv-down/', 'Down or internet']]],
  ['About', [['/about/', 'About'], ['/contact/', 'Contact'], ['/terms/', 'Terms'], ['/privacy/', 'Privacy'], ['/refund/', 'Refunds'], ['/dmca/', 'DMCA'], ['/disclaimer/', 'Disclaimer']]],
];

export function Foot() {
  return (
    <footer className="dw-foot">
      <div className="dw-wrap dw-footgrid">
        <div className="dw-footbrand">
          <p className="dw-logo"><Wave /><span>Digiwave <b>IPTV</b></span></p>
          <p>Digiwave IPTV is an independent subscription for Canada with written fixes and support on WhatsApp.</p>
          <p><a className="dw-ghost" href={waHref('Hello, I have a question about your service.')} target="_blank" rel="noopener noreferrer">Ask before you order</a></p>
        </div>
        {cols.map(([h, links]) => (
          <div key={h} className="dw-footcol">
            <p className="dw-colhead">{h}</p>
            <ul>{links.map(([to, t]) => <li key={to}><a href={to}>{t}</a></li>)}</ul>
          </div>
        ))}
      </div>
      <p className="dw-wrap dw-small-print">Site: {site.domain}. Brand names used for compatibility belong to their owners.</p>
    </footer>
  );
}
