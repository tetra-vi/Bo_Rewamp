// Builds the static BonTech Security website into the /website folder.
// Usage (from the website folder): node tools/build.js
const fs = require('fs');
const path = require('path');
const L = require('./lib');
const SERVICES = require('./services');
const { SITE, icon, ico, SERVICES_NAV, PACKAGES, euro, compareTable, plansGrid, sectionHead, faqBlock, stepsBlock, ctaBlock, pageHero, camTile, layout } = L;

const OUT = path.resolve(__dirname, '../dist');
const SRC = path.resolve(__dirname, '..');
const STATIC = path.join(__dirname, 'static');
const LEGAL_SRC = path.resolve(__dirname, '../../bontech-site/pages');
const pages = [];
const page = (file, title, description, body, active) => pages.push({ file, html: layout({ file, title, description, body, active }) });

// ---------- shared pieces ----------
const phoneMock = () => `
<div class="phone" data-tilt><div class="phone-screen">
  <div class="ph-head"><img src="assets/img/logo-light.png" alt="BonTech"><span class="muted" style="font-size:.7rem" data-clock></span></div>
  <div class="ph-status"><i></i>All devices active · 8 / 8 online</div>
  ${camTile('CAM 01 · ENTRANCE', 'door')}
  <div class="ph-list">
    <div class="ph-row"><div><b>Person detected</b><span>CAM 04 · Stockroom</span></div><em class="r">Verified</em></div>
    <div class="ph-row"><div><b>Camera reconnected</b><span>CAM 06 · Loading bay</span></div><em class="g">Resolved</em></div>
    <div class="ph-row"><div><b>Shop closed & locked</b><span>Closing check · 22:04</span></div><em class="g">OK</em></div>
    <div class="ph-row"><div><b>Loud sound</b><span>CAM 02 · Car park</span></div><em class="y">Reviewed</em></div>
  </div>
</div></div>`;
L.phoneMock = phoneMock;

const dashboard = () => `
<div class="panel dash" data-tilt>
  <div class="dash-top"><b>BONTECH CONTROL</b><span class="pill"><span class="dot ok"></span>System online</span><span class="clock" data-clock>10:24:31</span></div>
  <div class="cams">
    ${camTile('CAM 01 · ENTRANCE', 'door')}
    ${camTile('CAM 02 · CAR PARK', 'parking')}
    ${camTile('CAM 03 · AISLE 4', 'aisle')}
    ${camTile('CAM 04 · STOCKROOM', 'warehouse', true)}
  </div>
  <div class="dash-alert" data-alerts='[["Person / theft detected","CAM 04 · Stockroom · operator verifying"],["After-hours movement","CAM 02 · Car park · key holder notified"],["Camera covered","CAM 07 · Back door · sabotage alert sent"],["Abandoned item","CAM 03 · Aisle 4 · under review"]]'>
    ${ico('alert')}<div><b>Person / theft detected</b><small>CAM 04 · Stockroom · operator verifying</small></div><span class="tag">LIVE</span>
  </div>
  <div class="dash-kpis">
    <div class="kpi"><b>8</b><span>Connected cameras</span></div>
    <div class="kpi"><b class="ok">8</b><span>Online</span></div>
    <div class="kpi"><b>3</b><span>Smart alerts reviewed</span></div>
  </div>
</div>`;

const servicesCards = () => `<div class="grid g-3">
  ${SERVICES.map(s => `<a class="card reveal" href="${s.file}">${ico(s.icon)}<h3>${s.nav}</h3><p>${s.short}</p><span class="more">Learn more ${icon('arrow')}</span></a>`).join('')}
  <a class="card reveal" href="request-quote.html" style="background:linear-gradient(160deg,rgba(56,174,232,.18),rgba(12,32,50,.6));border-color:rgba(56,174,232,.4)">${ico('target')}<h3>Not sure what you need?</h3><p>Tell us about your premises and cameras. We'll recommend the right package for your business.</p><span class="more">Get a recommendation ${icon('arrow')}</span></a>
</div>`;

const AUDIENCE = [['store', 'Shops'], ['building', 'Offices'], ['warehouse', 'Warehouses'], ['factory', 'Factories'], ['home', 'Apartments'], ['hardhat', 'Construction sites'], ['globe', 'Multi-site businesses']];

