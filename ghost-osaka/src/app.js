/* GHOST OSAKA — redesign. Vanilla JS + GSAP/ScrollTrigger + Lenis. */
(() => {
  'use strict';
  const I = window.GHOST_I18N, D = window.GHOST_DATA;
  const LANGS = ['ja', 'en', 'ko', 'pt', 'zh-hans', 'zh-hant'];
  const SITE = 'https://www.ghostosaka.com';
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const get = (o, p) => p.split('.').reduce((a, k) => (a == null ? a : a[k]), o);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const yen = n => '¥' + n.toLocaleString('ja-JP');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const hasGsap = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';
  if (reduced) document.documentElement.classList.add('reduced');
  if (hasGsap) { gsap.registerPlugin(ScrollTrigger); ScrollTrigger.config({ ignoreMobileResize: true }); }

  // Media ship with the page (media/img/*.webp, media/vid/*.mp4), named after the club's originals.
  const base = p => p.split('/').pop().replace(/\.[0-9a-f]{10}\.(jpg|webp|mp4)$/, '');
  const raw = p => (p.endsWith('.mp4') ? 'media/vid/' + base(p) + '.mp4' : 'media/img/' + base(p) + '.webp');
  const opt = p => raw(p);
  const imgTag = (p, w, alt = '', extra = '') =>
    `<img src="${opt(p, w)}" data-raw="${raw(p)}" alt="${esc(alt)}" loading="lazy" decoding="async" ${extra}>`;
  document.addEventListener('error', e => {
    const t = e.target;
    if (t.tagName === 'IMG' && t.dataset.raw && t.src !== t.dataset.raw) t.src = t.dataset.raw;
  }, true);

  /* ------------------------------------------------------------ media data */
  const REELS = [
    { k: 'GHOST OSAKA', t: 'REOPENING WEEKEND', img: 'images/instagram/04-reopening-weekend.88e554861d.jpg', v: 'videos/instagram/reel-reopening-weekend.2697aaa6d7.mp4' },
    { k: 'GHOST OSAKA', t: 'DJ J-STAR', img: 'images/instagram/07-dj-jstar.b7d59a0895.jpg', v: 'videos/instagram/reel-dj-jstar.330a7b5271.mp4' },
    { k: 'GHOST ARCHIVE', t: 'RAE SREMMURD', img: 'images/reels/archive-poster.0ebf1849bf.jpg' },
    { k: 'KEHLANI', t: 'AFTER HOURS', img: 'images/reels/kehlani-poster.daa80a96c3.jpg', v: 'videos/videos/ghost-kelahni-masterv2.6af14c5bad.mp4' },
    { k: 'GHOST OSAKA', t: 'QUAVO', img: 'images/reels/quavo-poster.68c49385e4.jpg', v: 'videos/videos/ghost-quavo-after.bca2ed655a.mp4' },
    { k: 'GHOST OSAKA', t: 'GRAVITY', img: 'images/instagram/02-ghost-gravity.0426f63683.jpg', v: 'videos/instagram/reel-gravity.f059bd36d2.mp4' },
    { k: 'GHOST 3.0', t: 'SPACE DESIGN', img: 'images/instagram/03-space-design.bc4406d9d5.jpg', v: 'videos/instagram/reel-grand-reopening.7e59aac60f.mp4' }
  ];
  const G = p => ({ img: 'images/' + p });
  const GV = (v, img) => ({ v: 'videos/' + v, img: 'images/' + img });
  const GALLERY = [
    G('main-floor/event-sparkler-stage-wide-10.8ac506e784.jpg'),
    GV('videos/gallery-hero-montage-square.860c344d03.mp4', 'videos/gallery-hero-montage-square-poster.f1a21a1549.jpg'),
    G('main-floor/dj-mic-crowd-portrait-09.77eb480bbe.jpg'),
    G('vip-seats/vip-lounge-sofa-wide-02.e1f8f68499.jpg'),
    G('main-floor/event-blue-ring-crowd-32.33b2411da8.jpg'),
    GV('instagram/reel-dj-jstar.330a7b5271.mp4', 'instagram/07-dj-jstar.b7d59a0895.jpg'),
    G('bottle-service/champagne-sparkler-crowd-12.db82a89a67.jpg'),
    G('main-floor/event-gravity-ring-hands-wide-02.a3fccc72fa.jpg'),
    G('artwork/event-queen-king-mural-wide-07.2bb1bccbd9.jpg'),
    G('main-floor/event-orange-smoke-crowd-35.bbb07e2b1c.jpg'),
    GV('videos/ghost-quavo-after.bca2ed655a.mp4', 'reels/quavo-poster.68c49385e4.jpg'),
    G('drinks/cocktail-glasses-09.17f31a3551.jpg'),
    G('main-floor/dance-floor-wide-05.f77c665c79.jpg'),
    G('people/event-party-group-pink-wall-10.976e0b28f7.jpg'),
    G('main-floor/event-red-ring-crowd-wide-30.5141b5405d.jpg'),
    GV('instagram/reel-gravity.f059bd36d2.mp4', 'instagram/02-ghost-gravity.0426f63683.jpg'),
    G('bar/led-bar-room-wide-04.362903f80f.jpg'),
    G('main-floor/dj-booth-crowd-wide-13.32d250d6d7.jpg'),
    G('vip-seats/vip-seat-ghost-wall-20.2525a84d0c.jpg'),
    G('main-floor/event-sparkler-crowd-wide-09.0274d1a14d.jpg'),
    GV('videos/ghost-kelahni-masterv2.6af14c5bad.mp4', 'reels/kehlani-poster.daa80a96c3.jpg'),
    G('dj.116d2033cb.jpg'),
    G('bottle-service/champagne-group-service-11.9f0ee5c4c2.jpg'),
    G('main-floor/event-dj-saved-crowd-wide-19.bd6d879048.jpg'),
    G('main-floor/dj-booth-front-wide-07.05726bdd84.jpg'),
    GV('instagram/reel-reopening-weekend.2697aaa6d7.mp4', 'instagram/04-reopening-weekend.88e554861d.jpg'),
    G('vip-seats/vip-lounge-wide-31.0205c2f13d.jpg'),
    G('main-floor/event-low-angle-ring-crowd-27.9d33568b0f.jpg'),
    G('jss-2942.8fb9765618.jpg'),
    G('instagram/08-ghost-returns.9578021845.jpg')
  ];
  const GALLERY_FIRST = 14;
  const SCHEDULE = {
    0: 'sunday.be9bc17872.jpg', 1: 'monday.8885b963b0.jpg', 2: 'tuesday.44f027c86b.jpg', 3: 'wednesday.ad14a1a7f6.jpg',
    4: 'thursday.ff1f50ca0f.jpg', 5: 'friday.6e11c3edcf.jpg', 6: 'saturday.b464adde13.jpg'
  };
  const FLYERS = { 26: 'tickets-dec2026/dec-26.fd7f173062.jpg', 27: 'tickets-dec2026/dec-27.93052ea1b3.webp', 30: 'tickets-dec2026/dec-30.e625d775d5.jpg' };
  const EVENT_DAYS = [18, 19, 20, 23, 24, 25, 26, 27, 28, 29, 30, 31].map(d => new Date(2026, 11, d));
  const TIERS = [
    { id: 'royal', name: 'Royal', price: 100000, tables: ['01'], img: 'images/vip-seats/vip-lounge-sofa-wide-02.e1f8f68499.jpg' },
    { id: 'prime', name: 'Prime', price: 80000, tables: ['02'], img: 'images/vip-seats/vip-seat-ghost-wall-20.2525a84d0c.jpg' },
    { id: 'regular', name: 'Regular', price: 60000, tables: ['03', '04'], img: 'images/vip-seats/vip-lounge-wide-31.0205c2f13d.jpg' },
    { id: 'floor', name: 'Floor', price: 50000, tables: ['05', '06', '07', '08'], img: 'images/bottle-service/champagne-group-service-11.9f0ee5c4c2.jpg' }
  ];
  const TABLE_POS = {
    '01': [60, 30, 150, 62], '02': [430, 30, 150, 62], '03': [28, 140, 110, 56], '04': [502, 140, 110, 56],
    '05': [28, 228, 110, 50], '06': [502, 228, 110, 50], '07': [60, 310, 140, 46], '08': [440, 310, 140, 46]
  };
  const FAQ_CAT = [0, 0, 0, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3];
  const WA = 'https://wa.me/message/OCG5LJQZEBKWG1';

  /* ------------------------------------------------------------ language */
  const pickLang = () => {
    const h = (location.hash || '').slice(1).toLowerCase();
    if (LANGS.includes(h)) return h;
    let q = null; try { q = new URLSearchParams(location.search).get('lang'); } catch (e) {}
    if (q && LANGS.includes(q.toLowerCase())) return q.toLowerCase();
    try { const s = localStorage.getItem('ghost-lang'); if (s && LANGS.includes(s)) return s; } catch (e) {}
    return 'ja';
  };
  let lang = pickLang();
  let T = I[lang];
  const siteUrl = (path) => SITE + path + (lang === 'ja' ? '' : '?lang=' + lang);

  const state = { date: 0, qty: [0, 1, 0, 0, 0], table: null, faqCat: -1, galleryAll: false, tab: 0 };

  function applyStatic() {
    const h = document.documentElement;
    h.lang = T.htmlLang;
    const f = $('#font-cjk');
    const href = T.font ? `https://fonts.googleapis.com/css2?family=${T.font}:wght@400;500;700&display=swap` : '';
    if (f && href && f.getAttribute('href') !== href) f.setAttribute('href', href);
    $$('[data-i18n]').forEach(el => { const v = get(T, el.dataset.i18n); if (typeof v === 'string') el.textContent = v; });
    $$('[data-i18n-t]').forEach(el => { const v = get(T, el.dataset.i18nT); if (typeof v === 'string') { el.textContent = v; el.dataset.t = v; } });
    $$('[data-i18n-svg]').forEach(el => { const v = get(T, el.dataset.i18nSvg); if (typeof v === 'string') el.textContent = v; });
    $$('.btn__label b[data-t]:not([data-i18n-t])').forEach(b => { b.dataset.t = b.textContent; });
    $$('[data-ext="book"]').forEach(a => a.href = siteUrl('/book-a-table'));
    $('#tkHours').textContent = T.tickets.hours;
  }

  function renderLangMenus() {
    $('.lang__cur').textContent = T.short;
    $('.lang__menu').innerHTML = LANGS.map(l => `<button type="button" role="menuitem" data-lang="${l}" aria-current="${l === lang}">${I[l].langName}<span>${I[l].short}</span></button>`).join('');
    $('#footLangs').innerHTML = LANGS.map(l => `<button type="button" data-lang="${l}" aria-current="${l === lang}" title="${I[l].langName}">${I[l].short}</button>`).join('');
  }

  function renderMarquees() {
    $$('.marquee').forEach((m, i) => {
      const text = T.marquee[i];
      const item = `<div class="marquee__item"><span>${esc(text)}</span><svg><use href="#i-star"/></svg></div>`;
      const half = item.repeat(4);
      m.querySelector('.marquee__track').innerHTML = `<div style="display:flex">${half}</div><div style="display:flex">${half}</div>`;
    });
  }

  function splitWords(text) {
    const cjk = /[\u3000-\u9fff\uac00-\ud7af\uff00-\uffef]/.test(text) && T.htmlLang !== 'en' && T.htmlLang !== 'pt';
    if (cjk && lang !== 'ko') return Array.from(text).map(c => `<span class="w">${esc(c)}</span>`).join('');
    return text.split(/(\s+)/).map(w => (/^\s+$/.test(w) ? w : `<span class="w">${esc(w)}</span>`)).join('');
  }
  function renderAbout() { $('#aboutBody').innerHTML = splitWords(T.about.body); }

  /* ------------------------------------------------------------ reels */
  function renderReels() {
    $('#reelsTrack').innerHTML = REELS.map((r, i) => `
      <article class="reel" data-cursor="play" data-i="${i}">
        ${imgTag(r.img, 828, r.t)}
        ${r.v ? `<video muted loop playsinline preload="none" data-src="${raw(r.v)}"></video>` : ''}
        <div class="reel__bar"><i></i></div>
        <div class="reel__top"><span>${String(i + 1).padStart(2, '0')} / ${String(REELS.length).padStart(2, '0')}</span><span class="reel__ig"><svg><use href="#i-ig"/></svg></span></div>
        <div class="reel__info"><div class="reel__kicker">${esc(r.k)}</div><h3 class="reel__title">${esc(r.t)}</h3></div>
        ${r.v ? `<button class="reel__sound" type="button" aria-label="Sound"><svg><use href="#i-mute"/></svg></button>` : ''}
      </article>`).join('') + `
      <a class="reel" href="https://www.instagram.com/ghostosaka/" target="_blank" rel="noopener" style="display:grid;place-items:center;background:var(--grad);color:#14060c" data-cursor="view">
        <div style="text-align:center;padding:24px;position:relative;z-index:2"><svg style="width:40px;height:40px"><use href="#i-ig"/></svg><div class="reel__title" style="margin-top:14px">@ghostosaka</div><div style="margin-top:8px;font-weight:800;font-size:12px;letter-spacing:.16em" data-i18n="reels.follow">${esc(T.reels.follow)}</div></div>
      </a>`;
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => {
        const card = en.target, v = card.querySelector('video');
        if (!v) return;
        if (en.isIntersecting && en.intersectionRatio > .55) {
          if (!v.src) v.src = v.dataset.src;
          v.play().then(() => card.classList.add('is-playing')).catch(() => {});
        } else { v.pause(); }
      });
    }, { threshold: [0, .55, .8] });
    $$('#reelsTrack .reel').forEach(card => {
      const v = card.querySelector('video');
      if (!v) return;
      io.observe(card);
      const bar = card.querySelector('.reel__bar i');
      v.addEventListener('timeupdate', () => { if (v.duration) bar.style.width = (v.currentTime / v.duration * 100) + '%'; });
      const snd = card.querySelector('.reel__sound');
      const toggle = (e) => {
        e && e.preventDefault();
        if (!v.src) v.src = v.dataset.src;
        const unmute = v.muted;
        $$('#reelsTrack video').forEach(o => { if (o !== v) { o.muted = true; const b = o.closest('.reel').querySelector('.reel__sound use'); b && b.setAttribute('href', '#i-mute'); } });
        v.muted = !unmute ? true : false;
        snd.querySelector('use').setAttribute('href', v.muted ? '#i-mute' : '#i-sound');
        v.play().then(() => card.classList.add('is-playing')).catch(() => {});
      };
      snd.addEventListener('click', e => { e.stopPropagation(); toggle(e); });
      card.addEventListener('click', () => toggle());
    });
  }

  /* ------------------------------------------------------------ gallery + lightbox */
  function renderGallery() {
    $('#masonry').innerHTML = GALLERY.map((g, i) => `
      <button type="button" class="tile${i >= GALLERY_FIRST && !state.galleryAll ? ' is-hidden' : ''}" data-i="${i}" data-cursor="view" aria-label="GHOST OSAKA ${i + 1}">
        ${g.v ? `<video muted loop playsinline preload="none" poster="${raw(g.img)}" data-src="${raw(g.v)}"></video><span class="tile__dur"><svg><use href="#i-play"/></svg><span>VIDEO</span></span>`
              : imgTag(g.img, 640, 'GHOST OSAKA')}
      </button>`).join('');
    $$('#masonry img').forEach(img => img.addEventListener('load', refreshSoon, { once: true }));
    // video tiles: load metadata when near the viewport, preview on hover (desktop)
    const io = new IntersectionObserver(es => es.forEach(en => {
      const v = en.target.querySelector('video');
      if (en.isIntersecting && v && !v.src) {
        v.preload = 'metadata'; v.src = v.dataset.src;
        v.addEventListener('loadedmetadata', () => {
          const s = Math.round(v.duration || 0);
          en.target.querySelector('.tile__dur span').textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
          refreshSoon();
        }, { once: true });
      }
    }), { rootMargin: '300px' });
    $$('#masonry .tile').forEach(t => {
      if (t.querySelector('video')) io.observe(t);
      if (fine) {
        t.addEventListener('mouseenter', () => { const v = t.querySelector('video'); v && v.src && v.play().catch(() => {}); });
        t.addEventListener('mouseleave', () => { const v = t.querySelector('video'); v && v.pause(); });
      }
      t.addEventListener('click', () => openLightbox(+t.dataset.i));
    });
    $('.gallery__more').style.display = state.galleryAll ? 'none' : '';
  }
  $('#galleryMore').addEventListener('click', () => {
    state.galleryAll = true;
    const hidden = $$('#masonry .tile.is-hidden');
    hidden.forEach(t => t.classList.remove('is-hidden'));
    $('.gallery__more').style.display = 'none';
    if (hasGsap && !reduced) gsap.fromTo(hidden, { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: 1, ease: 'expo.out', stagger: .06 });
    refreshSoon();
  });

  let lbIndex = 0;
  const lb = $('#lightbox'), lbStage = $('#lbStage');
  const visibleGallery = () => GALLERY.map((g, i) => i).filter(i => state.galleryAll || i < GALLERY_FIRST);
  function showLb(i) {
    const list = visibleGallery();
    lbIndex = (i + list.length) % list.length;
    const g = GALLERY[list[lbIndex]];
    lbStage.innerHTML = g.v
      ? `<video src="${raw(g.v)}" poster="${raw(g.img)}" controls autoplay playsinline loop></video>`
      : `<img src="${opt(g.img, 1920)}" data-raw="${raw(g.img)}" alt="GHOST OSAKA">`;
    const el = lbStage.firstElementChild;
    requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('is-in')));
    $('#lbCount').textContent = `${String(lbIndex + 1).padStart(2, '0')} / ${String(list.length).padStart(2, '0')}`;
  }
  function openLightbox(i) {
    showLb(visibleGallery().indexOf(i));
    lb.classList.add('is-open'); lb.setAttribute('aria-hidden', 'false');
    lock(true);
    $('[data-lb="close"]').focus({ preventScroll: true });
  }
  function closeLightbox() {
    lb.classList.remove('is-open'); lb.setAttribute('aria-hidden', 'true');
    setTimeout(() => { lbStage.innerHTML = ''; }, 400);
    lock(false);
  }
  lb.addEventListener('click', e => {
    const a = e.target.closest('[data-lb]');
    if (a) { a.dataset.lb === 'close' ? closeLightbox() : showLb(lbIndex + (a.dataset.lb === 'next' ? 1 : -1)); }
    else if (e.target === lb || e.target === lbStage) closeLightbox();
  });
  let tx = null;
  lb.addEventListener('touchstart', e => { tx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', e => { if (tx == null) return; const dx = e.changedTouches[0].clientX - tx; if (Math.abs(dx) > 50) showLb(lbIndex + (dx < 0 ? 1 : -1)); tx = null; });

  /* ------------------------------------------------------------ VIP */
  const tierOf = n => TIERS.find(t => t.tables.includes(n));
  function renderVip() {
    $('#tables').innerHTML = Object.entries(TABLE_POS).map(([n, [x, y, w, h]]) => {
      const t = tierOf(n);
      return `<g class="t" data-n="${n}" tabindex="0" role="button" aria-label="${esc(T.vip.table.replace('{n}', n))} · ${t.name}">
        <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12"/>
        <text x="${x + w / 2}" y="${y + h / 2 + (h > 50 ? -2 : 1)}" text-anchor="middle">${n}</text>
        <text class="tier" x="${x + w / 2}" y="${y + h / 2 + (h > 50 ? 14 : 14)}" text-anchor="middle">${t.name.toUpperCase()}</text>
      </g>`;
    }).join('');
    $('#tiers').innerHTML = TIERS.map(t => `<button type="button" class="tierbtn" data-tier="${t.id}"><small>${esc(T.vip.table.replace('{n}', t.tables.length > 1 ? t.tables[0] + '-' + t.tables[t.tables.length - 1] : t.tables[0]))}</small><b>${t.name}</b><span>¥${t.price / 1000}k</span></button>`).join('');
    $$('#tables .t').forEach(g => {
      g.addEventListener('click', () => selectTable(g.dataset.n));
      g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); selectTable(g.dataset.n); } });
      g.addEventListener('mouseenter', () => highlightTier(tierOf(g.dataset.n).id));
      g.addEventListener('mouseleave', () => highlightTier(null));
    });
    $$('#tiers .tierbtn').forEach(b => {
      b.addEventListener('click', () => selectTable(TIERS.find(t => t.id === b.dataset.tier).tables[0]));
      b.addEventListener('mouseenter', () => highlightTier(b.dataset.tier));
      b.addEventListener('mouseleave', () => highlightTier(null));
    });
    renderPanel(true);
  }
  function highlightTier(id) {
    $$('#tables .t').forEach(g => g.classList.toggle('is-dim', !!id && tierOf(g.dataset.n).id !== id));
  }
  function selectTable(n) { state.table = n; renderPanel(); }
  function renderPanel(silent) {
    const n = state.table, p = $('#panel');
    $$('#tables .t').forEach(g => g.classList.toggle('is-sel', g.dataset.n === n));
    $$('#tiers .tierbtn').forEach(b => b.classList.toggle('is-on', !!n && tierOf(n).id === b.dataset.tier));
    if (!n) {
      p.innerHTML = `<div class="panel__img">${imgTag('images/vip-seats/vip-lounge-overview-wide-07.607d34b673.jpg', 1080)}</div>
        <div class="panel__empty"><span class="eyebrow">GRAND LOUNGE · VIP</span><h3 class="h-md" style="margin-top:16px">${esc(T.vip.pick)}</h3><p>${esc(T.vip.hint)}</p></div>
        <p class="panel__note">${esc(T.vip.card)}</p>`;
    } else {
      const t = tierOf(n);
      p.innerHTML = `<div class="panel__img">${imgTag(t.img, 1080)}</div>
        <span class="panel__tier">${t.name.toUpperCase()} · GRAND LOUNGE</span>
        <h3 class="panel__name">${esc(T.vip.table.replace('{n}', n))}</h3>
        <div class="panel__price"><div><small>${esc(T.vip.bottleOrder)}</small><b>¥${t.price / 1000}k</b></div><span class="chip"><i></i>${t.name}</span></div>
        <p class="panel__note">${esc(T.vip.card)}</p>
        <a class="btn btn--grad" href="${siteUrl('/book-a-table')}" target="_blank" rel="noopener"><span class="btn__label"><b data-t="${esc(T.vip.reserve)}">${esc(T.vip.reserve)}</b></span><svg class="arr"><use href="#i-arrow"/></svg></a>`;
    }
    if (!silent && hasGsap && !reduced) gsap.fromTo(p.children, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: .8, ease: 'expo.out', stagger: .05 });
  }

  /* ------------------------------------------------------------ tickets */
  function fmtDate(d, opts) { return new Intl.DateTimeFormat(T.locale, opts).format(d); }
  function renderTickets() {
    $('#dates').innerHTML = EVENT_DAYS.map((d, i) => {
      const day = d.getDate();
      const img = 'images/' + (FLYERS[day] ? FLYERS[day] : 'schedule/' + SCHEDULE[d.getDay()]);
      const sp = day === 30 ? T.tickets.special : day === 31 ? 'NYE' : '';
      const wd = fmtDate(d, { weekday: 'short' }).replace('.', '').toUpperCase();
      return `<button type="button" class="date${i === state.date ? ' is-sel' : ''}" data-i="${i}" aria-pressed="${i === state.date}">
        <div class="date__img">${imgTag(img, 640, '')}${sp ? `<span class="date__sp">${esc(sp)}</span>` : ''}<div class="date__d"><b>${day}</b><small>${esc(wd)} · ${esc(fmtDate(d, { month: 'short' }).toUpperCase())}</small></div></div>
        <div class="date__foot"><span class="live"><i></i>${esc(T.tickets.onSale)}</span><span>22:00</span></div>
      </button>`;
    }).join('');
    $$('#dates .date').forEach(b => b.addEventListener('click', () => {
      state.date = +b.dataset.i;
      $$('#dates .date').forEach(x => { x.classList.toggle('is-sel', x === b); x.setAttribute('aria-pressed', x === b); });
      updateSum();
    }));
    const n = D[lang].notes;
    $('#notes').innerHTML = `<b>2026.12</b><span>${esc(n[0])}</span><b>22:59</b><span>${esc(n[1])} ${esc(n[2])}</span>`;
    $('#ticketTypes').innerHTML = T.tickets.types.map((t, i) => `
      <div class="tt${state.qty[i] ? ' has-qty' : ''}" data-i="${i}">
        <div><h4 class="tt__name">${esc(t.name)}</h4><span class="tt__tag">${esc(t.tag)}</span></div>
        <div class="tt__price">${yen(t.price)}</div>
        <div class="tt__body"><div class="tt__desc">${t.desc.map(x => `<span>${esc(x)}</span>`).join('')}</div></div>
        <div class="step"><button type="button" data-d="-1" aria-label="−">−</button><output aria-live="polite">${state.qty[i]}</output><button type="button" data-d="1" aria-label="+">+</button></div>
      </div>`).join('');
    $$('#ticketTypes .tt').forEach(row => row.addEventListener('click', e => {
      const b = e.target.closest('button[data-d]'); if (!b) return;
      const i = +row.dataset.i, total = state.qty.reduce((a, c) => a + c, 0), d = +b.dataset.d;
      if (d > 0 && total >= 20) return;
      state.qty[i] = Math.max(0, state.qty[i] + d);
      row.querySelector('output').textContent = state.qty[i];
      row.classList.toggle('has-qty', state.qty[i] > 0);
      if (hasGsap && !reduced) gsap.fromTo(row.querySelector('output'), { scale: 1.6 }, { scale: 1, duration: .5, ease: 'back.out(3)' });
      updateSum();
    }));
    $('#condList').innerHTML = D[lang].cond.map(c => `<li>${esc(c)}</li>`).join('');
    updateSum();
  }
  let shownTotal = 0;
  function updateSum() {
    const total = state.qty.reduce((a, c, i) => a + c * T.tickets.types[i].price, 0);
    const count = state.qty.reduce((a, c) => a + c, 0);
    const d = EVENT_DAYS[state.date];
    $('#sumDate').textContent = fmtDate(d, { weekday: 'short', day: 'numeric', month: 'short' }).toUpperCase();
    $('#sumQty').textContent = ' · ' + T.tickets.unit(count);
    const co = $('#checkout');
    co.href = siteUrl('/tickets');
    co.setAttribute('aria-disabled', count === 0 ? 'true' : 'false');
    $$('#ticketTypes button[data-d="1"]').forEach(b => b.disabled = count >= 20);
    $$('#ticketTypes .tt').forEach((r, i) => r.querySelector('button[data-d="-1"]').disabled = state.qty[i] === 0);
    const el = $('#sumTotal');
    if (hasGsap && !reduced) {
      const o = { v: shownTotal };
      gsap.to(o, { v: total, duration: .6, ease: 'power3.out', onUpdate: () => { el.textContent = yen(Math.round(o.v)); } });
    } else el.textContent = yen(total);
    shownTotal = total;
  }

  /* ------------------------------------------------------------ FAQ */
  function renderFaq() {
    const F = T.faq, list = D[lang].faq;
    $('#faqBadges').innerHTML = F.badges.map(b => `<span class="chip"><i></i>${esc(b)}</span>`).join('');
    $('#stats').innerHTML = F.stats.map(([k, v]) => `<div class="stat"><small>${esc(k)}</small><b>${esc(v)}</b></div>`).join('');
    const counts = [0, 1, 2, 3].map(c => FAQ_CAT.filter(x => x === c).length);
    $('#faqNav').innerHTML = `<h4>${esc(F.index)}</h4>` +
      `<button type="button" class="fcat${state.faqCat === -1 ? ' is-on' : ''}" data-c="-1">${esc(F.all)}<span>${String(list.length).padStart(2, '0')}</span></button>` +
      F.cats.map((c, i) => `<button type="button" class="fcat${state.faqCat === i ? ' is-on' : ''}" data-c="${i}">${esc(c)}<span>${String(counts[i]).padStart(2, '0')}</span></button>`).join('');
    $('#faqList').innerHTML = list.map((qa, i) => `
      <div class="qa${i === 0 ? ' is-open' : ''}" data-c="${FAQ_CAT[i]}">
        <button type="button" class="qa__q" aria-expanded="${i === 0}" id="q${i}" aria-controls="a${i}">
          <span class="qa__n">${String(i + 1).padStart(2, '0')}</span><span class="qa__t">${esc(qa.q)}</span><span class="qa__i"><svg><use href="#i-plus"/></svg></span>
        </button>
        <div class="qa__a" id="a${i}" role="region" aria-labelledby="q${i}"><div>
          ${qa.a.map(p => `<p>${esc(p)}</p>`).join('')}
          ${i === 0 ? `<div class="qa__chips"><div class="no"><small>${esc(F.no[0])}</small>${esc(F.no[1])}</div><div><small>${esc(F.shop[0])}</small>${esc(F.shop[1])}</div></div>` : ''}
        </div></div>
      </div>`).join('');
    $$('#faqList .qa__q').forEach(b => b.addEventListener('click', () => {
      const qa = b.parentElement, open = !qa.classList.contains('is-open');
      qa.classList.toggle('is-open', open); b.setAttribute('aria-expanded', open);
      setTimeout(refreshSoon, 650);
    }));
    $$('#faqNav .fcat').forEach(b => b.addEventListener('click', () => { state.faqCat = +b.dataset.c; filterFaq(true); }));
    filterFaq(false);
  }
  function filterFaq(animate) {
    const c = state.faqCat;
    $$('#faqNav .fcat').forEach(b => b.classList.toggle('is-on', +b.dataset.c === c));
    const items = $$('#faqList .qa');
    let n = 0;
    items.forEach(q => { const show = c === -1 || +q.dataset.c === c; q.classList.toggle('is-hidden', !show); if (show) n++; });
    $('#faqCount').textContent = T.faq.count(n);
    if (animate && hasGsap && !reduced) gsap.fromTo(items.filter(q => !q.classList.contains('is-hidden')), { opacity: 0, y: 20 }, { opacity: 1, y: 0, stagger: .05, duration: .6, ease: 'expo.out' });
    refreshSoon();
  }

  /* ------------------------------------------------------------ access / contact / privacy */
  function renderAccess() {
    $('#info').innerHTML = T.access.rows.map(([k, v], i) => {
      const val = i === 2 ? `<a href="tel:+81662140545">${esc(v)}</a>` : esc(v);
      return `<div class="info__row"><dt>${esc(k)}</dt><dd>${val}</dd></div>`;
    }).join('');
  }
  function renderContact() {
    $('#f-pos').innerHTML = T.contact.positions.map(p => `<option>${esc(p)}</option>`).join('');
    setTab(state.tab, true);
  }
  function setTab(i, instant) {
    state.tab = i;
    const btns = $$('#tabs button'), pill = $('.tabs__pill'), b = btns[i];
    btns.forEach(x => x.classList.toggle('is-on', x === b));
    pill.style.transition = instant ? 'none' : '';
    pill.style.width = b.offsetWidth + 'px';
    pill.style.transform = `translateX(${b.offsetLeft - 5}px)`;
    $('#posField').classList.toggle('is-hidden', i !== 1);
  }
  $$('#tabs button').forEach(b => b.addEventListener('click', () => setTab(+b.dataset.tab)));
  $('#form').addEventListener('submit', e => {
    e.preventDefault();
    const f = e.currentTarget, bad = $$('[required]', f).filter(x => !x.value.trim() || (x.type === 'email' && !/^\S+@\S+\.\S+$/.test(x.value)));
    $$('.field', f).forEach(x => x.style.removeProperty('--bad'));
    if (bad.length) {
      bad.forEach(x => { x.style.borderColor = 'var(--pink)'; x.addEventListener('input', () => x.style.borderColor = '', { once: true }); });
      if (hasGsap) gsap.fromTo(bad.map(x => x.parentElement), { x: -8 }, { x: 0, duration: .5, ease: 'elastic.out(1,.3)' });
      bad[0].focus();
      return;
    }
    const C = T.contact, fd = new FormData(f);
    const kind = C.tabs[state.tab];
    const lines = [`${C.name}: ${fd.get('name')}`, `${C.email}: ${fd.get('email')}`, `${C.phone}: ${fd.get('phone') || '-'}`];
    if (state.tab === 1) lines.push(`${C.position}: ${fd.get('position')}`);
    lines.push('', fd.get('message'));
    location.href = `mailto:info@ghostosaka.com?subject=${encodeURIComponent('[GHOST OSAKA] ' + kind)}&body=${encodeURIComponent(lines.join('\n'))}`;
    toast(C.sent + ' · info@ghostosaka.com');
  });
  function toast(msg) {
    const t = $('#toast'); t.textContent = msg; t.classList.add('is-on');
    clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove('is-on'), 3800);
  }
  function renderQr() {
    if (typeof window.qrcode !== 'function') { $('#waQr').innerHTML = '<svg viewBox="0 0 24 24" style="color:#25d366"><use href="#i-wa"/></svg>'; return; }
    const q = qrcode(0, 'M'); q.addData(WA); q.make();
    $('#waQr').innerHTML = q.createSvgTag({ cellSize: 4, margin: 0, scalable: true });
  }
  function renderPrivacy() {
    const P = D[lang].privacy;
    $('#pp').innerHTML = `<span class="eyebrow">GHOST OSAKA</span>
      <h2>${P.title.slice(0, 2).map(esc).join('<br>')}</h2>
      <div class="pp__meta"><span>${esc(P.title[2])}</span><span>·</span><span>${esc(P.updated.join(' '))}</span></div>
      <p class="pp__intro">${esc(P.intro)}</p>
      ${P.sections.map(s => `<section><h3><span>${s.n}</span>${esc(s.t)}</h3><h4>${esc(s.s)}</h4>
        ${s.list ? `<ul>${s.list.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
        ${(s.p || []).map(x => `<p>${esc(x)}</p>`).join('')}
        ${s.contact ? `<p><a href="tel:+81662140545">${esc(s.contact[0])}</a> / <a href="https://www.instagram.com/ghostosaka/" target="_blank" rel="noopener">${esc(s.contact[1])}</a></p><p>${s.addr.map(esc).join('<br>')}</p>` : ''}
      </section>`).join('')}
      <p class="pp__tag grad-text">${esc(P.tagline)}</p>`;
  }
  const modal = $('#privacy');
  $('#openPrivacy').addEventListener('click', () => { modal.classList.add('is-open'); modal.setAttribute('aria-hidden', 'false'); lock(true); $('.modal__close', modal).focus({ preventScroll: true }); });
  modal.addEventListener('click', e => { if (e.target.closest('[data-close]')) closeModal(); });
  function closeModal() { modal.classList.remove('is-open'); modal.setAttribute('aria-hidden', 'true'); lock(false); }

  /* ------------------------------------------------------------ collapsibles */
  $$('#ye, #cond').forEach(box => {
    const b = $('.ye__btn', box);
    b.addEventListener('click', () => { const o = !box.classList.contains('is-open'); box.classList.toggle('is-open', o); b.setAttribute('aria-expanded', o); setTimeout(refreshSoon, 650); });
  });

  /* ------------------------------------------------------------ render all */
  function renderAll() {
    T = I[lang];
    applyStatic(); renderLangMenus(); renderMarquees(); renderAbout(); renderVip(); renderTickets(); renderFaq(); renderAccess(); renderContact(); renderPrivacy();
    const fr = $('#reelsTrack .reel:last-child [data-i18n]'); if (fr) fr.textContent = T.reels.follow;
  }
  function setLang(l) {
    if (!LANGS.includes(l) || l === lang) { closeLang(); return; }
    lang = l;
    try { localStorage.setItem('ghost-lang', l); } catch (e) {}
    try { history.replaceState(null, '', l === 'ja' ? location.pathname + location.search : '#' + l); } catch (e) {}
    const go = () => { renderAll(); initDynamic(); closeLang(); if (document.fonts) document.fonts.ready.then(refreshSoon); };
    if (hasGsap && !reduced) {
      gsap.to('#main, .footer', { opacity: 0, duration: .25, onComplete: () => { go(); gsap.to('#main, .footer', { opacity: 1, duration: .5 }); } });
    } else go();
  }
  document.addEventListener('click', e => { const b = e.target.closest('[data-lang]'); if (b) setLang(b.dataset.lang); });
  const langBox = $('#lang');
  $('.lang__btn').addEventListener('click', e => { e.stopPropagation(); const o = !langBox.classList.contains('is-open'); langBox.classList.toggle('is-open', o); $('.lang__btn').setAttribute('aria-expanded', o); });
  function closeLang() { langBox.classList.remove('is-open'); $('.lang__btn').setAttribute('aria-expanded', 'false'); }
  document.addEventListener('click', e => { if (!e.target.closest('#lang')) closeLang(); });

  /* ------------------------------------------------------------ scrolling */
  let lenis = null;
  if (!reduced && typeof window.Lenis === 'function') {
    lenis = new Lenis({ lerp: 0.095, smoothWheel: true, wheelMultiplier: 1, touchMultiplier: 1.4 });
    if (hasGsap) {
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(t => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
    } else {
      const raf = t => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf);
    }
  }
  let lockCount = 0;
  function lock(on) {
    lockCount = Math.max(0, lockCount + (on ? 1 : -1));
    const l = lockCount > 0;
    document.body.classList.toggle('is-locked', l);
    if (lenis) l ? lenis.stop() : lenis.start();
  }
  function scrollToId(id) {
    const el = document.getElementById(id); if (!el) return;
    if (lenis) lenis.scrollTo(el, { duration: 1.6, easing: t => 1 - Math.pow(1 - t, 4) });
    else el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
  }
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]'); if (!a) return;
    const id = a.getAttribute('href').slice(1); if (!id) return;
    e.preventDefault();
    if (document.documentElement.classList.contains('menu-open')) toggleMenu(false);
    scrollToId(id);
  });
  let refreshT;
  function refreshSoon() { if (!hasGsap) return; clearTimeout(refreshT); refreshT = setTimeout(() => ScrollTrigger.refresh(), 200); }

  /* nav: solid / hide on scroll / active section */
  const nav = $('#nav');
  let lastY = 0;
  const onScroll = y => {
    nav.classList.toggle('is-solid', y > 40);
    const menuOpen = document.documentElement.classList.contains('menu-open');
    nav.classList.toggle('is-hidden', !menuOpen && y > 400 && y > lastY + 2);
    if (y < lastY - 2) nav.classList.remove('is-hidden');
    lastY = y;
  };
  if (lenis) lenis.on('scroll', ({ scroll }) => onScroll(scroll)); else addEventListener('scroll', () => onScroll(scrollY), { passive: true });
  const pill = $('.nav__pill');
  function setActive(id) {
    $$('.nav__links a').forEach(a => {
      const on = a.getAttribute('href') === '#' + id;
      a.classList.toggle('is-active', on);
      if (on) { pill.style.opacity = 1; pill.style.width = a.offsetWidth + 'px'; pill.style.transform = `translateX(${a.offsetLeft}px)`; }
    });
  }
  const SECTION_MAP = { home: 'home', about: 'about', lounge: 'about', reels: 'about', gallery: 'gallery', vip: 'tickets', tickets: 'tickets', faq: 'faq', access: 'access', contact: 'contact' };

  /* mobile menu */
  function toggleMenu(open) {
    const h = document.documentElement;
    open = open ?? !h.classList.contains('menu-open');
    h.classList.toggle('menu-open', open);
    $('#burger').setAttribute('aria-expanded', open);
    $('#menu').setAttribute('aria-hidden', !open);
    $$('.menu__links a').forEach((a, i) => { a.querySelector('span').style.transitionDelay = open ? (0.15 + i * 0.05) + 's' : '0s'; a.querySelector('small').style.transitionDelay = open ? (0.2 + i * 0.05) + 's' : '0s'; });
    lock(open);
    if (open) nav.classList.remove('is-hidden');
  }
  $('#burger').addEventListener('click', () => toggleMenu());

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      if (lb.classList.contains('is-open')) closeLightbox();
      else if (modal.classList.contains('is-open')) closeModal();
      else if (document.documentElement.classList.contains('menu-open')) toggleMenu(false);
      closeLang();
    }
    if (lb.classList.contains('is-open')) { if (e.key === 'ArrowRight') showLb(lbIndex + 1); if (e.key === 'ArrowLeft') showLb(lbIndex - 1); }
  });

  /* drag-to-scroll for the date strip (desktop) */
  (() => {
    const s = $('#dates'); let down = false, sx = 0, sl = 0, moved = false;
    s.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; down = true; moved = false; sx = e.clientX; sl = s.scrollLeft; });
    addEventListener('pointerup', () => { down = false; s.style.scrollSnapType = ''; });
    s.addEventListener('pointermove', e => { if (!down) return; const dx = e.clientX - sx; if (Math.abs(dx) > 4) { moved = true; s.style.scrollSnapType = 'none'; } s.scrollLeft = sl - dx; });
    s.addEventListener('click', e => { if (moved) { e.stopPropagation(); e.preventDefault(); moved = false; } }, true);
  })();

  /* ------------------------------------------------------------ cursor + magnetic */
  if (fine && hasGsap && !reduced) {
    const c = $('.cursor'), d = $('.cursor-dot');
    const cx = gsap.quickTo(c, 'x', { duration: .45, ease: 'power3' }), cy = gsap.quickTo(c, 'y', { duration: .45, ease: 'power3' });
    const dx = gsap.quickTo(d, 'x', { duration: .08 }), dy = gsap.quickTo(d, 'y', { duration: .08 });
    addEventListener('pointermove', e => { document.body.classList.add('has-cursor'); cx(e.clientX); cy(e.clientY); dx(e.clientX); dy(e.clientY); });
    document.addEventListener('pointerleave', () => document.body.classList.remove('has-cursor'));
    document.addEventListener('pointerover', e => {
      const v = e.target.closest('[data-cursor]'), h = e.target.closest('a,button,[role="button"],input,textarea,select,label');
      c.classList.toggle('is-view', !!v);
      c.classList.toggle('is-hover', !v && !!h);
      c.firstElementChild.textContent = v ? (v.dataset.cursor === 'play' ? 'PLAY' : 'VIEW') : '';
    });
    $$('[data-magnetic]').forEach(el => {
      const xTo = gsap.quickTo(el, 'x', { duration: .6, ease: 'elastic.out(1,.4)' }), yTo = gsap.quickTo(el, 'y', { duration: .6, ease: 'elastic.out(1,.4)' });
      el.addEventListener('pointermove', e => { const r = el.getBoundingClientRect(); xTo((e.clientX - r.left - r.width / 2) * .28); yTo((e.clientY - r.top - r.height / 2) * .38); });
      el.addEventListener('pointerleave', () => { xTo(0); yTo(0); });
    });
    const hero = $('.hero');
    hero.addEventListener('pointermove', e => { const r = hero.getBoundingClientRect(); hero.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100) + '%'); hero.style.setProperty('--my', ((e.clientY - r.top) / r.height * 100) + '%'); });
  }

  /* ------------------------------------------------------------ animations */
  const mm = hasGsap ? gsap.matchMedia() : null;
  let dynTriggers = [];
  function initDynamic() {
    if (!hasGsap || reduced) { $$('.about__body .w').forEach(w => w.style.opacity = 1); return; }
    dynTriggers.forEach(t => t.kill()); dynTriggers = [];
    // about paragraph: words light up as you scroll
    const words = $$('.about__body .w');
    const tw = gsap.to(words, { opacity: 1, ease: 'none', stagger: .1, scrollTrigger: { trigger: '#aboutBody', start: 'top 80%', end: 'bottom 45%', scrub: .6 } });
    dynTriggers.push(tw.scrollTrigger);
    // marquees: constant loop that speeds up with scroll velocity
    $$('.marquee').forEach(m => {
      const dir = +m.dataset.marquee, track = m.querySelector('.marquee__track');
      gsap.killTweensOf(track);
      const loop = gsap.fromTo(track, { xPercent: dir > 0 ? 0 : -50 }, { xPercent: dir > 0 ? -50 : 0, duration: 38, ease: 'none', repeat: -1 });
      const st = ScrollTrigger.create({ trigger: m, start: 'top bottom', end: 'bottom top', onUpdate: self => {
        const v = Math.min(Math.abs(self.getVelocity()) / 260, 6);
        gsap.to(loop, { timeScale: 1 + v, duration: .2, overwrite: true, onComplete: () => gsap.to(loop, { timeScale: 1, duration: 1.2 }) });
      } });
      dynTriggers.push(st);
    });
    refreshSoon();
  }

  function initAnimations() {
    if (!hasGsap || reduced) {
      $$('[data-reveal]').forEach(el => { el.style.opacity = 1; el.style.transform = 'none'; });
      $$('.line > span').forEach(el => el.style.transform = 'none');
      $('#yearTo').textContent = '2026';
      return;
    }
    // split-line headings
    $$('[data-split-lines]').forEach(h => {
      gsap.to($$('.line > span', h), { yPercent: 0, y: 0, duration: 1.3, ease: 'expo.out', stagger: .1, scrollTrigger: { trigger: h, start: 'top 85%' } });
    });
    gsap.set('.line > span', { yPercent: 105 });
    // generic reveals
    ScrollTrigger.batch('[data-reveal]', {
      start: 'top 88%',
      onEnter: els => gsap.to(els, { opacity: 1, y: 0, duration: 1.2, ease: 'expo.out', stagger: .08, overwrite: true })
    });
    // progress bar
    gsap.to('.progress', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: .3 } });
    // hero scroll-out: video frames into a rounded card, title lifts
    gsap.timeline({ scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } })
      .to('.hero__media', { clipPath: 'inset(6% 4% 10% 4% round 28px)', scale: .94, ease: 'none' }, 0)
      .to('.hero__title', { yPercent: -40, opacity: .2, ease: 'none' }, 0)
      .to('.hero__bottom, .hero__kicker', { y: -80, opacity: 0, ease: 'none' }, 0);
    // about image parallax + year counter
    $$('[data-parallax]').forEach(img => gsap.fromTo(img, { yPercent: -(+img.dataset.parallax) / 2 }, { yPercent: +img.dataset.parallax / 2, ease: 'none', scrollTrigger: { trigger: img.parentElement, scrub: true } }));
    gsap.fromTo('.about__float', { y: 120, rotate: 6 }, { y: -40, rotate: -3, ease: 'none', scrollTrigger: { trigger: '.about__media', scrub: true } });
    const yr = { v: 2014 };
    gsap.timeline({ scrollTrigger: { trigger: '.years', start: 'top 85%', end: 'top 45%', scrub: .5 } })
      .to('.years__bar i', { scaleX: 1, ease: 'none' }, 0)
      .to(yr, { v: 2026, ease: 'none', onUpdate: () => { $('#yearTo').textContent = Math.round(yr.v); } }, 0);
    gsap.fromTo('.never', { xPercent: 0 }, { xPercent: -35, ease: 'none', scrollTrigger: { trigger: '.never', scrub: true, start: 'top bottom', end: 'bottom top' } });

    mm.add({ desk: '(min-width: 901px)', mob: '(max-width: 900px)' }, ctx => {
      const { desk } = ctx.conditions;
      // Grand Lounge: image opens up to full screen while pinned
      gsap.timeline({ scrollTrigger: { trigger: '.lounge', start: 'top top', end: '+=120%', scrub: true, pin: true } })
        .fromTo('.lounge__media', { clipPath: desk ? 'inset(18% 22% 18% 22% round 28px)' : 'inset(14% 8% 14% 8% round 22px)' }, { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none' }, 0)
        .fromTo('.lounge__media img', { scale: 1.25 }, { scale: 1, ease: 'none' }, 0)
        .fromTo('.lounge__title .line > span', { yPercent: 105 }, { yPercent: 0, stagger: .08, ease: 'none', duration: .5 }, .25);
      // Reels: horizontal scroll on desktop, native swipe on mobile
      if (desk) {
        const track = $('#reelsTrack');
        const dist = () => Math.max(0, track.scrollWidth - innerWidth);
        gsap.to(track, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: '.reels', start: 'top top', end: () => '+=' + dist(), scrub: .8, pin: true, invalidateOnRefresh: true } });
      }
      return () => {};
    });

    // gallery tiles drift in
    ScrollTrigger.batch('#masonry .tile', { start: 'top 92%', onEnter: els => gsap.fromTo(els, { opacity: 0, y: 70, scale: .96 }, { opacity: 1, y: 0, scale: 1, duration: 1.2, ease: 'expo.out', stagger: .07, overwrite: true }) });
    gsap.set('#masonry .tile:not(.is-hidden)', { opacity: 0 });
    // stats + footer word
    gsap.fromTo('.footer__word', { yPercent: 40, opacity: 0 }, { yPercent: 0, opacity: 1, ease: 'none', scrollTrigger: { trigger: '.footer', start: 'top 80%', end: 'bottom bottom', scrub: true } });
    // active nav link
    Object.keys(SECTION_MAP).forEach(id => {
      const el = document.getElementById(id); if (!el) return;
      ScrollTrigger.create({ trigger: el, start: 'top 45%', end: 'bottom 45%', onToggle: s => s.isActive && setActive(SECTION_MAP[id]) });
    });
    // hero video only plays while visible
    const hv = $('#heroVideo');
    ScrollTrigger.create({ trigger: '.hero', start: 'top bottom', end: 'bottom top', onToggle: s => s.isActive ? hv.play().catch(() => {}) : hv.pause() });
    initDynamic();
  }

  /* ------------------------------------------------------------ intro */
  function runIntro(done) {
    const intro = $('#intro');
    const seen = (() => { try { return sessionStorage.getItem('ghost-intro'); } catch (e) { return null; } })();
    const finish = () => {
      try { sessionStorage.setItem('ghost-intro', '1'); } catch (e) {}
      $('#heroVideo').play().catch(() => {});
      if (!hasGsap || reduced) { intro.remove(); lock(false); done(); return; }
      const tl = gsap.timeline({ onComplete: () => { intro.remove(); } });
      tl.to('.intro__inner', { y: -40, opacity: 0, duration: .5, ease: 'power2.in' })
        .to('.intro__curtain', { scaleY: 1, duration: .6, ease: 'expo.inOut' }, '-=.15')
        .set(intro, { background: 'transparent' })
        .add(() => { lock(false); done(); })
        .to('.intro__curtain', { scaleY: 0, transformOrigin: '50% 0%', duration: .8, ease: 'expo.inOut' })
        .to(intro, { autoAlpha: 0, duration: .01 });
    };
    lock(true);
    if (seen || reduced || !hasGsap) {
      if (hasGsap && !reduced) gsap.set('.intro__logo span', { yPercent: 0, opacity: 1 });
      finish();
      return;
    }
    let entered = false;
    const enter = () => { if (entered) return; entered = true; cleanup(); finish(); };
    const keys = e => { if (['Enter', ' ', 'ArrowDown', 'PageDown'].includes(e.key)) enter(); };
    const cleanup = () => { removeEventListener('wheel', wheel); removeEventListener('keydown', keys); };
    const wheel = () => { if ($('#introEnter').classList.contains('is-ready')) enter(); };
    $('#introEnter').addEventListener('click', enter);
    $('#introSkip').addEventListener('click', enter);
    const cnt = { v: 0 };
    gsap.set('.intro__logo span', { yPercent: 110, opacity: 1 });
    gsap.timeline()
      .to('.intro__glow', { opacity: .9, scale: 1.1, duration: 2.4, ease: 'sine.inOut' }, 0)
      .to('.intro__logo span', { yPercent: 0, duration: 1.2, ease: 'expo.out', stagger: .07 }, .15)
      .to('.intro__bar i', { scaleX: 1, duration: 1.8, ease: 'power2.inOut' }, .2)
      .to(cnt, { v: 100, duration: 1.8, ease: 'power2.inOut', onUpdate: () => { $('.intro__count').textContent = Math.round(cnt.v); } }, .2)
      .to('.intro__enter', { opacity: 1, duration: .8, ease: 'power2.out', onStart: () => $('#introEnter').classList.add('is-ready') }, 1.9);
    addEventListener('wheel', wheel, { passive: true });
    addEventListener('keydown', keys);
  }

  function heroIn() {
    if (!hasGsap || reduced) return;
    gsap.fromTo('.hero__title .char', { yPercent: 110, rotate: 8, opacity: 0 }, { yPercent: 0, rotate: 0, opacity: 1, duration: 1.6, ease: 'expo.out', stagger: .06 });
    gsap.fromTo('[data-hero-in], .hero__kicker .chip', { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 1.2, ease: 'expo.out', stagger: .08, delay: .35 });
    gsap.fromTo('#heroVideo', { scale: 1.18 }, { scale: 1, duration: 2.4, ease: 'expo.out' });
    gsap.fromTo('.nav', { yPercent: -100 }, { yPercent: 0, duration: 1, ease: 'expo.out', delay: .4, clearProps: 'transform' });
  }

  /* ------------------------------------------------------------ boot */
  document.documentElement.classList.add('js');
  if (hasGsap && !reduced) {
    gsap.set('.hero__title .char', { yPercent: 110, opacity: 0 });
    gsap.set('[data-hero-in], .hero__kicker .chip', { opacity: 0 });
    gsap.set('.nav', { yPercent: -100 });
  }
  renderAll();
  renderReels();
  renderGallery();
  renderQr();
  initAnimations();
  runIntro(heroIn);
  addEventListener('load', refreshSoon);
  addEventListener('hashchange', () => { const h = location.hash.slice(1).toLowerCase(); if (LANGS.includes(h)) setLang(h); });
  if (document.fonts) document.fonts.ready.then(() => { refreshSoon(); setTab(state.tab, true); });
  addEventListener('resize', () => { setTab(state.tab, true); const a = $('.nav__links a.is-active'); if (a) { pill.style.width = a.offsetWidth + 'px'; pill.style.transform = `translateX(${a.offsetLeft}px)`; } });
})();
