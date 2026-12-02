// Content for the five service pages (rewritten CCTV content, facts from bontech.fr)
const { icon, ico } = require('./lib');

module.exports = [
  {
    file: 'service-24-7-cctv-monitoring.html',
    short: "Trained operators and AI watch your cameras live, day and night, and act the moment something happens.",
    nav: '24/7 CCTV Monitoring', icon: 'camera', banner: 'banner-247.webp',
    seoTitle: '24/7 CCTV Monitoring for Businesses in France | BonTech Security',
    desc: 'BonTech Security monitors your business cameras day and night. Live operators, AI alerts and instant notifications. Packages from €310/month.',
    eyebrow: '24/7 CCTV Monitoring',
    h1: 'Your cameras, watched by <span class="hl">people who respond.</span>',
    lead: 'Most CCTV systems only record, and footage gets checked the morning after the damage is done. BonTech connects your existing cameras to our monitoring centre, where trained operators and AI analytics watch your premises in real time, day and night, 365 days a year.',
    introH2: 'From passive recording to <span class="hl">active protection</span>',
    intro: [
      'BonTech\'s 24/7 CCTV Monitoring links your IP cameras and DVR/NVR to the BonTech monitoring platform. AI analytics screen every camera all the time and pick out the events that matter: a person in a closed area, a vehicle after hours, a camera being covered.',
      'A BonTech operator then checks each alert against the live video and acts on it straight away, following the escalation plan you agreed with us.',
    ],
    glance: [['Coverage', 'Day, night, weekends & holidays'], ['Full 24h monitoring', 'From the Standard package'], ['Works with', 'Most IP cameras and DVR/NVR'], ['Alerts by', 'Phone, SMS, WhatsApp, email, app']],
    featuresTitle: 'Everything included in <span class="hl">round-the-clock monitoring</span>',
    features: [
      ['userCheck', 'Live operator verification', 'Every AI alert is reviewed by a BonTech operator on live video before anyone is contacted, so a cat or a shadow won\'t wake you up.'],
      ['clock', 'Day and night coverage', 'Monitoring continues through nights, weekends and public holidays, when businesses are most exposed.'],
      ['camera', 'Works with your cameras', 'We connect to most professional IP cameras and DVR/NVR systems, so you rarely need to replace equipment you already own.'],
      ['bell', 'Instant multi-channel alerts', 'Confirmed incidents reach you by phone, SMS, WhatsApp, email or the BonTech dashboard, whichever you chose during onboarding.'],
      ['route', 'Escalation to your contacts', 'For serious incidents we follow your plan: site manager, key holder, private security or police, in the order you choose.'],
      ['file', 'Incident summary reports', 'Each event is logged with time, camera and snapshot, and reported to you at no extra cost on every package.'],
    ],
    steps: [
      ['Assess', 'Site assessment', 'Tell us about your sites, cameras, DVR/NVR brand and internet connection.'],
      ['Connect', 'Connection & setup', 'We securely connect your cameras and set detection zones, schedules and alert rules.'],
      ['Plan', 'Escalation plan', 'We record your emergency contacts, police/security contacts and special instructions.'],
      ['Protect', 'Live protection', 'Monitoring starts. Follow alerts, live views and camera status in the BonTech app.'],
    ],
    extra: () => `
      <section class="section section-alt"><div class="container">
        <div class="section-head reveal"><span class="eyebrow">Who we protect</span><h2>Built for businesses that <span class="hl">can't afford blind spots</span></h2></div>
        <div class="grid g-3">
          ${[['store', 'Retail shops & boutiques', 'Theft, break-ins and after-hours intrusion.'], ['building', 'Offices', 'Unauthorised access and out-of-hours visitors.'], ['warehouse', 'Warehouses & logistics', 'Perimeter breaches, cargo and stock theft.'], ['factory', 'Factories & industrial sites', 'Large perimeters, night shifts and high-value equipment.'], ['hardhat', 'Construction sites', 'Equipment and material theft at night and at weekends.'], ['globe', 'Multi-site businesses', 'One view and one monitoring team for all your locations.']]
            .map(([i, t, p]) => `<div class="card reveal">${ico(i)}<h3>${t}</h3><p>${p}</p></div>`).join('')}
        </div>
      </div></section>`,
    pkgTitle: 'Choose the <span class="hl">coverage</span> your business needs',
    pkgText: 'Full 24/7 monitoring and 24-hour customer support start from the Standard package.',
    pkgRows: ['IP cameras monitored', 'Theft / intrusion detection', 'Customer support service', 'Incident summary reports'],
    faq: [
      ['Can BonTech monitor the cameras I already have?', 'Usually yes. We work with most professional IP cameras and DVR/NVR systems. Tell us your brand and model in the quote form and our team will confirm compatibility.'],
      ['What happens when an intruder is detected?', 'The AI flags the event and a BonTech operator checks it on live video. If it is a real incident, we follow your escalation plan: we contact you or your key holder, and the police or your security provider if needed.'],
      ['Do I need a fast internet connection?', 'You need a stable connection at each site. We check your internet availability during onboarding and adjust stream quality where needed.'],
      ['Is CCTV monitoring legal for my business in France?', 'Yes, when the system is used lawfully. You must inform employees and visitors with clear signage, avoid filming private areas and follow CNIL guidance. Cameras covering areas open to the public may also need prefecture authorisation. We help you check these points during setup.'],
    ],
    cta: ['Stop finding out the morning after.', 'Let BonTech Security watch your business while you sleep.'],
  },
  {
    file: 'service-incident-detection-alerts.html',
    short: "Theft, intrusion and sabotage detected in real time, verified on video, and sent to you in seconds.",
    nav: 'Immediate Incident Detection & Alerts', icon: 'bell', banner: 'banner-incident.webp',
    seoTitle: 'Instant CCTV Incident Detection & Alerts | BonTech Security',
    desc: 'BonTech detects theft, intrusion and suspicious activity on your cameras as it happens, verifies it, and alerts you in seconds by phone, SMS, WhatsApp or app.',
    eyebrow: 'Incident Detection & Alerts',
    h1: 'Know the moment <span class="hl">something goes wrong.</span>',
    lead: 'Every second counts during a break-in or a theft. BonTech combines AI detection with human verification, so real incidents reach you while there is still time to act, and false alarms don\'t reach you at all.',
    introH2: 'Recorded footage doesn\'t stop a theft. <span class="hl">A fast alert can.</span>',
    intro: [
      'Traditional motion alarms send dozens of notifications a day for wind, animals and passing headlights, and owners soon start ignoring them. BonTech solves this in two steps.',
      '<b>AI detection</b> identifies people, vehicles and suspicious behaviour, not just movement. <b>Operator verification</b> then confirms the event on live video before you are notified. You get fewer alerts, and the ones you get are real.',
    ],
    glance: [['Detection', 'AI + human verification'], ['Included', 'On every package'], ['24h detection', 'Standard, Enterprise & Premium'], ['Reports', 'Incident summaries, free']],
    featuresTitle: 'Incidents BonTech <span class="hl">identifies in real time</span>',
    features: [
      ['package', 'Theft & shoplifting', 'Suspicious handling of goods and people leaving restricted stock areas.'],
      ['alert', 'Intrusion', 'People or vehicles entering your premises outside authorised hours.'],
      ['scan', 'Line crossing', 'Anyone crossing a virtual line on fences, gates, doors or loading bays.'],
      ['clock', 'Loitering', 'Individuals staying too long near entrances, cash points or parked vehicles.'],
      ['eyeOff', 'Camera sabotage', 'Cameras covered, sprayed, moved or blinded.'],
      ['volume', 'Loud sounds', 'Glass breaking, shouting or alarms picked up by cameras with audio.'],
      ['layers', 'Abandoned items', 'Bags or objects left unattended in monitored areas.'],
      ['lock', 'Unauthorised access', 'Movement in server rooms, stockrooms or offices after closing.'],
    ],
    featuresGrid: 'g-4',
    steps: [
      ['Detect', 'AI flags the event', 'For example: "Person detected, CAM 04, 02:14".'],
      ['Verify', 'Operator confirms', 'A BonTech operator checks the live view and recorded clip.'],
      ['Alert', 'You are notified', 'You and your contacts receive the alert with a snapshot.'],
      ['Escalate', 'Action is taken', 'Key holder, security company or police, as you instructed.'],
    ],
    extra: (lib) => `
      <section class="section section-alt"><div class="container split">
        <div class="reveal">
          <span class="eyebrow">Your alerts, your way</span>
          <h2>Reach the right person on <span class="hl">the right channel</span></h2>
          <p class="lead">You choose who gets which alert, and when, during onboarding. Every alert is logged and added to your incident summary report.</p>
        </div>
        <div class="flow reveal">
          ${[['phone', 'Phone call', 'For urgent, verified intrusions'], ['message', 'SMS / WhatsApp', 'Fast alerts with a snapshot attached'], ['smartphone', 'BonTech mobile app', 'Live view, alert history and camera status'], ['mail', 'Email', 'Daily summaries and incident reports'], ['monitor', 'Monitoring dashboard', 'Built for multi-site managers']]
            .map(([i, t, p]) => `<div class="flow-item">${ico(i)}<div><b>${t}</b><p>${p}</p></div></div>`).join('')}
        </div>
      </div></section>`,
    pkgTitle: 'Detection on <span class="hl">every plan</span>',
    pkgText: 'Theft and intrusion detection, sabotage detection, loud sound detection and incident summary reports are included on every BonTech package. Entry and Mid packages cover office hours; Standard and above cover 24 hours.',
    pkgRows: ['Theft / intrusion detection', 'Sabotage detection', 'Loud sound detection', 'Abandoned item detection', 'Incident summary reports'],
    faq: [
      ['How fast will I be alerted?', 'Alerts go out as soon as an operator has confirmed the incident on live video, usually within moments of detection.'],
      ['Will I get false alarms?', 'Far fewer than with motion-only alarms. The AI ignores irrelevant movement, and an operator checks every alert before it reaches you.'],
      ['Can I choose which events trigger an alert?', 'Yes. We set detection zones, schedules and alert rules for each camera, so a person at the front door during opening hours is not treated like a person in the warehouse at 3 a.m.'],
      ['Does BonTech guarantee that no incident will happen?', 'No surveillance system can prevent every incident. BonTech greatly shortens the time between an event and your response, which is what limits losses.'],
    ],
    cta: ['Every second counts.', 'Get BonTech alerts that reach you while there is still time to act.'],
  },
  {
    file: 'service-system-health-monitoring.html',
    short: "We check every camera, recorder and connection all the time, so you know your system is working.",
    nav: 'System Health Monitoring', icon: 'activity', banner: 'banner-health.webp',
    seoTitle: 'CCTV System Health Monitoring | BonTech Security',
    desc: 'BonTech checks your cameras, recorders and connections around the clock and alerts you the moment a camera goes offline, is tampered with or stops recording.',
    eyebrow: 'System Health Monitoring',
    h1: 'A camera that\'s offline <span class="hl">protects nothing.</span>',
    lead: 'Many businesses only find out a camera was broken when they need the footage. BonTech checks the health of your whole CCTV system all the time and tells you about problems before they leave you unprotected.',
    introH2: 'Silent failures are the most common <span class="hl">CCTV weakness</span>',
    intro: [
      'Cameras get disconnected, recorder hard drives fill up or fail, power cuts reset devices, and lenses get covered or knocked out of position. Most of the time nobody notices. Then an incident happens and there\'s no footage.',
      'BonTech\'s System Health Monitoring makes sure that when you need your cameras, they are working.',
    ],
    glance: [['Checks', 'Continuous, automatic'], ['Included', 'Free on every package'], ['Tampering', 'Treated as a security event'], ['Status', 'Live in the BonTech app']],
    featuresTitle: 'Continuous checks across <span class="hl">your entire system</span>',
    features: [
      ['wifi', 'Camera connectivity', 'We detect immediately when a camera goes offline or stops sending video.'],
      ['camera', 'Recording status', 'We check that your DVR/NVR is actually recording and flag gaps in recording.'],
      ['hdd', 'Storage & hard drives', 'We warn you about full, failing or missing drives before footage is lost.'],
      ['eyeOff', 'Tampering & sabotage', 'We detect cameras that are covered, sprayed, blurred, blinded or moved.'],
      ['globe', 'Network & internet', 'We spot connection drops and unstable bandwidth that could interrupt monitoring.'],
      ['power', 'Power & device restarts', 'We detect unexpected reboots and power failures that switch your system off.'],
    ],
    steps: [
      ['Check', 'Continuous checks', 'The BonTech platform checks every connected camera and recorder, all the time.'],
      ['Notify', 'Instant fault alert', 'For example: "CAM 06 offline, Warehouse North", with site and device details.'],
      ['Resolve', 'Guided resolution', 'Our technical team helps you or your installer fix it, remotely where possible.'],
      ['Report', 'Health reports', 'Uptime and fault history are included in your reports.'],
    ],
    extra: (lib) => `
      <section class="section section-alt"><div class="container split">
        <div class="reveal">
          <span class="eyebrow">BonTech mobile app</span>
          <h2>Your system status <span class="hl">at a glance</span></h2>
          <p class="lead">The BonTech app shows how many cameras are connected and online, current faults and recent alerts for every site.</p>
          <ul class="check-list" style="margin-top:24px">
            <li>Live camera status per site</li><li>Fault alerts with device and location</li><li>Alert history and incident reports</li><li>Customised app on Enterprise and Premium</li>
          </ul>
        </div>
        <div class="reveal">${lib.phoneMock()}</div>
      </div></section>`,
    pkgTitle: 'Health monitoring is <span class="hl">standard with BonTech</span>',
    pkgText: 'System health monitoring and sabotage detection are included on every package, from Entry (up to 4 cameras) to Premium (unlimited cameras). Data storage and incident reports are included at no extra cost.',
    pkgRows: ['IP cameras monitored', 'Sabotage detection', 'Data storage', 'Customer support service', 'Mobile app'],
    faq: [
      ['Do I need to buy new equipment?', 'No. System Health Monitoring works with the cameras and recorders you already have once they are connected to BonTech.'],
      ['What if a camera fails during the night?', 'On Standard, Enterprise and Premium packages, faults are flagged 24 hours a day. On Entry and Mid you are notified during office hours.'],
      ['Can BonTech repair my cameras?', 'Our team diagnoses the problem remotely and helps fix it. On-site repairs and maintenance can be arranged as part of your agreement.'],
      ['Why is camera tampering treated as an incident?', 'A covered or moved camera is often the first step of a planned theft. We treat it as a security event, not just a technical fault.'],
    ],
    cta: ['Make sure your cameras work when you need them.', 'Add BonTech System Health Monitoring to your site today.'],
  },
  {
    file: 'service-event-based-monitoring.html',
    short: "Focused monitoring when it matters: after hours, alarm triggers, opening and closing, till events.",
    nav: 'Event-Based Monitoring', icon: 'zap', banner: 'banner-event.webp',
    seoTitle: 'Event-Based CCTV Monitoring | BonTech Security',
    desc: 'BonTech monitors your cameras when it matters: after hours, on alarm triggers, at opening and closing, or on custom events. Cost-effective protection for businesses.',
    eyebrow: 'Event-Based Monitoring',
    h1: 'Monitoring that switches on <span class="hl">when it matters.</span>',
    lead: 'Not every business needs an operator watching every camera every minute. With BonTech Event-Based Monitoring, your cameras are watched closely when specific events happen: a door opens after hours, an alarm sounds, the shop closes, or a delivery arrives.',
    introH2: 'Focused attention, <span class="hl">exactly when it\'s needed</span>',
    intro: [
      'Event-Based Monitoring links the BonTech platform to triggers on your site. When a trigger fires, the relevant cameras open on an operator\'s screen with the recorded clip from before and after the event, so we can see what happened and react right away.',
      'It is a cost-effective option for small shops and offices, and it works alongside 24/7 monitoring for larger sites.',
    ],
    glance: [['Best for', 'Shops, offices, restaurants'], ['Triggers', 'Detections, alarms, schedules'], ['Free on all plans', 'Employee in & out, loud sound'], ['Logged in', 'Incident summary reports']],
    featuresTitle: 'Events BonTech <span class="hl">can respond to</span>',
    features: [
      ['clock', 'After-hours activity', 'Any person or vehicle detected outside your opening hours.'],
      ['bell', 'Alarm triggers', 'Your intruder alarm, door contact or panic button sends the matching camera to an operator.'],
      ['lock', 'Opening & closing', 'Daily check that your premises are opened and locked by authorised staff, on time.'],
      ['userCheck', 'Employee in & out', 'Arrival and departure updates for staff at entrances, free on every package.'],
      ['scan', 'Restricted zones', 'Entry into stockrooms, cash offices, rooftops or perimeter fences.'],
      ['card', 'POS terminal events', 'Refunds, voids or open drawers linked to the camera above the till.'],
      ['volume', 'Loud sounds', 'Glass breaking, shouting or alarms picked up by cameras with audio.'],
      ['target', 'Custom events', 'Deliveries, scheduled visits, contractor access. Tell us what matters to you.'],
    ],
    featuresGrid: 'g-4',
    steps: [
      ['Define', 'Define your events', 'We agree with you which triggers, cameras and time windows matter.'],
      ['Trigger', 'Event fires', 'A detection, alarm or system signal sends the event to BonTech.'],
      ['Review', 'Operator review', 'An operator watches the live view and the clip from just before the event.'],
      ['Act', 'Action & record', 'We notify, escalate or log, and add every event to your reports.'],
    ],
    extra: () => `
      <section class="section section-alt"><div class="container">
        <div class="section-head reveal"><span class="eyebrow">Real-world use</span><h2>Where event-based monitoring <span class="hl">makes a difference</span></h2></div>
        <div class="grid g-4">
          ${[['store', 'Retail', 'Check opening and closing, review suspicious refunds at the till, respond to after-hours movement.'], ['building', 'Offices', 'Confirm the last employee has left and every door is locked; alert on weekend access.'], ['warehouse', 'Warehouses', 'Watch loading bays during deliveries; alert on perimeter line crossing at night.'], ['home', 'Restaurants & hospitality', 'Watch back doors and stock rooms after closing time.']]
            .map(([i, t, p]) => `<div class="card reveal">${ico(i)}<h3>${t}</h3><p>${p}</p></div>`).join('')}
        </div>
      </div></section>`,
    pkgTitle: 'Pay for the <span class="hl">events you need</span>',
    pkgText: 'Employee in & out updates and loud sound detection are free on every package. Advanced event types are available as monthly add-ons or included on higher plans.',
    pkgRows: ['Employee in & out update', 'Loud sound detection', 'Abandoned item detection', 'Personnel monitoring', 'POS terminal integration'],
    faq: [
      ['Is event-based monitoring cheaper than 24/7 monitoring?', 'It can be. Because operators focus on specific events, it suits smaller sites on Entry or Mid packages. Larger sites often combine both.'],
      ['Can BonTech connect to my existing alarm system?', 'In many cases, yes. Tell us your alarm and DVR/NVR brand in the quote form and our team will check compatibility.'],
      ['How does POS integration work?', 'Your till events are synchronised with the camera above the till, so each refund, void or cash-drawer opening can be checked against the video.'],
    ],
    cta: ['Protection that reacts to your business.', 'Tell us which events matter, and BonTech will watch for them.'],
  },
  {
    file: 'service-ai-video-analytics.html',
    short: "Smart detection of people, vehicles, objects and behaviour, plus crowd, shelf and staff insights.",
    nav: 'AI-Based Video Analytics', icon: 'cpu', banner: 'banner-ai.webp',
    seoTitle: 'AI Video Analytics for CCTV | BonTech Security',
    desc: 'BonTech AI analytics turn your cameras into smart sensors: intrusion, loitering, abandoned items, crowd monitoring, shelf checks and POS integration.',
    eyebrow: 'AI-Based Video Analytics',
    h1: 'Your cameras, <span class="hl">made intelligent.</span>',
    lead: 'Nobody can watch dozens of screens closely for hours on end. BonTech\'s AI analytics can. They analyse every frame from every camera, recognise people, vehicles, objects and behaviour, and pass only the events that matter to our operators and to you.',
    introH2: 'AI that sees. <span class="hl">People who decide.</span>',
    intro: [
      'BonTech\'s AI understands what is happening in the image, not just that pixels have changed. It can tell a person from a shadow, a car from a tree moving in the wind, and a forgotten bag from a customer\'s shopping.',
      'AI supports human judgement but does not replace it. Because AI detection is not always 100% accurate, every important alert is checked by a BonTech operator before anyone acts on it.',
    ],
    glance: [['Free on all plans', 'Sabotage, face mask, loud sound'], ['All analytics included', 'Enterprise & Premium'], ['Cameras', 'Standard IP cameras'], ['Identity', 'No facial recognition']],
    featuresTitle: 'Choose the intelligence <span class="hl">your business needs</span>',
    featuresCustom: () => {
      const groups = [
        ['Security analytics', 'shieldCheck', [['eyeOff', 'Sabotage detection', 'Cameras covered, moved, sprayed or blinded.'], ['volume', 'Loud sound detection', 'Glass breaking, shouting, alarms.'], ['layers', 'Abandoned item detection', 'Unattended bags, parcels or objects.'], ['search', 'Search for objects', 'Find a person, vehicle or item across recordings in seconds.'], ['scan', 'Intrusion, line crossing & loitering', 'Restricted zones, perimeters and entrances.']]],
        ['Operations analytics', 'activity', [['userCheck', 'Personnel monitoring', 'Staff presence at posts, counters and checkouts.'], ['login', 'Employee in & out update', 'Arrival and departure records at entrances.'], ['users', 'Crowd monitoring', 'Crowding and queues before they become a problem.'], ['grid', 'Shelf fullness check', 'Alerts when shelves need restocking.'], ['card', 'POS terminal integration', 'Till transactions linked to video to detect internal fraud.']]],
        ['Compliance analytics', 'file', [['mask', 'Face mask detection', 'For sites with health or hygiene requirements.']]],
      ];
      return groups.map(([g, gi, items]) => `
        <div class="reveal" style="margin-bottom:34px"><h3 style="display:flex;gap:12px;align-items:center;margin-bottom:18px">${ico(gi, 'sq')}${g}</h3>
        <div class="grid g-3">${items.map(([i, t, p]) => `<div class="card">${ico(i, 'grey')}<h3>${t}</h3><p>${p}</p></div>`).join('')}</div></div>`).join('');
    },
    steps: [
      ['Analyse', 'Every frame', 'AI analyses the video from every connected camera, all the time.'],
      ['Classify', 'Understand the scene', 'People, vehicles, objects and behaviour are recognised, not just motion.'],
      ['Filter', 'Only what matters', 'Irrelevant movement is ignored; real events go to an operator.'],
      ['Insight', 'Act & improve', 'Alerts, reports and business insight from crowd, shelf and staff analytics.'],
    ],
    extra: () => `
      <section class="section section-alt"><div class="container split">
        <div class="reveal">
          <span class="eyebrow">Responsible AI</span>
          <h2>Intelligent surveillance, <span class="hl">used lawfully</span></h2>
          <p class="lead">BonTech processes video only for agreed, lawful security purposes. Access is limited to authorised staff, footage is kept only as long as necessary, and we never sell customer data or footage.</p>
          <p class="muted">Our analytics detect people, objects and behaviour, not identities. Read our <a href="data-policy.html">Data Policy</a> and <a href="privacy-policy.html">Privacy Policy</a>.</p>
        </div>
        <div class="grid g-2 reveal">
          ${[['zap', 'Fewer false alarms', 'Detection by object type removes most alerts caused by animals, weather or lighting.'], ['clock', 'Faster response', 'Operators only see events that are already relevant.'], ['search', 'Faster investigations', 'Find the moment you need in seconds, not hours of footage.'], ['activity', 'Business insight', 'Crowd, shelf and staff analytics help you run the business better.']]
            .map(([i, t, p]) => `<div class="card">${ico(i)}<h3>${t}</h3><p>${p}</p></div>`).join('')}
        </div>
      </div></section>`,
    pkgTitle: 'Basic analytics on every plan, <span class="hl">advanced analytics as you grow</span>',
    pkgText: 'Add-on prices are per month. Enterprise and Premium include every analytics feature, and Premium adds premium AI monitoring with unlimited cameras.',
    pkgRows: ['Sabotage detection', 'Face mask detection', 'Loud sound detection', 'Abandoned item detection', 'Search for objects', 'Personnel monitoring', 'POS terminal integration', 'Crowd monitoring', 'Shelf fullness check'],
    faq: [
      ['Do I need special AI cameras?', 'No. BonTech analytics run on video from most standard IP cameras connected to our platform.'],
      ['Can I add analytics later?', 'Yes. Start with the analytics included in your package and add others as monthly add-ons whenever you need them.'],
      ['How accurate is the AI?', 'Very accurate for people and vehicles in well-lit, well-positioned views. Because no AI is perfect, BonTech operators check important alerts before acting on them.'],
      ['Does the AI identify people by their face?', 'No. Our analytics detect people, objects and behaviour, not identities. Any biometric processing would require a specific legal basis under GDPR.'],
    ],
    cta: ['See what your cameras have been missing.', 'Book a live demo of BonTech AI analytics on real scenarios.'],
    ctaPrimary: ['Book a Demo', 'request-demo.html'],
  },
];