// ---------- HOME ----------
page('index.html', 'BonTech Security | AI-Powered CCTV Monitoring for Businesses in France',
  'BonTech Security provides 24/7 CCTV monitoring, instant incident alerts and AI video analytics for businesses across France. Packages from €310/month.', `
<section class="hero"><div class="container split">
  <div class="reveal">
    <h1><span class="h-line">Your cameras see it.</span> <span class="h-line hl-grad">BonTech acts on it.</span></h1>
    <p class="lead">BonTech Security connects your existing cameras to our monitoring platform. AI analytics and trained operators watch your business in real time and act the moment something goes wrong.</p>
    <div class="actions">
      <a class="btn btn-primary" href="request-quote.html">Request a Quote ${icon('arrow')}</a>
      <a class="btn btn-link" href="pricing.html">View packages ${icon('arrow')}</a>
    </div>
    <div class="stats">
      <div class="stat"><b>24/7</b><span>Live monitoring</span></div>
      <div class="stat"><b>5</b><span>Monitoring packages</span></div>
      <div class="stat"><b>€310</b><span>Starting per month</span></div>
    </div>
    <span class="pill hero-tag"><span class="dot"></span>AI-powered CCTV monitoring · France</span>
  </div>
  <div class="reveal" style="position:relative">
    ${dashboard()}
    <div class="float-card float-a">${ico('userCheck')}<div><b>Alert verified</b><small>Operator confirmed · 02:14</small></div></div>
    <div class="float-card float-b">${ico('activity')}<div><b>System health</b><small>All devices active</small></div></div>
  </div>
</div></section>

<div class="trust"><div class="container">
  <span>${icon('camera')}Works with your existing cameras</span>
  <span>${icon('userCheck')}Human-verified alerts</span>
  <span>${icon('smartphone')}Mobile app access</span>
  <span>${icon('lock')}GDPR-aligned data handling</span>
  <span>${icon('pin')}Based in Noisy-le-Sec, France</span>
</div></div>

<section class="section"><div class="container">
  ${sectionHead('Our services', 'Complete protection, <span class="hl">one trusted partner</span>', 'From round-the-clock monitoring to intelligent video analytics, BonTech covers every part of your CCTV security.')}
  ${servicesCards()}
</div></section>

<section class="section section-alt"><div class="container">
  ${sectionHead('How BonTech works', 'From discovery to <span class="hl">24/7 protection</span>', 'A simple four-step journey to choose, activate and monitor the right CCTV security solution.', true)}
  ${stepsBlock([
    ['Discover', 'Explore BonTech', 'Browse our CCTV monitoring services and packages.'],
    ['Request', 'Ask for a quote', 'Tell us what your property needs: sites, cameras, hours.'],
    ['Choose', 'Pick your package', 'Select the most suitable package, from Entry to Premium.'],
    ['Protect', 'Secure your business', 'Monitor alerts and devices from anywhere in the BonTech app.'],
  ])}
</div></section>

<section class="section"><div class="container split">
  <div class="reveal">
    <span class="eyebrow">Mobile access</span>
    <h2>Protection <span class="hl">in your pocket</span></h2>
    <p class="lead">View live cameras, receive verified alerts and check system health from anywhere with the BonTech mobile app.</p>
    <ul class="check-list" style="margin:28px 0 34px">
      <li>Live view of every camera on every site</li>
      <li>Instant alerts with snapshot, verified by an operator</li>
      <li>System health: see which cameras are online</li>
      <li>Incident history and summary reports</li>
    </ul>
    <a class="btn btn-ghost" href="request-demo.html">See it in a demo ${icon('arrow')}</a>
  </div>
  <div class="reveal">${phoneMock()}</div>
</div></section>

<section class="section section-alt" id="packages"><div class="container">
  ${sectionHead('Monitoring packages', 'Clear monthly pricing for <span class="hl">every business</span>', 'Intelligent CCTV monitoring, AI-driven analytics and live surveillance support for businesses across France.', true)}
  ${plansGrid()}
  <p class="muted reveal" style="text-align:center;margin-top:28px">Need more analytics? <a href="pricing.html">Compare every feature and add-on →</a></p>
</div></section>

<section class="section"><div class="container split">
  <div class="reveal"><div class="media-frame"><img src="assets/img/whoweare.webp" alt="BonTech operator monitoring CCTV cameras on multiple screens" loading="lazy" width="1345" height="1170"></div></div>
  <div class="reveal">
    <span class="eyebrow">Who we are</span>
    <h2>Trusted security solutions <span class="hl">for every space</span></h2>
    <p class="lead">We provide modern surveillance and monitoring services to keep your property safe at all times. Whether it's a shop, office, warehouse, apartment or factory, our team helps you choose the right system and ensures smooth setup and support.</p>
    <div class="chip-row" style="margin:26px 0">${AUDIENCE.map(([i, t]) => `<span class="chip">${icon(i)}${t}</span>`).join('')}</div>
    <div class="quote-block">We do not just watch cameras. <span>We respond with precision.</span></div>
    <a class="btn btn-ghost" style="margin-top:28px" href="about.html">More about BonTech ${icon('arrow')}</a>
  </div>
</div></section>

<section class="section section-alt"><div class="container">
  ${sectionHead('FAQ', 'Questions businesses <span class="hl">ask us</span>', '', true)}
  ${faqBlock([
    ['Do you provide theft detection?', 'Yes. BonTech provides theft and intrusion detection on every package, along with motion, sabotage and loud sound detection. Entry and Mid cover office hours; Standard and above cover 24 hours.'],
    ['Can you monitor the cameras I already have?', 'Usually yes. We work with most professional IP cameras and DVR/NVR systems. Tell us your brand in the quote form and we will confirm compatibility.'],
    ['How will I receive alerts?', 'By phone, SMS, WhatsApp, email, the BonTech mobile app or the monitoring dashboard, whichever you choose during onboarding.'],
    ['Which package is right for me?', 'It mainly depends on the number of cameras and the hours you need covered. Choose "Not sure, need recommendation" in the quote form and we will advise you.'],
    ['What happens to my CCTV footage?', 'Footage is processed only for agreed, lawful security purposes, access is restricted to authorised staff, and we never sell customer data or footage. See our Data Policy.'],
  ])}
</div></section>

${ctaBlock('Ready to protect your business?', 'Get a tailored quote for your sites and cameras. Our team answers all enquiries within 24 hours on business days.')}
`, 'index.html');

