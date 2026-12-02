// Shared building blocks: icons, layout, reusable sections, site data.
const SITE = {
  name: 'BonTech Security',
  phone: '+33 1 70 32 32 30',
  phoneHref: 'tel:+33170323230',
  email: 'info@bontech.fr',
  address: '6 Bd de la République, 93130 Noisy-le-Sec, France',
  hours: 'Mon – Sun: 10am – 10pm',
  // Client area login. Leave empty to hide the "Client Login" buttons.
  // If you keep the WordPress client area on a subdomain, put its login URL here and rebuild.
  login: '',
};

// Line icons (24x24, stroke based)
const P = {
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
  shieldCheck: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
  camera: '<path d="m16 13 5.2 3.5a.5.5 0 0 0 .8-.4V7.9a.5.5 0 0 0-.8-.4L16 11"/><rect x="2" y="6" width="14" height="12" rx="2"/>',
  bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
  activity: '<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',
  zap: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
  cpu: '<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/>',
  eye: '<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/>',
  eyeOff: '<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19M1 1l22 22"/>',
  clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
  check: '<polyline points="20 6 9 17 4 12"/>',
  phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
  pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>',
  arrow: '<path d="M5 12h14M12 5l7 7-7 7"/>',
  users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
  userCheck: '<path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><polyline points="17 11 19 13 23 9"/>',
  store: '<path d="M3 9l1.5-5h15L21 9"/><path d="M4 9v11h16V9"/><path d="M3 9h18"/><path d="M9 20v-6h6v6"/>',
  building: '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01"/>',
  warehouse: '<path d="M22 8.35V20a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8.35a2 2 0 0 1 1.26-1.86l8-3.2a2 2 0 0 1 1.48 0l8 3.2A2 2 0 0 1 22 8.35z"/><path d="M6 18h12M6 14h12M6 22V10h12v12"/>',
  factory: '<path d="M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7 5V8l-7 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2z"/><path d="M17 18h1M12 18h1M7 18h1"/>',
  hardhat: '<path d="M2 18a1 1 0 0 0 1 1h18a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v2z"/><path d="M10 10V5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v5M4 15v-3a6 6 0 0 1 6-6M14 6a6 6 0 0 1 6 6v3"/>',
  home: '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>',
  smartphone: '<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M12 18h.01"/>',
  file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M16 13H8M16 17H8M10 9H8"/>',
  lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  wifi: '<path d="M5 12.55a11 11 0 0 1 14.08 0M1.42 9a16 16 0 0 1 21.16 0M8.53 16.11a6 6 0 0 1 6.95 0M12 20h.01"/>',
  hdd: '<path d="M22 12H2"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/><path d="M6 16h.01M10 16h.01"/>',
  chevron: '<polyline points="6 9 12 15 18 9"/>',
  menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
  alert: '<path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><path d="M12 9v4M12 17h.01"/>',
  search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>',
  volume: '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"/>',
  package: '<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><path d="M3.27 6.96 12 12.01l8.73-5.05M12 22.08V12"/>',
  scan: '<path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M7 12h10"/>',
  power: '<path d="M18.36 6.64a9 9 0 1 1-12.73 0M12 2v10"/>',
  tool: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94z"/>',
  login: '<path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4M10 17l5-5-5-5M15 12H3"/>',
  card: '<rect x="1" y="4" width="22" height="16" rx="2"/><path d="M1 10h22"/>',
  layers: '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>',
  mask: '<path d="M4 9c3-1 5-1 8-1s5 0 8 1v4c0 3-4 6-8 6s-8-3-8-6z"/><path d="M4 10H2M20 10h2M8 12h8M9 15h6"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/>',
  message: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  monitor: '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>',
  target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
  award: '<circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/>',
  globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
  calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  euro: '<path d="M4 10h12M4 14h9M19 6a7.7 7.7 0 0 0-5.2-2A7.9 7.9 0 0 0 6 12c0 4.4 3.5 8 7.8 8 2 0 3.8-.8 5.2-2"/>',
  route: '<circle cx="6" cy="19" r="3"/><path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"/><circle cx="18" cy="5" r="3"/>',
};
const icon = (n, cls = '') => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n] || P.shield}</svg>`;
const ico = (n, extra = '') => `<span class="ico ${extra}">${icon(n)}</span>`;

const SERVICES_NAV = [
  ['service-24-7-cctv-monitoring.html', '24/7 CCTV Monitoring', 'camera'],
  ['service-incident-detection-alerts.html', 'Immediate Incident Detection & Alerts', 'bell'],
  ['service-system-health-monitoring.html', 'System Health Monitoring', 'activity'],
  ['service-event-based-monitoring.html', 'Event-Based Monitoring', 'zap'],
  ['service-ai-video-analytics.html', 'AI-Based Video Analytics', 'cpu'],
];

const PACKAGES = [
  { name: 'Entry', price: 310, cams: 'Up to 4', img: 'pkg-entry-sm.png', for: 'For small shops and basic camera monitoring.', bullets: ['Up to 4 IP cameras', 'Office hours monitoring', 'Standard mobile app', 'Incident summary reports'] },
  { name: 'Mid', price: 560, cams: 'Up to 10', img: 'pkg-mid-sm.png', for: 'For growing businesses and offices.', bullets: ['Up to 10 IP cameras', 'Office hours monitoring', 'Incident reports included', 'Standard mobile app'] },
  { name: 'Standard', price: 740, cams: 'Up to 25', img: 'pkg-standard-sm.png', featured: true, for: 'Best option for 24-hour business security.', bullets: ['Up to 25 IP cameras', '24 hours monitoring', 'AI video analytics', '24h customer support'] },
  { name: 'Enterprise', price: 1360, cams: 'Up to 50', img: 'pkg-enterprise-sm.png', for: 'For factories, warehouses and large premises.', bullets: ['Up to 50 IP cameras', 'Customised mobile app', 'Advanced analytics included', '24h monitoring & support'] },
  { name: 'Premium', price: 1800, cams: 'Unlimited', img: 'pkg-premium-sm.png', for: 'Complete monitoring for multi-site businesses.', bullets: ['Unlimited IP cameras', 'Premium AI monitoring', 'Custom business support', 'All analytics included'] },
];
const euro = n => '€' + n.toLocaleString('en-US');

// Feature comparison (from bontech.fr/pricing-plan)
const COMPARE = [
  ['group', 'Monitoring'],
  ['Monthly price', '€310', '€560', '€740', '€1,360', '€1,800'],
  ['IP cameras monitored', 'Up to 4', 'Up to 10', 'Up to 25', 'Up to 50', 'Unlimited'],
  ['Mobile app', 'Standard', 'Standard', 'Standard', 'Customised', 'Customised'],
  ['Theft / intrusion detection', 'Office hours', 'Office hours', '24 hours', '24 hours', '24 hours'],
  ['Customer support service', 'Office hours', 'Office hours', '24 hours', '24 hours', '24 hours'],
  ['Employee in & out update', 'Free', 'Free', 'Free', 'Free', 'Free'],
  ['Incident summary reports', 'Free', 'Free', 'Free', 'Free', 'Free'],
  ['Data storage', 'Free', 'Free', 'Free', 'Free', 'Free'],
  ['group', 'Video analytics (per month)'],
  ['Sabotage detection', 'Free', 'Free', 'Free', 'Free', 'Free'],
  ['Face mask detection', 'Free', 'Free', 'Free', 'Free', 'Free'],
  ['Loud sound detection', 'Free', 'Free', 'Free', 'Free', 'Free'],
  ['Abandoned item detection', '€22', '€22', 'Free', 'Free', 'Free'],
  ['Search for objects', '€22', '€22', '€22', 'Free', 'Free'],
  ['Personnel monitoring', '€28', '€28', '€28', 'Free', 'Free'],
  ['POS terminal integration', '€40', '€40', '€28', 'Free', 'Free'],
  ['Crowd monitoring', '€40', '€40', '€40', 'Free', 'Free'],
  ['Shelf fullness check', '€40', '€40', '€40', 'Free', 'Free'],
];

// Renders one comparison cell value as a styled element
function cell(v) {
  if (v === 'Free') return `<span class="tick" title="Included">${icon('check')}</span><span class="sr-only">Included</span>`;
  if (/^€\d+$/.test(v)) return `<span class="addon">+${v}<small>/mo</small></span>`;
  if (v === '24 hours') return `<span class="tag tag-on">${icon('clock')}24 hours</span>`;
  if (v === 'Office hours') return `<span class="tag">Office hours</span>`;
  if (v === 'Unlimited') return `<span class="strong grad">∞ Unlimited</span>`;
  if (v === 'Customised') return `<span class="strong">${icon('smartphone')}Customised</span>`;
  if (/^Up to/.test(v)) return `<span class="num">${v.replace('Up to ', '<small>up to</small> ').replace(/ 0(\d)$/, ' $1')}</span>`;
  return `<span class="muted-val">${v}</span>`;
}
const GROUP_ICONS = { 'Monitoring': 'camera', 'Video analytics (per month)': 'cpu' };

function compareTable(filter) {
  const rows = (filter ? COMPARE.filter(r => r[0] !== 'group' && filter.includes(r[0])) : COMPARE).filter(r => r[0] !== 'Monthly price');
  const head = `<thead><tr><th class="col-label">Features</th>${PACKAGES.map((p, i) => `<th data-col="${i}" class="pkg-head${p.featured ? ' feat' : ''}">${p.featured ? '<span class="pop">Popular</span>' : ''}<span class="pkg-name">${p.name}</span><span class="pkg-price">${euro(p.price)}<small>/mo</small></span></th>`).join('')}</tr></thead>`;
  const body = rows.map(r => r[0] === 'group'
    ? `<tr class="group"><td colspan="6"><span>${icon(GROUP_ICONS[r[1]] || 'grid')}${r[1]}</span></td></tr>`
    : `<tr><th scope="row" class="col-label">${r[0]}</th>${r.slice(1).map((v, i) => `<td data-col="${i}"${PACKAGES[i].featured ? ' class="feat"' : ''}>${cell(v)}</td>`).join('')}</tr>`).join('');
  const foot = `<tfoot><tr><td class="col-label"></td>${PACKAGES.map((p, i) => `<td data-col="${i}"${p.featured ? ' class="feat"' : ''}><a class="btn btn-sm ${p.featured ? 'btn-primary' : 'btn-ghost'}" href="request-quote.html?package=${p.name}">Choose</a></td>`).join('')}</tr></tfoot>`;
  return `<div class="compare reveal"><div class="table-wrap"><table class="cmp">${head}<tbody>${body}</tbody>${foot}</table></div>
  <div class="legend"><span><span class="tick">${icon('check')}</span>Included</span><span><span class="addon">+€<small>/mo</small></span>Optional monthly add-on</span><span><span class="tag tag-on">${icon('clock')}24 hours</span>Round-the-clock coverage</span></div></div>`;
}

function plansGrid() {
  return `<div class="plans">${PACKAGES.map(p => `
    <div class="plan${p.featured ? ' featured' : ''} reveal spot">
      ${p.featured ? '<span class="badge">Most popular</span>' : ''}
      <div class="plan-img"><img src="assets/img/${p.img}" alt="BonTech ${p.name} package badge" loading="lazy" width="92" height="92"></div>
      <h3>${p.name}</h3>
      <div class="for">${p.for}</div>
      <div class="price">${euro(p.price)}<small> / month</small></div>
      <ul>${p.bullets.map(b => `<li>${icon('check')}${b}</li>`).join('')}</ul>
      <a class="btn ${p.featured ? 'btn-primary' : 'btn-ghost'} btn-block" href="request-quote.html?package=${p.name}">Request quote</a>
    </div>`).join('')}</div>`;
}

const sectionHead = (eyebrow, title, text = '', center = false) =>
  `<div class="section-head${center ? ' center' : ''} reveal"><span class="eyebrow">${eyebrow}</span><h2>${title}</h2>${text ? `<p>${text}</p>` : ''}</div>`;

const faqBlock = items => `<div class="faq">${items.map(([q, a], i) => `<details class="reveal"${i === 0 ? ' open' : ''}><summary>${q}</summary><p>${a}</p></details>`).join('')}</div>`;

const stepsBlock = steps => `<div class="steps">${steps.map(([label, title, text], i) => `
  <div class="step reveal"><div class="num">${String(i + 1).padStart(2, '0')}</div><small>${label}</small><h3>${title}</h3><p>${text}</p></div>`).join('')}</div>`;

const ctaBlock = (title, text, primary = ['Request a Quote', 'request-quote.html'], secondary = ['Call ' + SITE.phone, SITE.phoneHref]) => `
<section class="section-sm"><div class="container"><div class="cta reveal">
  <div><h2>${title}</h2><p>${text}</p></div>
  <div class="actions"><a class="btn btn-primary" href="${primary[1]}">${primary[0]} ${icon('arrow')}</a><a class="btn btn-ghost" href="${secondary[1]}">${secondary[0]}</a></div>
