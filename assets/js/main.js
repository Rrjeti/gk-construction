/* G.K Construction — interactions (vanilla JS, no dependencies) */
(() => {
  'use strict';
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduceMotion = false; // animations always play, regardless of OS reduced-motion setting
  const MAIN_PHONE = '+18158302569';

  /* ---------- Header: scrolled state + mobile quick bar ---------- */
  const header = $('.header');
  const quickbar = $('.quickbar');
  const hero = $('.hero');
  let ticking = false;
  const onScroll = () => {
    const y = window.scrollY;
    header.classList.toggle('is-scrolled', y > 24);
    if (quickbar && hero) quickbar.classList.toggle('is-visible', y > hero.offsetHeight * 0.6);
    ticking = false;
  };
  window.addEventListener('scroll', () => { if (!ticking) { requestAnimationFrame(onScroll); ticking = true; } }, { passive: true });
  onScroll();

  /* ---------- Mobile menu ---------- */
  const burger = $('.burger');
  const menu = $('#mobile-menu');
  const setMenu = (open) => {
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menu.hidden = !open;
  };
  burger?.addEventListener('click', () => setMenu(menu.hidden));
  menu?.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !menu.hidden) { setMenu(false); burger.focus(); } });
  document.addEventListener('click', (e) => { if (!menu.hidden && !header.contains(e.target)) setMenu(false); });

  /* ---------- Nav: sliding pill + scrollspy ---------- */
  const nav = $('.nav');
  const pill = $('.nav__pill');
  const links = $$('.nav__link');
  let active = links[0];
  const movePill = (el) => {
    if (!el || !pill) return;
    pill.style.width = el.offsetWidth + 'px';
    pill.style.transform = `translateX(${el.offsetLeft}px)`;
    pill.classList.add('is-ready');
  };
  const setActive = (el) => {
    if (!el || el === active) return;
    active?.classList.remove('is-active');
    active = el;
    active.classList.add('is-active');
    movePill(active);
  };
  if (nav) {
    active.classList.add('is-active');
    requestAnimationFrame(() => movePill(active));
    document.fonts?.ready.then(() => movePill(active));
    links.forEach((l) => l.addEventListener('mouseenter', () => movePill(l)));
    nav.addEventListener('mouseleave', () => movePill(active));
    window.addEventListener('resize', () => movePill(active));

    const sections = links.map((l) => $(l.getAttribute('href') === '#top' ? '.hero' : l.getAttribute('href'))).filter(Boolean);
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          const idx = sections.indexOf(en.target);
          if (idx > -1) setActive(links[idx]);
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach((s) => spy.observe(s));
  }

  /* ---------- Scroll reveal ---------- */
  const revealEls = $$('[data-reveal]');
  if ('IntersectionObserver' in window && !reduceMotion) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-in'));
  }

  /* ---------- Count-up numbers ---------- */
  const counters = $$('[data-count]');
  const countUp = (el) => {
    const end = parseInt(el.dataset.count, 10);
    if (reduceMotion) { el.textContent = end; return; }
    const dur = 1600; const t0 = performance.now();
    const step = (t) => {
      const p = Math.min((t - t0) / dur, 1);
      el.textContent = Math.round(end * (1 - Math.pow(1 - p, 4)));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const cio = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { countUp(en.target); cio.unobserve(en.target); } });
  }, { threshold: 0.6 });
  counters.forEach((c) => { c.textContent = '0'; cio.observe(c); });

  /* ---------- Services accordion ---------- */
  $$('[data-acc]').forEach((acc) => {
    const items = $$('.acc__item', acc);
    items.forEach((item) => {
      const btn = $('.acc__btn', item);
      btn.addEventListener('click', () => {
        const willOpen = !item.classList.contains('is-open');
        items.forEach((i) => { i.classList.remove('is-open'); $('.acc__btn', i).setAttribute('aria-expanded', 'false'); });
        if (willOpen) {
          item.classList.add('is-open');
          btn.setAttribute('aria-expanded', 'true');
          // keep the opened item in view on small screens
          if (window.innerWidth < 960) {
            setTimeout(() => {
              const top = item.getBoundingClientRect().top;
              if (top < 80 || top > window.innerHeight * 0.6) item.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
            }, 350);
          }
        }
      });
    });
  });

  /* ---------- FAQ: smooth open/close + one at a time ---------- */
  const faqs = $$('.faq__item');
  faqs.forEach((d) => {
    const summary = $('summary', d);
    const body = $('.faq__body', d);
    summary.addEventListener('click', (e) => {
      if (reduceMotion || !body.animate) return;
      e.preventDefault();
      if (d.open) {
        const h = body.offsetHeight;
        body.animate([{ height: h + 'px', opacity: 1 }, { height: '0px', opacity: 0 }], { duration: 320, easing: 'cubic-bezier(.22,1,.36,1)' })
          .onfinish = () => { d.open = false; };
      } else {
        faqs.forEach((o) => { if (o !== d && o.open) o.open = false; });
        d.open = true;
        const h = body.offsetHeight;
        body.animate([{ height: '0px', opacity: 0 }, { height: h + 'px', opacity: 1 }], { duration: 420, easing: 'cubic-bezier(.22,1,.36,1)' });
      }
    });
  });

  /* ---------- "Get an estimate for X" links pre-select the service ---------- */
  const form = $('.form');
  const serviceSelect = form?.elements.service;
  $$('[data-service]').forEach((a) => a.addEventListener('click', () => {
    if (!serviceSelect) return;
    const opt = [...serviceSelect.options].find((o) => o.text === a.dataset.service);
    if (opt) serviceSelect.value = opt.value || opt.text;
  }));

  /* ---------- Estimate form ---------- */
  if (form) {
    const note = $('.form__note', form);
    const defaultNote = note.textContent;
    const setNote = (msg, cls) => { note.textContent = msg; note.className = 'form__note' + (cls ? ' ' + cls : ''); };

    form.addEventListener('input', (e) => e.target.closest('.field')?.classList.remove('is-invalid'));

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (form.elements._gotcha.value) return; // bot
      const required = ['name', 'phone', 'service'];
      let firstBad = null;
      required.forEach((n) => {
        const el = form.elements[n];
        const bad = !el.value.trim() || (n === 'phone' && el.value.replace(/\D/g, '').length < 10);
        el.closest('.field').classList.toggle('is-invalid', bad);
        if (bad && !firstBad) firstBad = el;
      });
      if (firstBad) { setNote('Please add your name, a valid phone number and the service you need.', 'is-error'); firstBad.focus(); return; }

      const data = Object.fromEntries(new FormData(form));
      delete data._gotcha;
      const endpoint = form.dataset.endpoint?.trim();
      const btn = $('button[type="submit"]', form);

      if (endpoint) {
        btn.disabled = true; setNote('Sending…');
        try {
          const res = await fetch(endpoint, { method: 'POST', headers: { Accept: 'application/json', 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
          if (!res.ok) throw new Error(res.status);
          form.reset();
          setNote('Thanks! Your request was sent. We\'ll be in touch shortly.', 'is-success');
        } catch {
          setNote('Something went wrong. Please call or text (815) 830-2569.', 'is-error');
        } finally { btn.disabled = false; }
        return;
      }

      // No endpoint yet → open a pre-written text message
      const msg = `Hi G.K Construction, I'd like a free estimate.\nName: ${data.name}\nPhone: ${data.phone}` +
        (data.email ? `\nEmail: ${data.email}` : '') + (data.zip ? `\nZIP: ${data.zip}` : '') +
        `\nService: ${data.service}` + (data.message ? `\nDetails: ${data.message}` : '');
      const isApple = /iPhone|iPad|Macintosh/.test(navigator.userAgent);
      window.location.href = `sms:${MAIN_PHONE}${isApple ? '&' : '?'}body=${encodeURIComponent(msg)}`;
      setNote('Your messages app should open with everything filled in. If it doesn\'t, call or text (815) 830-2569.', 'is-success');
      setTimeout(() => setNote(defaultNote), 12000);
    });
  }

  /* ---------- Back to top / Home links ---------- */
  $$('a[href="#top"]').forEach((a) => a.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    history.replaceState(null, '', location.pathname + location.search);
  }));

  /* ---------- Footer year ---------- */
  $$('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });
})();