// ---------- ABOUT ----------
page('about.html', 'About BonTech Security | CCTV Monitoring & AI Surveillance in France',
  'BonTech Security provides professional CCTV monitoring and AI video analytics for businesses across France. Vigilance, intelligence and trust, from our base in Noisy-le-Sec.', `
${pageHero({ banner: 'banner-about.webp', crumbs: 'About Us', eyebrow: 'About BonTech', title: 'Vigilance. Intelligence. <span class="hl">Trust.</span>', lead: 'BonTech Security is a professional CCTV surveillance and monitoring provider. We protect businesses across France with real-time monitoring, AI-powered video analytics and fast, precise response.' })}

<section class="section"><div class="container split">
  <div class="reveal">
    <span class="eyebrow">Who we are</span>
    <h2>Security that acts, <span class="hl">not just records</span></h2>
    <p class="lead">Most CCTV systems are only looked at after something has gone wrong. BonTech was created to change that.</p>
    <p class="muted">We connect our clients' cameras to the BonTech monitoring platform, where AI analytics and trained operators watch for theft, intrusion, sabotage and system faults as they happen.</p>
    <p class="muted">From small shops with four cameras to multi-site businesses with hundreds, we give every client the same thing: the confidence that someone is watching, and that they will act.</p>
    <div class="quote-block" style="margin-top:26px">We do not just watch cameras. <span>We respond with precision.</span></div>
  </div>
  <div class="reveal"><div class="media-frame"><img src="assets/img/whoweare.webp" alt="BonTech operator at a CCTV monitoring desk" loading="lazy" width="1345" height="1170"></div></div>
</div></section>

<section class="section section-alt"><div class="container">
  ${sectionHead('What we do', 'Complete monitoring, <span class="hl">one trusted partner</span>', 'We also provide security consultation, CCTV setup, maintenance and remote technical support.')}
  ${servicesCards()}
</div></section>

<section class="section"><div class="container">
  ${sectionHead('Our direction', 'Mission, vision <span class="hl">& approach</span>', '', true)}
  <div class="grid g-2">
    ${[['target', 'Our Mission', 'To protect people, property and operations by turning ordinary CCTV systems into active, intelligent security, and responding to every real incident with speed and precision.'],
       ['eye', 'Our Vision', 'To create safer environments through intelligent, responsive and technology-driven surveillance solutions, and to become a trusted name in remote monitoring for businesses in France and beyond.'],
       ['userCheck', 'Our Philosophy', 'Technology finds the event; people make the decision. AI helps us watch every camera at once, but every important alert is confirmed by a trained BonTech operator before anyone acts.'],
       ['route', 'Our Strategy', 'Work with the cameras our clients already own, offer clear monthly packages from small shops to multi-site enterprises, and add intelligent analytics as each business grows.']]
      .map(([i, t, p]) => `<div class="card reveal">${ico(i)}<h3>${t}</h3><p>${p}</p></div>`).join('')}
  </div>
</div></section>

<section class="section section-alt"><div class="container">
  ${sectionHead('Our core values', 'What we <span class="hl">stand for</span>', '', true)}
  <div class="grid g-3">
    ${[['shieldCheck', 'Trust', 'Clients give us access to their premises, their cameras and their people. We earn that trust every day.'],
       ['eye', 'Vigilance', 'We stay alert so our clients don\'t have to, day and night.'],
       ['activity', 'Reliability', 'Monitoring is only valuable if it works all the time. We check our clients\' systems as carefully as our own.'],
       ['lock', 'Confidentiality', 'Footage and client data are seen only by authorised staff, used only for lawful security purposes, and never sold.'],
       ['award', 'Professionalism', 'Clear procedures, trained operators and documented incidents, every time.']]
      .map(([i, t, p]) => `<div class="card reveal">${ico(i)}<h3>${t}</h3><p>${p}</p></div>`).join('')}
    <a class="card reveal" href="contact.html" style="background:linear-gradient(160deg,rgba(56,174,232,.18),rgba(12,32,50,.6));border-color:rgba(56,174,232,.4)">${ico('message')}<h3>Talk to our team</h3><p>Questions about BonTech? We answer all enquiries within 24 hours on business days.</p><span class="more">Contact us ${icon('arrow')}</span></a>
  </div>
</div></section>

<section class="section"><div class="container">
  ${sectionHead('How we work', 'From first contact to <span class="hl">full protection</span>', '', true)}
  ${stepsBlock([
    ['Discover', 'Explore', 'Explore our services and packages on bontech.fr.'],
    ['Request', 'Tell us', 'Tell us about your sites and cameras through our quote form.'],
    ['Choose', 'Recommend', 'We recommend the right package, from Entry to Premium.'],
    ['Protect', 'Monitor', 'We connect your cameras, set your alert rules and start monitoring.'],
  ])}
</div></section>

<section class="section section-alt"><div class="container split">
  <div class="reveal">
    <span class="eyebrow">Why BonTech</span>
    <h2>Why businesses <span class="hl">choose BonTech</span></h2>
    <p class="lead">Trusted security for every space: shops, offices, warehouses, factories, apartments, construction sites and multi-site businesses.</p>
    <div class="chip-row" style="margin-top:24px">${AUDIENCE.map(([i, t]) => `<span class="chip">${icon(i)}${t}</span>`).join('')}</div>
  </div>
  <ul class="check-list reveal">
    <li><div><b style="color:#fff">Human-verified alerts</b><br><span class="muted">Fewer false alarms, faster real response.</span></div></li>
    <li><div><b style="color:#fff">Works with your existing cameras</b><br><span class="muted">No need to replace equipment you already own.</span></div></li>
    <li><div><b style="color:#fff">Clear monthly pricing</b><br><span class="muted">Five packages from €310 to €1,800 per month.</span></div></li>
    <li><div><b style="color:#fff">AI included</b><br><span class="muted">Sabotage, loud sound and face mask detection free on every plan.</span></div></li>
    <li><div><b style="color:#fff">Protection in your pocket</b><br><span class="muted">Live view, alerts and system health in the BonTech app.</span></div></li>
    <li><div><b style="color:#fff">Privacy built in</b><br><span class="muted">GDPR-aligned <a href="privacy-policy.html">Privacy</a> and <a href="data-policy.html">Data</a> policies.</span></div></li>
  </ul>
</div></section>

${ctaBlock('Let\'s protect your business together.', 'Talk to BonTech about your sites and cameras. We\'ll recommend the right package.')}
`, 'about.html');

