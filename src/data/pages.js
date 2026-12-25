import { core } from './core.js';
import { fixes } from './fixes.js';
import { guides } from './guides.js';
import { posts } from './posts.js';
import { depth } from './depth.js';

for (const page of [...fixes, ...guides]) if (depth[page.path]) page.body.push(...depth[page.path]);
for (const post of posts) if (depth[post.path]) post.body.splice(post.body.length - 1, 0, ...depth[post.path]);

const blogIndex = {
  path: '/blog/', kind: 'core', crumb: 'Articles', kw: 'iptv troubleshooting notes',
  a: ['our troubleshooting notes for IPTV', 'IPTV notes on troubleshooting at home'],
  title: 'IPTV troubleshooting notes: three problems, solved',
  meta: 'Digiwave IPTV: read IPTV troubleshooting notes on guide times, full stick storage and moving to a new TV. Pick the one that matches and follow it now.',
  runner: ['IPTV troubleshooting notes from the support desk', 'Digiwave IPTV publishes IPTV troubleshooting notes with dated facts and menu names. Read an article and try the fix at home.'],
  h1: 'IPTV troubleshooting notes from the support desk',
  lead: 'These IPTV troubleshooting notes cover faults that need more than a short page. Each one lists dated facts, menu names and the order to try.',
  img: 'pen-notebook-dark-table',
  body: [['Three articles to read', [{ postlist: true }]], ['More IPTV troubleshooting notes by symptom', [{ list: ['[Black screen](/iptv-black-screen/)', '[Login rejected](/iptv-invalid-username/)', '[Guide empty](/iptv-epg-not-loading/)', '[Down or internet](/is-iptv-down/)'] }]]],
  rel: ['/support/', '/setup/', '/faq/'],
  close: 'Use these IPTV troubleshooting notes first, then write to us with what you tried.',
};

const UPDATED = '2026-12-25';
export const allPages = [...core, blogIndex, ...fixes, ...guides, ...posts].map((p) => ({ updated: UPDATED, ...p }));

const legal = [
  ['terms', 'Terms', 'The rules of the service, the term you buy and what you can expect from us.', [['Your term', ['A plan runs for 3, 6 or 12 months from activation. No plan renews itself.']], ['Your use', ['Use your login on the number of screens you bought. Do not resell it without a reseller arrangement.']], ['Availability', ['We aim for 99.9% uptime. Channel lists change and broadcasters decide what airs.']], ['Your responsibility', ['Check that using a service is allowed where you live before you buy.']]]],
  ['privacy', 'Privacy', 'What we collect from your WhatsApp messages and why.', [['What we keep', ['Your number, your messages, the device and login type you tell us about, and your payment confirmation.']], ['Why', ['To set up your line, help you with faults and handle refunds.']], ['Sharing', ['We do not sell your data, and we share it only when the law requires it.']], ['Your choice', ['Ask us on WhatsApp to delete your chat details and we do it, except records we must keep.']]]],
  ['refund', 'Refunds', 'When money comes back and how to ask.', [['Window', ['You have 5 days from activation to report a technical problem.']], ['Condition', ['We try to fix it first. If it cannot be solved, we refund the payment.']], ['How to ask', ['Send the symptom, device and time on WhatsApp.']], ['Not covered', ['A slow home connection or a device that cannot run any player.']]]],
  ['dmca', 'Content complaints', 'How a rights holder can reach us about content.', [['Send a notice', ['Write on WhatsApp with the work, the location and your contact details.']], ['What we do', ['We review the notice, check the channel or title named and act on it.']], ['Accuracy', ['Include a statement that the details are true and that you may act for the owner.']]]],
  ['disclaimer', 'Disclaimer', 'Limits of the information on this site.', [['Independent service', ['We are an independent IPTV service. We sell no hardware and are not tied to device makers or broadcasters.']], ['Names', ['Brand names belong to their owners and are used to describe compatibility.']], ['Changes', ['Menu names change with updates. Check your own screen.']]]],
].map(([slug, name, lead, body]) => ({
  path: `/${slug}/`, kind: 'legal', crumb: name, noindex: true, updated: UPDATED, kw: '-',
  title: `${name} for Digiwave IPTV customers in Canada`,
  meta: `Digiwave IPTV: read the ${name.toLowerCase()} page for our Canadian subscription service, written in plain words, and ask us about anything that is unclear.`,
  h1: name === 'DMCA' ? 'DMCA' : name, lead, body: body.map(([h, t]) => [h, t]),
}));

export const everyPage = [...allPages, ...legal];
export const byPath = new Map(everyPage.map((p) => [p.path, p]));

// Extra "next page" links so that every page is reachable from at least three others.
const extra = {
  '/pricing/': ['/channels/', '/reseller/'], '/support/': ['/about/', '/contact/', '/reseller/', '/game-times-by-time-zone/'],
  '/faq/': ['/about/', '/contact/', '/blog/'], '/features/': ['/reseller/', '/about/'], '/channels/': ['/iptv-on-two-screens/'],
  '/blog/': ['/faq/', '/iptv-audio-out-of-sync/', '/features/'], '/about/': ['/faq/', '/contact/'], '/contact/': ['/faq/', '/support/'],
  '/reseller/': ['/about/', '/pricing/', '/contact/'], '/game-times-by-time-zone/': ['/iptv-epg-not-loading/'],
  '/iptv-audio-out-of-sync/': ['/iptv-black-screen/'], '/setup/sideload-iptv-on-fire-stick/': ['/setup/android-phone-iptv-app/'],
  '/setup/iptv-on-nvidia-shield/': ['/4k-iptv-stutters/', '/setup/formuler-box-iptv-setup/'],
  '/setup/samsung-tv-iptv-player/': ['/setup/apple-tv-iptv-app/'], '/setup/lg-tv-iptv-player/': ['/setup/mag-box-portal-setup/', '/blog/move-iptv-to-a-new-tv/'],
  '/setup/apple-tv-iptv-app/': ['/setup/iphone-iptv-app/', '/setup/lg-tv-iptv-player/'],
  '/setup/iphone-iptv-app/': ['/setup/apple-tv-iptv-app/'], '/setup/android-phone-iptv-app/': ['/setup/iphone-iptv-app/', '/setup/iptv-on-a-laptop/'],
  '/setup/mag-box-portal-setup/': ['/m3u-xtream-portal-login/'], '/setup/formuler-box-iptv-setup/': ['/setup/mag-box-portal-setup/', '/setup/iptv-on-nvidia-shield/'],
  '/blog/move-iptv-to-a-new-tv/': ['/iptv-on-two-screens/', '/faq/', '/setup/samsung-tv-iptv-player/'],
  '/blog/fire-tv-stick-storage-full/': ['/iptv-channels-not-loading/'], '/blog/iptv-tv-guide-wrong-time/': ['/game-times-by-time-zone/'],
  '/iptv-on-two-screens/': ['/pricing/'], '/': ['/faq/', '/contact/', '/pricing/'],
};
// keys: target page, values: pages that should list it
for (const [target, from] of Object.entries(extra)) for (const src of from) {
  const page = byPath.get(src);
  if (page && src !== target && !page.rel.includes(target)) page.rel.push(target);
}
