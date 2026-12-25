export const site = {
  name: 'Digiwave IPTV',
  domain: 'digiwaveiptv.net',
  url: 'https://www.digiwaveiptv.net',
  alternate: ['Digiwave', 'DigiWave IPTV', 'Digi Wave IPTV', 'DigiwaveTV', 'Digiwave TV', 'digiwaveiptv', 'digiwave iptv 4k', 'digiwaveiptv.net'],
  wa: '212753936672',
  day: '2026-12-25',
};

export const waHref = (msg) => `https://wa.me/${site.wa}?text=${encodeURIComponent(msg)}`;

// One screen: the plan total. Two screens: twice that less 10%. Three screens: three times.
export const terms = [
  { months: 3, price: 45, note: 'A full quarter to judge the picture on your own line.' },
  { months: 6, price: 69, note: 'Covers a long stretch of the winter season.' },
  { months: 12, price: 99, note: 'One payment, then nothing to renew for a year.' },
];
export const priceFor = (base, screens) => (screens === 1 ? base : screens === 2 ? Math.round(base * 1.8) : base * 3);