// ---------- SERVICES OVERVIEW ----------
page('services.html', 'CCTV Monitoring Services | BonTech Security',
  'BonTech Security services: 24/7 CCTV monitoring, instant incident detection and alerts, system health monitoring, event-based monitoring and AI video analytics.', `
${pageHero({ banner: 'banner-services.webp', crumbs: 'Services', eyebrow: 'Our services', title: 'CCTV monitoring services <span class="hl">built to respond</span>', lead: 'Five services that work together to protect your business: live monitoring, verified alerts, system health checks, event-based monitoring and AI video analytics.' })}

<section class="section"><div class="container">
  ${sectionHead('What we offer', 'Choose a service, or <span class="hl">combine them all</span>', 'Every BonTech package combines these services. The package you choose decides how many cameras we monitor, the hours covered and the analytics included.')}
  ${servicesCards()}
</div></section>

<section class="section section-alt"><div class="container split">
  <div class="reveal">
    <span class="eyebrow">Included on every package</span>
    <h2>The essentials, <span class="hl">at no extra cost</span></h2>
    <p class="lead">Whatever package you choose, from Entry to Premium, these come as standard.</p>
    <a class="btn btn-primary" style="margin-top:20px" href="pricing.html">Compare packages ${icon('arrow')}</a>
  </div>
  <ul class="check-list reveal">
    <li>Theft and intrusion detection</li><li>Incident summary reports</li><li>Employee in & out updates</li><li>Data storage</li>
    <li>Sabotage detection</li><li>Face mask detection</li><li>Loud sound detection</li><li>BonTech mobile app</li>
  </ul>
</div></section>

<section class="section"><div class="container">
  ${sectionHead('Getting started', 'Up and running in <span class="hl">four steps</span>', '', true)}
  ${stepsBlock([
    ['Assess', 'Site assessment', 'Tell us about your sites, cameras and DVR/NVR.'],
    ['Connect', 'Setup', 'We connect your cameras and configure alert rules.'],
    ['Plan', 'Escalation plan', 'We record your contacts and special instructions.'],
    ['Protect', 'Live protection', 'Monitoring starts, with full visibility in the app.'],
  ])}
</div></section>

${ctaBlock('Not sure which service you need?', 'Tell us about your premises and we\'ll recommend the right combination and package.')}
`, 'services.html');

