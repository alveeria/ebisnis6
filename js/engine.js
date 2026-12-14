/* Mesin presentasi: skala 16:9, navigasi, animasi GSAP, typewriter, confetti.
   ?export = keadaan akhir tanpa animasi & tanpa tombol (dipakai untuk membuat PDF). */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const stage = $('#stage'), deck = $('#deck'), menu = $('#menu');
  const exporting = new URLSearchParams(location.search).has('export');
  const calm = exporting || matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.documentElement.classList.toggle('export', exporting);
  const STAGES = {
    1: ['BEDROOM STARTUP', 'stage1-bedroom'],
    2: ['GARAGE STUDIO', 'stage2-garage'],
    3: ['STARTUP OFFICE', 'stage3-startup-office'],
    4: ['UNICORN HQ', 'stage4-unicorn-hq'],
  };
  const VALUATION = ['$4K', '$8K', '$12K', '$25K', '$48K', '$90K', '$150K', '$280K', '$450K', '$900K', '$1.6M', '$2.8M', '$5M', '$9M',
    '$18M', '$32M', '$60M', '$110M', '$220M', '$380M', '$620M', '$900M', '$1B 🦄'];
  const total = SLIDES.length;
  let cur = -1, tl, outTl, leavingEl, bannerTl, typeRaf, maxyTimer = 0;
  const tlMap = new WeakMap();

  deck.innerHTML = SLIDES.map((s, i) => `<section class="slide ${s.cls || ''}" data-i="${i}" aria-label="${s.short}">${s.html}</section>`).join('');
  const slides = $$('.slide');
  Object.values(STAGES).forEach(([, f]) => {
    const d = document.createElement('div');
    d.className = 'bg-layer'; d.dataset.bg = f; d.style.backgroundImage = `url(assets/bg/${f}.jpg)`;
    $('#bg').appendChild(d);
  });
  $('#menu-list').innerHTML = SLIDES.map((s, i) =>
    `<li><button type="button" data-go="${i}"><b>${String(i + 1).padStart(2, '0')}</b><span>${s.short}</span><em>${STAGES[s.stage][0]}</em></button></li>`).join('');

  const fit = () => {
    const k = Math.min(innerWidth / 1600, innerHeight / 900);
    stage.style.transform = `translate(${(innerWidth - 1600 * k) / 2}px, ${(innerHeight - 900 * k) / 2}px) scale(${k})`;
  };
  addEventListener('resize', fit); fit();

  const fmt = (v, dec) => v.toLocaleString('id-ID', { minimumFractionDigits: dec, maximumFractionDigits: dec });
  const delayOf = e => parseFloat(e.style.getPropertyValue('--d')) || 0;

  /* satu timeline vertikal per slide: Next = naik dari bawah + fade in, Prev = turun dari atas + fade in */
  function buildTimeline(el, dir = 1, initial = false) {
    const t = gsap.timeline({ defaults: { ease: 'power3.out', duration: .62 } });
    const q = s => $$(s, el);
    const add = (items, from, to, at) => { if (items.length) t.fromTo(items, from, to, at); };

    if (el.classList.contains('cover')) {
      add(q('.logo'), { autoAlpha: 0, y: initial ? -16 : dir * 34, scale: .96 }, { autoAlpha: 1, y: 0, scale: 1, duration: .65, clearProps: 'transform' }, .05);
      add(q('.cover-card'), { autoAlpha: 0, y: dir * 38, scale: .985 }, { autoAlpha: 1, y: 0, scale: 1, duration: .62 }, .14);
      add(q('.cover-card > *'), { autoAlpha: 0, y: dir * 16 }, { autoAlpha: 1, y: 0, duration: .52, stagger: .11 }, .24);
      add(q('.cover-card h1 small'), { autoAlpha: 0, x: -12 }, { autoAlpha: 1, x: 0, duration: .48 }, .30);
      add(q('.start'), { autoAlpha: 0, y: dir * 28 }, { autoAlpha: 1, y: 0, duration: .58, clearProps: 'transform' }, .54);
      add(q('.cover-right .hero'), { autoAlpha: 0, x: initial ? 28 : 0, y: dir * 40, scale: .97 }, { autoAlpha: 1, x: 0, y: 0, scale: 1, duration: .75 }, .32);
      add(q('.desk .spr'), { autoAlpha: 0, y: dir * 30, scale: .96 }, { autoAlpha: 1, y: 0, scale: 1, duration: .56, stagger: .11 }, .52);
      return t;
    }

    if (el.classList.contains('victory')) {
      add(q('.clear, .vic h1, .qa, .start'), { autoAlpha: 0, y: dir * 34, scale: .97 }, { autoAlpha: 1, y: 0, scale: 1, duration: .62, stagger: .12, clearProps: 'transform' }, .08);
      add(q('.vic-side.left .spr'), { autoAlpha: 0, y: dir * 32, scale: .96 }, { autoAlpha: 1, y: 0, scale: 1, duration: .68 }, .40);
      add(q('.vic-side.right .spr'), { autoAlpha: 0, y: dir * 32, scale: .96 }, { autoAlpha: 1, y: 0, scale: 1, duration: .68, stagger: .12 }, .46);
      return t;
    }

    add(q('.s-head'), { autoAlpha: 0, y: dir * 32, scale: .99 }, { autoAlpha: 1, y: 0, scale: 1, duration: .56 }, .04);
    const cards = q('.rv').sort((a, b) => delayOf(a) - delayOf(b));
    add(cards, { autoAlpha: 0, y: dir * 38, scale: .98 }, { autoAlpha: 1, y: 0, scale: 1, duration: .62, stagger: Math.min(.075, .64 / Math.max(cards.length, 1)) }, .10);
    add(q('.member-box .m-no'), { autoAlpha: 0, scale: .75 }, { autoAlpha: 1, scale: 1, duration: .42, stagger: .07 }, .30);
    add(q('.goals li, .quad ul li'), { autoAlpha: 0, y: dir * 12 }, { autoAlpha: 1, y: 0, duration: .42, stagger: .055 }, .26);
    add(q('.chips span, .locale img'), { autoAlpha: 0, y: dir * 12, scale: .94 }, { autoAlpha: 1, y: 0, scale: 1, duration: .42, stagger: .06 }, .36);
    add(q('.tower .arrow.down'), { autoAlpha: 0, y: -12 }, { autoAlpha: 1, y: 0, duration: .45 }, .26);
    add(q('.tower .arrow.up'), { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: .45 }, .32);
    add(q('.wf .ph, .pt .ph, .zoom .ph'), { scaleX: 0, transformOrigin: 'left center' }, { scaleX: 1, duration: .42, stagger: .025 }, .28);
    add(q('.track u'), { autoAlpha: 0, y: -10 }, { autoAlpha: 1, y: 0, duration: .40, stagger: .11 }, .48);
    add(q('.bt .fill, .qpath .fill'), { scaleX: 0 }, { scaleX: (i, b) => b.dataset.w / 100, duration: .95, stagger: .035 }, .32);
    add(q('.pips i.fill'), { autoAlpha: 0, scale: .45, scaleX: .45 }, { autoAlpha: 1, scale: 1, scaleX: 1, transformOrigin: 'center center', duration: .38, stagger: .028 }, .32);
    add(q('.abc tbody tr'), { autoAlpha: 0, y: dir * 14 }, { autoAlpha: 1, y: 0, duration: .42, stagger: .065 }, .34);

    q('[data-count]').forEach(node => {
      const end = +node.dataset.count, dec = +(node.dataset.dec || 0), state = { v: 0 };
      const show = () => node.textContent = fmt(state.v, dec);
      show();
      t.to(state, { v: end, duration: 1.15, ease: 'power3.out', onUpdate: show }, .32);
    });

    add(q('.curve, .area'), { clipPath: 'inset(-10% 100% -10% -5%)' }, { clipPath: 'inset(-10% -5% -10% -5%)', duration: 1.35, ease: 'power2.inOut' }, .34);
    add(q('.debuff'), { autoAlpha: 0, scale: 1.25, y: -6 }, { autoAlpha: 1, scale: 1, y: 0, duration: .44, stagger: .08 }, .40);
    add(q('.debuffs p'), { autoAlpha: .15, y: dir * 10 }, { autoAlpha: 1, y: 0, duration: .38, stagger: .08 }, .40);
    add(q('.ag s'), { opacity: .15, y: -5 }, { opacity: 1, y: 0, duration: .30, stagger: .028 }, .48);
    add(q('.spr'), { autoAlpha: 0, y: dir * 28, scale: .97 }, { autoAlpha: 1, y: 0, scale: 1, duration: .64, stagger: .10 }, .38);
    return t;
  }

  function resetSlide(slide) {
    if (!slide) return;
    tlMap.get(slide)?.revert();
    tlMap.delete(slide);
    slide.classList.remove('leaving', 'active');
    gsap.set(slide, { clearProps: 'transform,opacity,visibility' });
    $$('.hot', slide).forEach(h => h.classList.add('on'));
    $$('.maxy span', slide).forEach(m => m.classList.remove('on'));
  }

  function stopMaxy() {
    clearTimeout(maxyTimer);
    clearInterval(maxyTimer);
    maxyTimer = 0;
  }

  function startMaxy(slide) {
    stopMaxy();
    if (calm || !$$('.hot', slide).length) return;
    const order = ['A', 'B', 'C', 'D', 'E'];
    let idx = 0;
    const highlight = box => {
      $$('.hot', slide).forEach(h => h.classList.toggle('on', h.dataset.box === box));
      $$('.maxy span[data-box]', slide).forEach(m => m.classList.toggle('on', m.dataset.box === box));
    };
    maxyTimer = setTimeout(() => {
      if (!slide.classList.contains('active')) return;
      highlight(order[idx++ % order.length]);
      maxyTimer = setInterval(() => {
        if (!slide.classList.contains('active')) return stopMaxy();
        highlight(order[idx++ % order.length]);
      }, 1800);
    }, 1000);
  }

  function popValuation() {
    gsap.fromTo('#hud-val', { scale: 1.24, color: '#FFD147' }, { scale: 1, color: '#FF9F1C', duration: .50, ease: 'power3.out', overwrite: true });
    gsap.fromTo('#val-float', { autoAlpha: 1, y: 4, scale: .85 }, { autoAlpha: 0, y: -22, scale: 1.15, duration: .78, ease: 'power3.out', overwrite: true });
  }

  function flashStage() {
    const hs = $('.hud-stage');
    if (!hs) return;
    hs.classList.remove('flash');
    void hs.offsetWidth;
    hs.classList.add('flash');
  }

  /* banner saat kantor naik tahap */
  function stageBanner(stageNo) {
    const b = $('#banner');
    b.querySelector('small').textContent = `STAGE ${stageNo} UNLOCKED`;
    b.querySelector('b').textContent = STAGES[stageNo][0];
    bannerTl = gsap.timeline()
      .fromTo(b, { autoAlpha: 0, y: -14, scale: .96 }, { autoAlpha: 1, y: 0, scale: 1, duration: .48, ease: 'power3.out' })
      .to(b, { autoAlpha: 0, y: 10, scale: .98, duration: .34, ease: 'power2.inOut' }, '+=.65');
  }

  function applyChrome(i) {
    const s = SLIDES[i];
    $('#hud-stage').textContent = STAGES[s.stage][0];
    $('#hud-count').textContent = `SLIDE ${String(i + 1).padStart(2, '0')} / ${total}`;
    gsap.to('#hud-xp', { scaleX: (i + 1) / total, duration: calm ? 0 : .55, ease: 'expo.out' });
    $('#hud-val').textContent = VALUATION[i];
    $$('.bg-layer').forEach(b => b.classList.toggle('on', b.dataset.bg === STAGES[s.stage][1]));
    const panX = calm ? 0 : -((i / Math.max(total - 1, 1)) - .5) * 32;
    gsap.to('.bg-layer', { x: panX, duration: calm ? 0 : .85, ease: 'expo.out' });
    typewrite(s.tip);
    $$('#menu-list button').forEach((b, n) => b.classList.toggle('here', n === i));
    history.replaceState(null, '', `${location.search}#${i + 1}`);
    confetti(i === total - 1);
  }

  function typewrite(text) {
    cancelAnimationFrame(typeRaf);
    const out = $('#type');
    if (calm) { out.textContent = text; return; }
    out.textContent = '';
    const start = performance.now(), rate = 95;
    const step = now => {
      const n = Math.min(text.length, Math.floor((now - start) * rate / 1000));
      if (out.textContent.length !== n) out.textContent = text.slice(0, n);
      if (n < text.length) typeRaf = requestAnimationFrame(step);
    };
    typeRaf = requestAnimationFrame(step);
  }

  function go(i) {
    i = Math.max(0, Math.min(total - 1, i));
    if (i === cur) return;
    stopMaxy();
    const previous = cur, dir = previous < 0 ? 1 : (i >= previous ? 1 : -1);

    if (outTl) { outTl.kill(); outTl = null; }
    if (leavingEl && leavingEl !== slides[i]) { resetSlide(leavingEl); leavingEl = null; }

    if (previous >= 0) {
      const prevEl = slides[previous];
      if (calm) {
        resetSlide(prevEl);
      } else {
        tlMap.get(prevEl)?.kill();
        prevEl.classList.remove('active');
        prevEl.classList.add('leaving');
        leavingEl = prevEl;
        outTl = gsap.to(prevEl, {
          autoAlpha: 0, y: dir * -44, scale: .985, duration: .32, ease: 'power2.inOut',
          onComplete: () => { resetSlide(prevEl); if (leavingEl === prevEl) leavingEl = null; outTl = null; },
        });
      }
    }

    cur = i;
    const s = SLIDES[i], el = slides[i];
    if (el === leavingEl) { outTl?.kill(); outTl = null; leavingEl = null; }
    resetSlide(el);
    el.classList.add('active');
    tl = buildTimeline(el, dir, previous < 0);
    tlMap.set(el, tl);
    if (calm) tl.progress(1);
    applyChrome(i);
    if (!calm && previous >= 0 && i > previous) popValuation();
    if (!calm && previous >= 0 && s.stage !== SLIDES[previous].stage) flashStage();
    bannerTl?.progress(1);
    if (!calm && previous >= 0 && s.stage > SLIDES[previous].stage) stageBanner(s.stage);
    startMaxy(el);
  }

  /* ---------- confetti pixel 60fps (slide terakhir) ---------- */
  const cv = $('#confetti'), cx = cv.getContext('2d');
  let raf = 0;
  function confetti(on) {
    cancelAnimationFrame(raf); cx.clearRect(0, 0, 1600, 900);
    if (!on || calm) return;
    const cols = ['#2EC4B6', '#2ECC71', '#9B5DE5', '#FF9F1C', '#E71D36', '#FFD147'];
    const bits = Array.from({ length: 150 }, () => ({ x: Math.random() * 1600, y: -Math.random() * 900, v: 85 + Math.random() * 175, s: Math.random() < .5 ? 8 : 12, c: cols[Math.random() * cols.length | 0], w: Math.random() * 7, r: Math.random() * 6, vr: (Math.random() - .5) * 4 }));
    let last = performance.now();
    const loop = t => {
      const dt = Math.min(.05, (t - last) / 1000); last = t;
      cx.clearRect(0, 0, 1600, 900);
      for (const b of bits) {
        b.y += b.v * dt; b.w += dt * 2.6; b.r += b.vr * dt;
        if (b.y > 920) { b.y = -14; b.x = Math.random() * 1600; }
        cx.save();
        cx.translate(b.x + Math.sin(b.w) * 20, b.y);
        cx.rotate(b.r);
        cx.fillStyle = b.c;
        cx.fillRect(-b.s / 2, -b.s / 2, b.s, b.s);
        cx.restore();
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
  }

  /* ---------- kontrol ---------- */
  const toggleMenu = (open = menu.hidden) => { menu.hidden = !open; if (open) $('#menu-list .here')?.focus(); };
  const full = () => document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.();

  addEventListener('keydown', e => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const k = e.key;
    if (k === 'Escape') return toggleMenu(false);
    if (k === 's' || k === 'S') return toggleMenu();
    if (k === 'f' || k === 'F') return full();
    if (!menu.hidden) return;
    const focused = e.target.closest('button, [data-pick]');
    if (focused && (k === 'Enter' || (k === ' ' && focused.matches('[data-pick]')))) {
      if (focused.matches('[data-pick]')) { e.preventDefault(); pick(focused); }
      return;
    }
    if (['ArrowRight', 'PageDown', ' '].includes(k)) { e.preventDefault(); go(cur + 1); }
    else if (['ArrowLeft', 'PageUp'].includes(k)) { e.preventDefault(); go(cur - 1); }
    else if (k === 'Home') go(0);
    else if (k === 'End') go(total - 1);
  });

  /* kartu interaktif: klik untuk menyorot, panel detail ikut berubah */
  function pick(el) {
    const slide = el.closest('.slide');
    $$(`[data-pick="${el.dataset.pick}"]`, slide).forEach(x => x.classList.toggle('sel', x === el));
    if (el.dataset.show) $$(`[data-panel="${el.dataset.pick}"]`, slide).forEach(p => p.classList.toggle('show', p.id === el.dataset.show));
    if (el.dataset.boxes !== undefined) {
      stopMaxy();
      $$('.hot', slide).forEach(h => h.classList.toggle('on', el.dataset.boxes.includes(h.dataset.box)));
      $$('.maxy span[data-box]', slide).forEach(m => m.classList.toggle('on', el.dataset.boxes.includes(m.dataset.box)));
    }
  }
  $$('[data-pick]').forEach(el => { el.tabIndex = 0; el.setAttribute('role', 'button'); });

  document.addEventListener('click', e => {
    const p = e.target.closest('[data-pick]'); if (p) pick(p);
    const g = e.target.closest('[data-go]'); if (g) { go(+g.dataset.go); toggleMenu(false); }
    const b = e.target.closest('button'); if (b) b.blur(); // agar Space tetap = slide berikutnya
  });
  $('#btn-close').onclick = () => toggleMenu(false);
  menu.addEventListener('click', e => { if (e.target === menu) toggleMenu(false); });
  addEventListener('hashchange', () => go((parseInt(location.hash.slice(1)) || 1) - 1));

  /* ---------- partikel pixel latar 60fps ---------- */
  const amb = $('#ambient'), ax = amb?.getContext('2d');
  if (ax && !calm) {
    const aCols = ['#2EC4B6', '#9B5DE5', '#FF9F1C', '#FFD147'];
    const specks = Array.from({ length: 22 }, () => ({
      x: Math.random() * 1600, y: Math.random() * 900,
      v: 14 + Math.random() * 20, s: Math.random() < .55 ? 4 : 5,
      a: .16 + Math.random() * .14, p: Math.random() * 6.28,
      c: aCols[Math.random() * aCols.length | 0],
    }));
    let lastA = performance.now();
    const ambLoop = t => {
      const dt = Math.min(.05, (t - lastA) / 1000); lastA = t;
      ax.clearRect(0, 0, 1600, 900);
      for (const sp of specks) {
        sp.y -= sp.v * dt; sp.p += dt * .9;
        if (sp.y < -10) { sp.y = 910; sp.x = Math.random() * 1600; }
        ax.globalAlpha = sp.a * (.7 + .3 * Math.sin(sp.p));
        ax.fillStyle = sp.c;
        ax.fillRect(Math.round(sp.x + Math.sin(sp.p) * 14), Math.round(sp.y), sp.s, sp.s);
      }
      ax.globalAlpha = 1;
      requestAnimationFrame(ambLoop);
    };
    requestAnimationFrame(ambLoop);
  }

  if (!calm && matchMedia('(hover: hover)').matches) {
    let glowPanel = null;
    const bgX = gsap.quickTo('#bg', 'x', { duration: .6, ease: 'power2.out' });
    const bgY = gsap.quickTo('#bg', 'y', { duration: .6, ease: 'power2.out' });
    stage.addEventListener('pointermove', e => {
      const sr = stage.getBoundingClientRect();
      bgX(-(((e.clientX - sr.left) / Math.max(sr.width, 1)) - .5) * 10);
      bgY(-(((e.clientY - sr.top) / Math.max(sr.height, 1)) - .5) * 8);
    }, { passive: true });
    stage.addEventListener('pointerleave', () => { bgX(0); bgY(0); });
    deck.addEventListener('pointermove', e => {
      const p = e.target.closest('.panel');
      if (p !== glowPanel) { glowPanel?.classList.remove('is-glow'); glowPanel = p; }
      if (!p) return;
      const r = p.getBoundingClientRect();
      p.style.setProperty('--gx', `${((e.clientX - r.left) / Math.max(r.width, 1) * 100).toFixed(1)}%`);
      p.style.setProperty('--gy', `${((e.clientY - r.top) / Math.max(r.height, 1) * 100).toFixed(1)}%`);
      p.classList.add('is-glow');
    }, { passive: true });
    deck.addEventListener('pointerleave', () => { glowPanel?.classList.remove('is-glow'); glowPanel = null; });
  }

  document.fonts.ready.then(() => go((parseInt(location.hash.slice(1)) || 1) - 1));
})();
