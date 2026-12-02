// BonTech Security — site behaviour
(() => {
  const header = document.querySelector('.site-header');
  const onScroll = () => header && header.classList.toggle('scrolled', window.scrollY > 20);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Mobile menu
  const toggle = document.querySelector('.nav-toggle');
  const menu = document.querySelector('.menu');
  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      const open = menu.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open);
    });
  }

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canHover = window.matchMedia('(hover: hover)').matches;

  // Reveal on scroll, staggered among siblings. Once shown, the reveal classes are removed
  // so each element's own hover transitions take over again.
  const els = [...document.querySelectorAll('.reveal')];
  els.forEach(el => {
    const sibs = [...el.parentElement.children].filter(c => c.classList.contains('reveal'));
    const idx = Math.min(sibs.indexOf(el), 6);
    el.style.transitionDelay = idx > 0 ? `${idx * 80}ms` : '';
  });
  const show = el => {
    el.classList.add('in');
    const delay = parseFloat(el.style.transitionDelay) || 0;
    setTimeout(() => { el.classList.remove('reveal', 'in'); el.style.transitionDelay = ''; }, 900 + delay);
    el.querySelectorAll('[data-count]').forEach(countUp);
  };
  if ('IntersectionObserver' in window && !reduceMotion) {
    const io = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) { show(e.target); io.unobserve(e.target); }
    }), { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    els.forEach(el => io.observe(el));
  } else els.forEach(show);

  // Count-up numbers (e.g. "€310", "24/7", "8")
  function countUp(el) {
    if (el.dataset.counted) return;
    el.dataset.counted = '1';
    const m = el.textContent.trim().match(/^(\D*)([\d,]+)(.*)$/);
    if (!m || reduceMotion || /\d\/\d/.test(el.textContent)) return; // leave values like "24/7" as they are
    const [, pre, numStr, post] = m, target = parseInt(numStr.replace(/,/g, ''), 10), start = performance.now(), dur = 1400;
    const step = now => {
      const t = Math.min(1, (now - start) / dur), eased = 1 - Math.pow(1 - t, 3);
      el.textContent = pre + Math.round(target * eased).toLocaleString('en-US') + post;
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }
  document.querySelectorAll('.stat b, .kpi b').forEach(b => {
    b.setAttribute('data-count', '');
    if (!b.closest('.reveal')) {
      const io2 = new IntersectionObserver(([e]) => { if (e.isIntersecting) { countUp(b); io2.disconnect(); } });
      io2.observe(b);
    }
  });

  // Scroll progress bar + back-to-top button
  const bar = document.createElement('div');
  bar.className = 'scroll-progress';
  const topBtn = document.createElement('button');
  topBtn.className = 'to-top';
  topBtn.setAttribute('aria-label', 'Back to top');
  topBtn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>';
  topBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }));
  document.body.append(bar, topBtn);
  const onProgress = () => {
    const h = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${h > 0 ? scrollY / h : 0})`;
    topBtn.classList.toggle('show', scrollY > 600);
  };
  onProgress();
  window.addEventListener('scroll', onProgress, { passive: true });

  // Cursor spotlight on cards
  if (canHover) {
    document.addEventListener('pointermove', e => {
      const card = e.target.closest && e.target.closest('.card, .plan, .flow-item, .contact-item');
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
    }, { passive: true });
  }

  // 3D tilt on the dashboard and phone mock-ups
  if (canHover && !reduceMotion) {
    document.querySelectorAll('[data-tilt]').forEach(el => {
      el.addEventListener('pointermove', e => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = `perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateZ(0)`;
      });
      el.addEventListener('pointerleave', () => (el.style.transform = ''));
    });
  }

  // Comparison tables: highlight the hovered package column
  document.querySelectorAll('table.cmp').forEach(table => {
    let current = null;
    const set = col => {
      if (col === current) return;
      table.querySelectorAll('.col-hover').forEach(c => c.classList.remove('col-hover'));
      if (col !== null) table.querySelectorAll(`[data-col="${col}"]`).forEach(c => c.classList.add('col-hover'));
      current = col;
    };
    table.addEventListener('pointerover', e => { const c = e.target.closest('[data-col]'); set(c ? c.dataset.col : null); });
    table.addEventListener('pointerleave', () => set(null));
  });

  // Trust strip: turn into a seamless marquee
  const trust = document.querySelector('.trust .container');
  if (trust && !reduceMotion) {
    const items = [...trust.children];
    const track = document.createElement('div');
    track.className = 'track';
    items.forEach(i => track.append(i));
    items.forEach(i => { const c = i.cloneNode(true); c.setAttribute('aria-hidden', 'true'); track.append(c); });
    trust.classList.add('marquee');
    trust.style.display = 'block';
    trust.style.padding = '0';
    trust.append(track);
  }

  // Live clock on dashboard mocks
  const clocks = document.querySelectorAll('[data-clock]');
  const tick = () => {
    const t = new Date().toLocaleTimeString('fr-FR', { hour12: false });
    clocks.forEach(c => (c.textContent = t));
  };
  if (clocks.length) { tick(); setInterval(tick, 1000); }

  // Rotating alert text on home dashboard
  const alertEl = document.querySelector('[data-alerts]');
  if (alertEl) {
    const items = JSON.parse(alertEl.dataset.alerts);
    let i = 0;
    setInterval(() => {
      i = (i + 1) % items.length;
      alertEl.querySelector('b').textContent = items[i][0];
      alertEl.querySelector('small').textContent = items[i][1];
      alertEl.classList.remove('swap');
      void alertEl.offsetWidth; // restart the animation
      alertEl.classList.add('swap');
    }, 3800);
  }

  // Forms: sent to send.php (PHP mail handler on the host). If that is unavailable
  // (e.g. a host without PHP), fall back to opening the visitor's email app.
  const mailtoFallback = (form, data) => {
    const lines = [], seen = new Set();
    for (const [k] of data) {
      if (seen.has(k) || k.startsWith('_')) continue;
      seen.add(k);
      const v = data.getAll(k).filter(Boolean).join(', ');
      if (v && typeof v === 'string') lines.push(`${k.replace(/\[\]$/, '')}: ${v}`);
    }
    const subject = form.dataset.subject || 'Website enquiry';
    window.location.href = `mailto:${form.dataset.mailto}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
  };
  document.querySelectorAll('form[data-mailto]').forEach(form => {
    const status = form.querySelector('.form-status');
    const button = form.querySelector('button[type=submit]');
    const say = (msg, ok = true) => {
      if (!status) return;
      status.textContent = msg;
      status.style.borderColor = ok ? '' : 'rgba(255,107,107,.5)';
      status.style.background = ok ? '' : 'rgba(255,107,107,.08)';
      status.classList.add('show');
    };
    form.addEventListener('submit', async e => {
      e.preventDefault();
      if (!form.reportValidity()) return;
      const data = new FormData(form);
      button.disabled = true;
      const label = button.innerHTML;
      button.textContent = 'Sending…';
      try {
        const res = await fetch('send.php', { method: 'POST', body: data, headers: { Accept: 'application/json' } });
        const type = res.headers.get('content-type') || '';
        if (!type.includes('json')) throw new Error('no-php');
        const json = await res.json();
        if (json.ok) {
          form.reset();
          say('Thank you! Your request has been sent. Our team will reply within 24 hours on business days.');
        } else {
          say(json.error || 'Something went wrong. Please try again or email us directly.', false);
        }
      } catch (err) {
        say('Opening your email app so you can send this request to ' + form.dataset.mailto + '.');
        mailtoFallback(form, data);
      } finally {
        button.disabled = false;
        button.innerHTML = label;
      }
    });
  });

  // Pre-select a package from ?package= in the quote form
  const pkg = new URLSearchParams(location.search).get('package');
  if (pkg) {
    const input = document.querySelector(`input[name="Package"][value="${pkg}"]`);
    if (input) input.checked = true;
  }

  const y = document.querySelector('[data-year]');
  if (y) y.textContent = new Date().getFullYear();
})();