// ---------- SERVICE PAGES ----------
for (const s of SERVICES) {
  const others = SERVICES.filter(o => o !== s);
  page(s.file, s.seoTitle, s.desc, `
${pageHero({ banner: s.banner, crumbs: `<a href="services.html">Services</a> / ${s.nav}`, eyebrow: s.eyebrow, title: s.h1, lead: s.lead })}

<section class="section"><div class="container split">
  <div class="reveal">
    <span class="eyebrow">What it is</span>
    <h2>${s.introH2}</h2>
    ${s.intro.map(p => `<p class="lead">${p}</p>`).join('')}
  </div>
  <div class="panel reveal" style="padding:30px">
    <div style="display:flex;align-items:center;gap:14px;margin-bottom:22px">${ico(s.icon)}<div><b style="color:#fff;display:block">${s.nav}</b><span class="muted" style="font-size:.88rem">At a glance</span></div></div>
    <div class="flow">${s.glance.map(([k, v]) => `<div class="flow-item" style="grid-template-columns:1fr;padding:14px 18px"><div><p style="font-size:.8rem;text-transform:uppercase;letter-spacing:.12em">${k}</p><b>${v}</b></div></div>`).join('')}</div>
  </div>
</div></section>

<section class="section section-alt"><div class="container">
  ${sectionHead('Key features', s.featuresTitle)}
  ${s.featuresCustom ? s.featuresCustom() : `<div class="grid ${s.featuresGrid || 'g-3'}">${s.features.map(([i, t, p]) => `<div class="card reveal">${ico(i)}<h3>${t}</h3><p>${p}</p></div>`).join('')}</div>`}
</div></section>

<section class="section"><div class="container">
  ${sectionHead('How it works', 'Simple, fast, <span class="hl">fully managed</span>', '', true)}
  ${stepsBlock(s.steps)}
</div></section>

${s.extra(L)}

<section class="section"><div class="container">
  ${sectionHead('By package', s.pkgTitle, s.pkgText)}
  ${compareTable(s.pkgRows)}
  <div class="reveal" style="margin-top:26px;display:flex;gap:12px;flex-wrap:wrap"><a class="btn btn-primary" href="pricing.html">Compare all packages ${icon('arrow')}</a><a class="btn btn-ghost" href="request-quote.html">Get a recommendation</a></div>
</div></section>

<section class="section section-alt"><div class="container">
  ${sectionHead('FAQ', 'Frequently asked <span class="hl">questions</span>', '', true)}
  ${faqBlock(s.faq)}
</div></section>

<section class="section-sm"><div class="container">
  <div class="section-head reveal"><span class="eyebrow">Related services</span><h2>Works even better <span class="hl">together</span></h2></div>
  <div class="grid g-4">${others.map(o => `<a class="card reveal" href="${o.file}">${ico(o.icon)}<h3>${o.nav}</h3><span class="more">Learn more ${icon('arrow')}</span></a>`).join('')}</div>
</div></section>

${ctaBlock(s.cta[0], s.cta[1], s.ctaPrimary)}
`, 'services.html');
}

// ---------- PRICING ----------
page('pricing.html', 'Packages & Pricing | BonTech Security CCTV Monitoring',
  'Compare BonTech CCTV monitoring packages: Entry €310, Mid €560, Standard €740, Enterprise €1,360 and Premium €1,800 per month. Monitoring hours, cameras and AI analytics.', `
${pageHero({ banner: 'banner-services.webp', crumbs: 'Pricing', eyebrow: 'Packages & pricing', title: 'Simple monthly packages, <span class="hl">serious protection</span>', lead: 'Five packages from small shops to multi-site enterprises. Choose by number of cameras and monitoring hours, then add the analytics you need.', actions: false })}

<section class="section"><div class="container">
  ${sectionHead('Our packages', 'Pick the package that <span class="hl">fits your premises</span>', 'All prices are per month. Every package includes incident reports, data storage, sabotage, face mask and loud sound detection.', true)}
  ${plansGrid()}
</div></section>

<section class="section section-alt"><div class="container">
  ${sectionHead('Package comparison', 'Compare <span class="hl">every feature</span>', 'Monitoring limits, support levels and AI video analytics. Add-on prices are per month.')}
  ${compareTable()}
</div></section>

<section class="section"><div class="container">
  ${sectionHead('Pricing FAQ', 'Questions about <span class="hl">packages</span>', '', true)}
  ${faqBlock([
    ['Which package should I choose?', 'Start with the number of cameras you have and the hours you need covered. Entry and Mid cover office hours; Standard and above cover 24 hours. If you\'re unsure, select "Not sure, need recommendation" in the quote form.'],
    ['Can I add analytics to a lower package?', 'Yes. Analytics such as abandoned item detection, search for objects or crowd monitoring can be added to Entry, Mid and Standard as monthly add-ons. Enterprise and Premium include them all.'],
    ['Can I change package later?', 'Yes. As your business grows or you add cameras, we can move you to a higher package.'],
    ['Are setup or installation costs included?', 'Setup, installation and maintenance depend on your site and are confirmed in your quotation. See our Terms & Conditions for details.'],
  ])}
</div></section>

${ctaBlock('Get your tailored quote.', 'Tell us about your sites and cameras, and we\'ll confirm the right package and price.')}
`, 'pricing.html');