</div></div></section>`;

const pageHero = ({ banner, crumbs, eyebrow, title, lead, actions = true }) => `
<section class="page-hero">
  ${banner ? `<div class="bg" style="background-image:url('assets/img/${banner}')"></div>` : ''}
  <div class="container">
    <h1>${title}</h1>
    <p class="lead">${lead}</p>
    ${actions ? `<div class="actions"><a class="btn btn-primary" href="request-quote.html">Request a Quote ${icon('arrow')}</a><a class="btn btn-ghost" href="request-demo.html">Book a Demo</a></div>` : ''}
    ${eyebrow ? `<div class="hero-tag"><span class="pill"><span class="dot"></span>${eyebrow}</span></div>` : ''}
  </div>
</section>`;

// Simple stylised camera scenes for dashboard mocks
const SCENES = {
  aisle: `<svg class="scene" viewBox="0 0 160 100" preserveAspectRatio="none"><g stroke="#4f86ad" stroke-opacity=".5" fill="none"><path d="M0 100 60 40h40l60 60"/><path d="M60 40V10M100 40V10"/><path d="M20 80V30M140 80V30M35 65V28M125 65V28"/><path d="M20 45h15M20 60h15M125 45h15M125 60h15"/></g></svg>`,
  parking: `<svg class="scene" viewBox="0 0 160 100" preserveAspectRatio="none"><g stroke="#4f86ad" stroke-opacity=".5" fill="none"><path d="M0 60h160M0 100l40-40M50 100l30-40M100 100l20-40M150 100l10-40"/><rect x="15" y="66" width="26" height="14" rx="3"/><rect x="95" y="70" width="28" height="15" rx="3"/><path d="M0 35h160"/></g></svg>`,
  door: `<svg class="scene" viewBox="0 0 160 100" preserveAspectRatio="none"><g stroke="#4f86ad" stroke-opacity=".5" fill="none"><rect x="62" y="20" width="36" height="70"/><path d="M0 90h160M90 55h4"/><rect x="15" y="25" width="30" height="25"/><rect x="115" y="25" width="30" height="25"/></g></svg>`,
  warehouse: `<svg class="scene" viewBox="0 0 160 100" preserveAspectRatio="none"><g stroke="#4f86ad" stroke-opacity=".5" fill="none"><path d="M0 85h160"/><rect x="10" y="45" width="30" height="40"/><rect x="10" y="20" width="30" height="25"/><rect x="45" y="55" width="25" height="30"/><rect x="120" y="40" width="32" height="45"/><path d="M80 85V30h30v55"/></g></svg>`,
};
const person = `<svg class="scene" viewBox="0 0 160 100" preserveAspectRatio="none"><g fill="#cfe6f5" fill-opacity=".55"><circle cx="96" cy="44" r="4.5"/><path d="M90 52q6-4 12 0l2 22h-4l-1 14h-3l-1-12-1 12h-3l-1-14h-4z"/></g></svg>`;
const camTile = (label, scene, alerting = false) => `
  <div class="cam${alerting ? ' alerting' : ''}">${SCENES[scene]}${alerting ? person + '<div class="box"></div>' : ''}<div class="scan"></div><div class="label"><i></i>${label}</div></div>`;

function layout({ file, title, description, body, active = '' }) {
  const nav = [
    ['index.html', 'Home'], ['about.html', 'About Us'], ['services.html', 'Services', true], ['pricing.html', 'Pricing'], ['contact.html', 'Contact'],
  ];
  const isActive = href => href === active ? ' class="active"' : '';
  const menu = nav.map(([href, label, dd]) => dd
    ? `<li class="has-dropdown"><a href="${href}"${isActive(href)}>${label} ${icon('chevron')}</a><ul class="dropdown">${SERVICES_NAV.map(([h, l, i]) => `<li><a href="${h}">${ico(i)}${l}</a></li>`).join('')}</ul></li>`
    : `<li><a href="${href}"${isActive(href)}>${label}</a></li>`).join('');
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
${file === '404.html' ? `<base href="${process.env.BASE_PATH || '/'}">\n<meta name="robots" content="noindex">\n` : ''}<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${description}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:type" content="website">
<meta property="og:url" content="https://bontech.fr/${file === 'index.html' ? '' : file}">
<meta property="og:image" content="https://bontech.fr/assets/img/og-image.png">
<link rel="canonical" href="https://bontech.fr/${file === 'index.html' ? '' : file}">
<meta name="theme-color" content="#061321">
<link rel="icon" href="assets/img/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/css/style.css">
<link rel="stylesheet" href="assets/css/motion.css">
<link rel="stylesheet" href="assets/css/light.css">
</head>
<body>
<header class="site-header">
  <div class="topbar"><div class="container">
    <div><span>${icon('phone')}<a href="${SITE.phoneHref}">${SITE.phone}</a></span><span>${icon('mail')}<a href="mailto:${SITE.email}">${SITE.email}</a></span></div>
    <div><span>${icon('clock')}${SITE.hours}</span><span>${icon('pin')}Noisy-le-Sec, France</span></div>
  </div></div>
  <div class="container nav">
    <a class="brand" href="index.html" aria-label="BonTech Security home"><img src="assets/img/logo-light.png" alt="BonTech" width="119" height="38"></a>
    <nav aria-label="Main"><ul class="menu">${menu}<li class="menu-cta"><a class="btn btn-primary btn-block" href="request-quote.html">Get a Quote</a>${SITE.login ? `<a class="btn btn-ghost btn-block" href="${SITE.login}">${icon('login')}Client Login</a>` : ''}</li></ul></nav>
    <div class="nav-cta">
      ${SITE.login ? `<a class="btn btn-ghost btn-sm" href="${SITE.login}">${icon('login')}Client Login</a>` : `<a class="btn btn-ghost btn-sm" href="${SITE.phoneHref}">${icon('phone')}${SITE.phone}</a>`}
      <a class="btn btn-primary btn-sm" href="request-quote.html">Get a Quote</a>
      <button class="nav-toggle" aria-label="Open menu" aria-expanded="false">${icon('menu')}</button>
    </div>
  </div>
</header>
<main>
${body}
</main>
<footer class="site-footer">
  <div class="container">
    <div class="foot-grid">
      <div class="foot-brand">
        <img src="assets/img/logo-light.png" alt="BonTech" width="126" height="40">
        <p>Professional CCTV monitoring and AI video analytics for businesses across France. We do not just watch cameras. We respond with precision.</p>
        <a class="btn btn-primary btn-sm" href="request-demo.html">Book a free demo ${icon('arrow')}</a>
      </div>
      <div><h4>Services</h4><ul>${SERVICES_NAV.map(([h, l]) => `<li><a href="${h}">${l}</a></li>`).join('')}</ul></div>
      <div><h4>Company</h4><ul>
        <li><a href="about.html">About Us</a></li><li><a href="services.html">All Services</a></li><li><a href="pricing.html">Packages & Pricing</a></li>
        <li><a href="request-quote.html">Request a Quote</a></li><li><a href="request-demo.html">Request a Demo</a></li><li><a href="contact.html">Contact</a></li>
      </ul></div>
      <div><h4>Contact</h4><ul class="foot-contact">
        <li>${icon('phone')}<a href="${SITE.phoneHref}">${SITE.phone}</a></li>
        <li>${icon('mail')}<a href="mailto:${SITE.email}">${SITE.email}</a></li>
        <li>${icon('clock')}${SITE.hours}</li>
        <li>${icon('pin')}${SITE.address}</li>
      </ul></div>
    </div>
    <div class="foot-bottom">
      <span>© <span data-year>2026</span> BonTech Security. All rights reserved.</span>
      <span><a href="terms.html">Terms & Conditions</a><a href="privacy-policy.html">Privacy Policy</a><a href="data-policy.html">Data Policy</a></span>
    </div>
  </div>
</footer>
<script src="assets/js/main.js" defer></script>
</body>
</html>
`;
}

module.exports = { SITE, icon, ico, SERVICES_NAV, PACKAGES, euro, compareTable, plansGrid, sectionHead, faqBlock, stepsBlock, ctaBlock, pageHero, camTile, layout };