// ---------- forms ----------
const field = (label, name, type = 'text', req = false, extra = '') => `<div class="field${extra.includes('full') ? ' full' : ''}"><label for="${name}">${label}${req ? ' <span class="req">*</span>' : ''}</label>${type === 'textarea' ? `<textarea id="${name}" name="${label}" maxlength="${/180/.test(extra) ? 180 : 2000}"${req ? ' required' : ''}></textarea>` : `<input id="${name}" name="${label}" type="${type}"${req ? ' required' : ''}${type === 'email' ? ' autocomplete="email"' : type === 'tel' ? ' autocomplete="tel"' : ''}>`}</div>`;
const select = (label, name, opts, req = false) => `<div class="field"><label for="${name}">${label}${req ? ' <span class="req">*</span>' : ''}</label><select id="${name}" name="${label}"${req ? ' required' : ''}><option value="">Select…</option>${opts.map(o => `<option>${o}</option>`).join('')}</select></div>`;
const options = (legend, name, opts, type = 'checkbox') => `<fieldset class="field full"><legend>${legend}</legend><div class="opt-grid">${opts.map(o => `<label class="opt"><input type="${type}" name="${type === 'checkbox' ? name + '[]' : name}" value="${o}"><span>${o}</span></label>`).join('')}</div></fieldset>`;
const nameFields = () => `${select('Title', 'prefix', ['Mr.', 'Mrs.', 'Ms.', 'Mx.', 'Miss', 'Dr.', 'Prof.'])}${field('First name', 'first', 'text', true)}${field('Last name', 'last', 'text', true)}${field('Company name', 'company')}${field('Email address', 'email', 'email', true)}${field('Phone number', 'phone', 'tel', true)}`;
const consent = () => `<label class="consent full"><input type="checkbox" required> <span>I agree to the <a href="terms.html">Terms</a> and <a href="privacy-policy.html">Privacy Policy</a>, and consent to BonTech contacting me about this request.</span></label>`;
const ANALYTICS = ['Face Mask Detection', 'Loud Sound Detection', 'Abandoned Item Detection', 'Search for Objects', 'Personnel Monitoring', 'POS Terminal Integration', 'Crowd Monitoring', 'Shelf Fullness Check'];
const sideInfo = (title, items) => `<div class="reveal"><span class="eyebrow">${title}</span>
  <div class="contact-list" style="margin-top:10px">
    ${items.map(([i, t, p]) => `<div class="contact-item">${ico(i)}<div><b>${t}</b><small>${p}</small></div></div>`).join('')}
    <div class="contact-item">${ico('phone')}<div><small>Prefer to talk?</small><a href="${SITE.phoneHref}">${SITE.phone}</a></div></div>
    <div class="contact-item">${ico('mail')}<div><small>Email us</small><a href="mailto:${SITE.email}">${SITE.email}</a></div></div>
  </div></div>`;
const formNote = `<p class="form-note">We reply to all enquiries within 24 hours on business days. You can also email <a href="mailto:${SITE.email}">${SITE.email}</a>.</p><div class="form-status" role="status" aria-live="polite"></div>`;

page('request-quote.html', 'Request a Quote | BonTech Security',
  'Request a quote for BonTech CCTV monitoring. Tell us about your sites and cameras and we\'ll recommend the right package.', `
${pageHero({ banner: 'banner-contact.webp', crumbs: 'Request a Quote', eyebrow: 'Free quote', title: 'Request your <span class="hl">tailored quote</span>', lead: 'Tell us about your sites and cameras. We\'ll recommend the right package and confirm your price.', actions: false })}
<section class="section"><div class="container" style="display:grid;grid-template-columns:1.6fr 1fr;gap:40px;align-items:start" id="quote-grid">
  <form class="panel form-card reveal" data-mailto="${SITE.email}" data-subject="Quote request: BonTech website">
    <input type="hidden" name="_form" value="Quote request"><div class="hp" aria-hidden="true"><label>Leave this empty<input name="_website" tabindex="-1" autocomplete="off"></label></div>
    <h2 style="font-size:1.6rem">Your details</h2>
    <div class="form-grid">
      ${nameFields()}
      ${select('Business type', 'btype', ['Retail / shop', 'Office', 'Warehouse / logistics', 'Factory / industrial', 'Residential / apartments', 'Construction site', 'Restaurant / hospitality', 'Other'])}
      ${field('City', 'city')}
      ${field('Street address', 'street', 'text', false, 'full')}
      ${field('ZIP / Postal code', 'zip')}
      ${field('Number of sites', 'sites', 'number')}
      ${field('Number of cameras', 'cams', 'number')}
      ${select('DVR / NVR brand (if known)', 'dvr', ['Hikvision', 'Dahua', 'Uniview', 'Axis', 'Hanwha / Samsung', 'Other', 'Not sure'])}
      ${options('Interested package', 'Package', ['Entry', 'Mid', 'Standard', 'Enterprise', 'Premium', 'Not sure, need recommendation'], 'radio')}
      ${options('Interested analytics', 'Analytics', ANALYTICS)}
      ${field('Additional notes (max 180 characters)', 'notes', 'textarea', false, 'full 180')}
      ${consent()}
    </div>
    <button class="btn btn-primary" type="submit" style="margin-top:24px">Request Quote ${icon('arrow')}</button>
    ${formNote}
  </form>
  ${sideInfo('What happens next', [['file', '1. We review your request', 'Our team checks your sites, cameras and needs.'], ['phone', '2. We contact you', 'Within 24 hours on business days.'], ['shieldCheck', '3. You get a clear quote', 'Package, analytics and any setup costs.']])}
</div></section>
`, '');

page('request-demo.html', 'Book a Demo | BonTech Security',
  'Book a live demo of BonTech CCTV monitoring and AI video analytics.', `
${pageHero({ banner: 'banner-ai.webp', crumbs: 'Request a Demo', eyebrow: 'Live demo', title: 'See BonTech <span class="hl">in action</span>', lead: 'Book a live demo of our monitoring platform, AI analytics and mobile app on real-world scenarios.', actions: false })}
<section class="section"><div class="container" style="display:grid;grid-template-columns:1.6fr 1fr;gap:40px;align-items:start" id="demo-grid">
  <form class="panel form-card reveal" data-mailto="${SITE.email}" data-subject="Demo request: BonTech website">
    <input type="hidden" name="_form" value="Demo request"><div class="hp" aria-hidden="true"><label>Leave this empty<input name="_website" tabindex="-1" autocomplete="off"></label></div>
    <h2 style="font-size:1.6rem">Book your demo</h2>
    <div class="form-grid">
      ${nameFields()}
      ${field('Preferred demo date', 'date', 'date')}
      ${field('Preferred demo time', 'time', 'time')}
      ${options('Interested package', 'Package', ['Entry', 'Mid', 'Standard', 'Enterprise', 'Premium', 'Not sure, need recommendation'], 'radio')}
      ${options('Analytics you\'d like to see', 'Analytics', ANALYTICS)}
      ${field('Additional notes (max 180 characters)', 'notes', 'textarea', false, 'full 180')}
      ${consent()}
    </div>
    <button class="btn btn-primary" type="submit" style="margin-top:24px">Request Demo ${icon('arrow')}</button>
    ${formNote}
  </form>
  ${sideInfo('In your demo', [['monitor', 'Live monitoring platform', 'How operators verify and escalate alerts.'], ['cpu', 'AI video analytics', 'Detection examples on real scenarios.'], ['smartphone', 'BonTech mobile app', 'Live view, alerts and system health.']])}
</div></section>
`, '');

page('contact.html', 'Contact BonTech Security | Noisy-le-Sec, France',
  'Contact BonTech Security: +33 1 70 32 32 30, info@bontech.fr, 6 Bd de la République, 93130 Noisy-le-Sec. Open Mon–Sun 10am–10pm.', `
${pageHero({ banner: 'banner-contact.webp', crumbs: 'Contact', eyebrow: 'Contact us', title: 'Let\'s talk about <span class="hl">your security</span>', lead: 'Give us a call or send a message. We endeavour to answer all enquiries within 24 hours on business days.', actions: false })}
<section class="section"><div class="container split" style="align-items:start">
  <div class="reveal">
    <span class="eyebrow">Get in touch</span>
    <h2>We're here to <span class="hl">help</span></h2>
    <div class="contact-list" style="margin:26px 0">
      <div class="contact-item">${ico('pin')}<div><small>Our address</small><b>${SITE.address}</b></div></div>
      <div class="contact-item">${ico('phone')}<div><small>Our phone</small><a href="${SITE.phoneHref}">${SITE.phone}</a></div></div>
      <div class="contact-item">${ico('mail')}<div><small>Our mailbox</small><a href="mailto:${SITE.email}">${SITE.email}</a></div></div>
      <div class="contact-item">${ico('clock')}<div><small>Opening hours</small><b>${SITE.hours}</b></div></div>
    </div>
    <div class="map-frame"><a class="map-fallback" href="https://www.google.com/maps/search/?api=1&query=6+Bd+de+la+R%C3%A9publique,+93130+Noisy-le-Sec,+France" target="_blank" rel="noopener">${ico('pin')}<b>${SITE.address}</b><span>Open in Google Maps ${icon('arrow')}</span></a><iframe title="BonTech Security location" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=6+Bd+de+la+R%C3%A9publique,+93130+Noisy-le-Sec,+France&output=embed"></iframe></div>
  </div>
  <form class="panel form-card reveal" data-mailto="${SITE.email}" data-subject="Website contact: BonTech">
    <input type="hidden" name="_form" value="Website contact"><div class="hp" aria-hidden="true"><label>Leave this empty<input name="_website" tabindex="-1" autocomplete="off"></label></div>
    <h2 style="font-size:1.6rem">Send us a message</h2>
    <div class="form-grid">
      ${field('Your name', 'cname', 'text', true)}
      ${field('Company', 'ccompany')}
      ${field('Email address', 'cemail', 'email', true)}
      ${field('Phone number', 'cphone', 'tel')}
      ${field('Message', 'cmsg', 'textarea', true, 'full')}
      ${consent()}
    </div>
    <button class="btn btn-primary" type="submit" style="margin-top:24px">Send Message ${icon('arrow')}</button>
    ${formNote}
  </form>
</div></section>
${ctaBlock('Prefer a tailored quote?', 'Tell us about your sites and cameras and we\'ll recommend the right package.')}
`, 'contact.html');

// ---------- LEGAL (text taken from the current bontech.fr pages) ----------
function legal(srcName, file, title, desc) {
  const raw = fs.readFileSync(path.join(LEGAL_SRC, srcName), 'utf8').split('\n');
  const start = raw.findIndex(l => /^Last Updated/.test(l));
  let lines = raw.slice(start).filter(l => l.trim() && l.trim() !== '-');
  const updated = lines.shift();
  const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/\[Company Name\]/g, 'BonTech Security').replace(/BonTech Security\s+([.,;:])/g, 'BonTech Security$1').replace(/BonTech Security\s+/g, 'BonTech Security ').replace(/(info@bontech\.fr)/g, '<a href="mailto:$1">$1</a>').replace(/https:\/\/bontech\.fr\//g, '<a href="index.html">bontech.fr</a>');
  let html = '', list = [];
  const flush = () => { if (list.length) { html += `<ul>${list.map(i => `<li>${i}</li>`).join('')}</ul>`; list = []; } };
  for (let l of lines) {
    l = l.trim();
    if (/^\d+\.\s/.test(l)) { flush(); html += `<h2>${esc(l)}</h2>`; }
    else if (!/[.:]$/.test(l) && l.length < 95) list.push(esc(l));
    else { flush(); html += `<p>${esc(l)}</p>`; }
  }
  flush();
  const links = [['terms.html', 'Terms & Conditions'], ['privacy-policy.html', 'Privacy Policy'], ['data-policy.html', 'Data Policy']];
  page(file, `${title} | BonTech Security`, desc, `
${pageHero({ crumbs: title, title, lead: desc, actions: false })}
<section class="section"><div class="container">
  <div class="legal-nav">${links.map(([h, t]) => `<a class="btn ${h === file ? 'btn-primary' : 'btn-ghost'} btn-sm" href="${h}">${t}</a>`).join('')}</div>
  <article class="prose"><span class="updated">${esc(updated)}</span>${html}</article>
</div></section>`, '');
}
legal('terms.md', 'terms.html', 'Terms & Conditions', 'The terms that apply when you use the BonTech website, request a consultation, purchase a package or use our CCTV monitoring services.');
legal('privacy-policy.md', 'privacy-policy.html', 'Privacy Policy', 'How BonTech Security collects, uses, stores and protects personal information, including CCTV footage.');
legal('data-policy.md', 'data-policy.html', 'Data Policy', 'How BonTech Security manages, protects, stores, accesses and deletes data connected to our monitoring services.');

// ---------- 404 ----------
page('404.html', 'Page not found | BonTech Security', 'The page you are looking for could not be found.', `
<section class="section" style="text-align:center;padding:160px 0"><div class="container">
  <h1>This camera has <span class="hl">no signal.</span></h1>
  <p class="lead" style="margin:0 auto 30px">The page you are looking for doesn't exist or has moved.</p>
  <a class="btn btn-primary" href="index.html">Back to home ${icon('arrow')}</a>
  <div class="hero-tag"><span class="pill"><span class="dot"></span>Error 404</span></div>
</div></section>`, '');

// ---------- write dist ----------
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(path.join(OUT, "assets/img"), { recursive: true });
fs.cpSync(path.join(SRC, "assets/css"), path.join(OUT, "assets/css"), { recursive: true });
fs.cpSync(path.join(SRC, "assets/js"), path.join(OUT, "assets/js"), { recursive: true });
for (const p of pages) fs.writeFileSync(path.join(OUT, p.file), p.html);
// copy only the images the pages and stylesheet actually use
const used = new Set();
for (const p of pages) for (const m of p.html.matchAll(/assets\/img\/([\w.-]+)/g)) used.add(m[1]);
for (const f of used) fs.copyFileSync(path.join(SRC, "assets/img", f), path.join(OUT, "assets/img", f));
// static server files (.htaccess, send.php, robots.txt)
for (const f of fs.readdirSync(STATIC)) fs.copyFileSync(path.join(STATIC, f), path.join(OUT, f));
const today = new Date().toISOString().slice(0, 10);
fs.writeFileSync(path.join(OUT, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.filter(p => p.file !== "404.html").map(p => `  <url><loc>https://bontech.fr/${p.file === "index.html" ? "" : p.file}</loc><lastmod>${today}</lastmod></url>`).join("\n")}
</urlset>
`);
console.log("Images copied:", used.size);
console.log(`Built ${pages.length} pages:`, pages.map(p => p.file).join(', '));
