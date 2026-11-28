// Spectrum Tour & Travel: the journey layer.
// The hero headline, the line map, the routes board, the seat maps and the tour-page stops.
// Every piece shows its finished state without script and under reduced motion.

(function () {
  const reduced = false;   // motion always runs, whatever the OS setting
  const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

  const onceInView = (el, fn, margin = '0px 0px -15% 0px') => {
    if (!('IntersectionObserver' in window)) { fn(); return; }
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { io.disconnect(); fn(); } });
    }, { rootMargin: margin, threshold: 0.15 });
    io.observe(el);
  };

  // ── Hero headline: each word rises out of its own line ──
  const h1 = document.querySelector('.hero-h1');
  if (h1 && !reduced) {
    let wi = 0;
    const wrapWords = node => {
      [...node.childNodes].forEach(child => {
        if (child.nodeType === 3) {
          const frag = document.createDocumentFragment();
          child.textContent.split(/(\s+)/).forEach(part => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
            const w = document.createElement('span'); w.className = 'w';
            const inner = document.createElement('span'); inner.textContent = part; inner.style.setProperty('--wi', wi++);
            w.appendChild(inner); frag.appendChild(w);
          });
          child.replaceWith(frag);
        } else if (child.nodeType === 1 && child.tagName === 'EM') {
          child.setAttribute('aria-hidden', 'true');
        } else if (child.nodeType === 1) {
          wrapWords(child);
        }
      });
    };
    h1.setAttribute('aria-label', h1.textContent.replace(/\s+/g, ' ').trim());
    wrapWords(h1);
    h1.querySelectorAll('.w').forEach(w => w.setAttribute('aria-hidden', 'true'));
    h1.classList.add('is-split');
  }

  // ── Line map: a railway line down the page, one station per section ──
  const map = document.querySelector('.line-map');
  if (map && map.hasAttribute('data-site')) {
    // One station per page. The page you are on is lit; the carriage rides towards the next station
    // as you read, and the next station's name appears as you reach the end of the page.
    const stations = [...map.querySelectorAll('li[data-page]')];
    const n = stations.length;
    const cur = Math.max(0, stations.findIndex(li => li.classList.contains('is-current')));
    stations.forEach((li, i) => {
      li.style.setProperty('--y', n > 1 ? i / (n - 1) : 0);
      li.classList.toggle('is-here', i === cur);
      li.classList.toggle('is-past', i < cur);
    });
    let ticking = false;
    const update = () => {
      ticking = false;
      const room = document.documentElement.scrollHeight - window.innerHeight;
      const frac = room > 0 ? Math.min(1, Math.max(0, window.scrollY / room)) : 1;
      const p = cur >= n - 1 ? 1 : (cur + frac * 0.94) / (n - 1);
      map.style.setProperty('--p', p.toFixed(4));
      if (cur < n - 1) stations[cur + 1].classList.toggle('is-next', frac > 0.82);
      const foot = document.querySelector('footer');
      map.classList.toggle('is-away', !!foot && foot.getBoundingClientRect().top < window.innerHeight * 0.85);
    };
    const ask = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    window.addEventListener('scroll', ask, { passive: true });
    window.addEventListener('resize', ask);
    window.addEventListener('load', ask);
    update();
  } else if (map) {
    const stations = [...map.querySelectorAll('li[data-st]')];
    const n = stations.length;
    stations.forEach((li, i) => li.style.setProperty('--y', n > 1 ? i / (n - 1) : 0));
    const sections = stations.map(li => document.getElementById(li.dataset.st));
    let ticking = false;
    const update = () => {
      ticking = false;
      const mid = window.scrollY + window.innerHeight * 0.4;
      const tops = sections.map(sec => (sec ? sec.getBoundingClientRect().top + window.scrollY : 0));
      let idx = 0;
      for (let i = 0; i < n; i++) if (mid >= tops[i]) idx = i;
      let frac = 0;
      if (idx < n - 1) {
        const span = Math.max(1, tops[idx + 1] - tops[idx]);
        frac = Math.min(1, Math.max(0, (mid - tops[idx]) / span));
      }
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      const p = atEnd ? 1 : (idx + frac) / (n - 1);
      const here = atEnd ? n - 1 : (frac > 0.92 ? idx + 1 : idx);
      map.style.setProperty('--p', p.toFixed(4));
      const foot = document.querySelector('footer');
      map.classList.toggle('is-away', !!foot && foot.getBoundingClientRect().top < window.innerHeight * 0.85);
      stations.forEach((li, i) => {
        li.classList.toggle('is-here', i === here);
        li.classList.toggle('is-past', i < here);
      });
    };
    const ask = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    window.addEventListener('scroll', ask, { passive: true });
    window.addEventListener('resize', ask);
    window.addEventListener('load', ask);
    update();
  }

  // ── Routes board: split-flap letters, and what is in season this month ──
  const board = document.querySelector('[data-board]');
  if (board) {
    const month = new Date().getMonth() + 1;
    const rows = [...board.querySelectorAll('tbody tr')];
    const good = [];
    let nextOpen = '';
    rows.forEach(tr => {
      const months = (tr.dataset.months || '').split(',').map(Number);
      const now = tr.querySelector('.now');
      const inSeason = months.includes(month);
      if (now) {
        if (months.length === 12) now.textContent = 'Any time';
        else if (inSeason) { now.textContent = 'Good now'; now.classList.add('is-good'); }
        else if (tr.dataset.off) now.textContent = tr.dataset.off;
      }
      if (tr.dataset.name) {
        if (inSeason && months.length < 12) good.push(tr.dataset.name);
        if (!inSeason && tr.dataset.name === 'the Chardham Yatra') nextOpen = 'The Chardham Yatra opens again in May.';
      }
    });
    const season = board.querySelector('[data-season]');
    if (season && good.length) {
      const unique = [...new Set(good)];
      const list = unique.length > 1 ? unique.slice(0, -1).join(', ') + ' and ' + unique[unique.length - 1] : unique[0];
      season.innerHTML = '';
      const strong = document.createElement('strong');
      strong.textContent = MONTHS[month - 1];
      season.append(strong, document.createTextNode(` is a good month for ${list}.` + (nextOpen ? ' ' + nextOpen : '')));
    }

    // Build the flaps: one cell per character, the text kept for screen readers.
    const cells = [];
    board.querySelectorAll('[data-flap]').forEach(el => {
      const text = el.textContent.trim().toUpperCase();
      el.setAttribute('aria-label', el.textContent.trim());
      el.textContent = '';
      el.classList.add('flaps');
      if (el.closest('td:nth-child(5)') || el.closest('td:nth-child(4)') || el.closest('td:nth-child(3)')) el.classList.add('flaps--sm');
      [...text].forEach(ch => {
        const c = document.createElement('span');
        c.className = 'flap' + (ch === ' ' ? ' is-space' : '');
        c.setAttribute('aria-hidden', 'true');
        c.textContent = ch === ' ' ? ' ' : ch;
        c.dataset.ch = ch;
        el.appendChild(c);
        if (ch !== ' ') cells.push(c);
      });
    });

    if (!reduced) {
      const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
      cells.forEach(c => { c.textContent = GLYPHS[Math.floor(Math.random() * GLYPHS.length)]; });
      const run = () => {
        rows.forEach((tr, r) => {
          tr.querySelectorAll('.flap:not(.is-space)').forEach((c, k) => {
            const stopAt = 280 + r * 140 + k * 32 + Math.random() * 120;
            const start = performance.now();
            const tick = t => {
              if (t - start >= stopAt) { c.textContent = c.dataset.ch; c.classList.remove('is-turn'); return; }
              c.textContent = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
              c.classList.remove('is-turn'); void c.offsetWidth; c.classList.add('is-turn');
              setTimeout(() => requestAnimationFrame(tick), 70);
            };
            requestAnimationFrame(tick);
          });
        });
      };
      onceInView(board, run);
    }
  }

  // ── Seat maps: a plan of the vehicle from above; seats fill like a booking ──
  const makeBus = (seats, small) => {
    const bus = document.createElement('div');
    bus.className = 'bus' + (small ? ' bus--sm' : '');
    const rowsOf4 = Math.ceil(seats / 4);
    let left = seats;
    for (let r = 0; r < rowsOf4; r++) {
      // each column of the grid is one row of seats across the bus: 2, the aisle, 2
      const take = Math.min(4, left); left -= take;
      const pattern = take === 4 ? [1, 1, 0, 1, 1] : take === 3 ? [1, 1, 0, 1, 0] : take === 2 ? [1, 1, 0, 0, 0] : [1, 0, 0, 0, 0];
      pattern.forEach(on => {
        const i = document.createElement('i');
        if (!on) i.className = 'gap';
        bus.appendChild(i);
      });
    }
    return bus;
  };
  document.querySelectorAll('.seatmap').forEach(sm => {
    if (sm.dataset.convoy) {
      for (let b = 0; b < Number(sm.dataset.convoy); b++) sm.appendChild(makeBus(40, true));
    } else {
      sm.appendChild(makeBus(Number(sm.dataset.seats || 32), sm.dataset.small === '1'));
    }
    const seats = [...sm.querySelectorAll('i:not(.gap)')];
    if (reduced) return;
    let timers = [];
    const fill = () => {
      timers.forEach(clearTimeout); timers = [];
      seats.forEach(s => s.classList.remove('is-taken', 'is-new'));
      const step = Math.max(10, Math.min(34, 1100 / seats.length));
      seats.forEach((s, k) => timers.push(setTimeout(() => {
        if (k > 0) seats[k - 1].classList.remove('is-new');
        s.classList.add('is-taken', 'is-new');
        if (k === seats.length - 1) timers.push(setTimeout(() => s.classList.remove('is-new'), 500));
      }, 200 + k * step)));
    };
    onceInView(sm, fill);
    const card = sm.closest('.fleet-card');
    if (card && window.matchMedia('(hover: hover)').matches) card.addEventListener('mouseenter', fill);
  });

  // ── Logo wall: on touch screens (no hover) the logos take their colour one by one as the wall comes into view ──
  const wall = document.querySelector('.logo-wall');
  if (wall && !window.matchMedia('(hover: hover)').matches) {
    const cellsL = [...wall.children];
    if (reduced) cellsL.forEach(c => c.classList.add('is-lit'));
    else onceInView(wall, () => cellsL.forEach((c, i) => setTimeout(() => c.classList.add('is-lit'), 150 + i * 110)));
  }


  // ── Split headings: every section heading rises word by word as it enters ──
  const splitWords = (el, start = 0) => {
    let wi = start;
    const walk = node => {
      [...node.childNodes].forEach(child => {
        if (child.nodeType === 3) {
          const frag = document.createDocumentFragment();
          child.textContent.split(/(\s+)/).forEach(part => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
            const w = document.createElement('span'); w.className = 'w'; w.setAttribute('aria-hidden', 'true');
            const inner = document.createElement('span'); inner.textContent = part; inner.style.setProperty('--wi', wi++);
            w.appendChild(inner); frag.appendChild(w);
          });
          child.replaceWith(frag);
        } else if (child.nodeType === 1 && child.tagName !== 'EM') walk(child);
      });
    };
    el.setAttribute('aria-label', el.textContent.replace(/\s+/g, ' ').trim());
    walk(el);
  };

  // ── Reveal: sections come up gently as they scroll in, once ──
  const below = el => el.getBoundingClientRect().top > window.innerHeight * 0.92;
  const groups = [
    ['.sec-h2', 'split'], ['.sec-head .sec-p', ''], ['.aud-card', 'photo'], ['.fleet-card', ''], ['.pillar', ''],
    ['.stats', ''], ['.route-card', ''], ['.board-wrap', ''], ['.more-routes > div', ''], ['.tour-row', ''],
    ['.about-photo', 'photo'], ['.about-text > .sec-p', ''], ['.about-creds', ''], ['.faq-item', ''], ['.desk-card', ''],
    ['.form', ''], ['.contact-block', ''], ['.statement-sign', ''], ['.stops-sec', ''],
    ['.sec-head .sec-link', ''], ['.fleet-strip > li', ''], ['.faq-side .sec-p', ''], ['.next-cta', ''], ['.next-card', 'photo'],
    ['.rp-main > *', ''], ['.rp-sidebar-card', ''], ['.footer-grid > *', '']
  ];
  const targets = [];
  groups.forEach(([sel, kind]) => {
    document.querySelectorAll(sel).forEach(el => {
      if (el.closest('[data-moment="photo-chapters"]') && kind === 'split') return;   // the chapters moment moves its own heading
      if (!below(el)) return;   // what is on screen at load stays put
      if (kind === 'split') { splitWords(el); el.classList.add('split-h'); }
      if (kind === 'photo') el.classList.add('rv--photo');
      const sibs = el.parentElement ? [...el.parentElement.children].filter(c => c.matches(sel)) : [el];
      el.style.setProperty('--d', (Math.max(0, sibs.indexOf(el)) % 4) * 90 + 'ms');
      el.classList.add('rv');
      targets.push(el);
    });
  });
  if ('IntersectionObserver' in window) {
    const rio = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('rv-in'); rio.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    targets.forEach(t => rio.observe(t));
  } else targets.forEach(t => t.classList.add('rv-in'));
  // Catch-all for fast jumps (a scrollbar drag, an anchor link): anything already above the screen's foot shows.
  let rvTick = false;
  const sweep = () => {
    rvTick = false;
    const foot = window.innerHeight * 0.95;
    targets.forEach(t => { if (!t.classList.contains('rv-in') && t.getBoundingClientRect().top < foot) t.classList.add('rv-in'); });
  };
  window.addEventListener('scroll', () => { if (!rvTick) { rvTick = true; setTimeout(() => requestAnimationFrame(sweep), 120); } }, { passive: true });

  // ── Counts: the numbers in the stats strip run up when they come into view ──
  const stats = document.querySelector('.stats');
  if (stats) {
    const runs = [...stats.querySelectorAll('.stat-n')].map(n => {
      const span = n.querySelector('[data-years]');
      const host = span || n.firstChild;
      if (!host) return null;
      const text = host.textContent;
      const m = text.match(/^([\d,]+)/);
      if (!m || /\//.test(n.textContent)) return null;
      const goal = Number(m[1].replace(/,/g, '')); const rest = text.slice(m[1].length); const comma = m[1].includes(',');
      return { host, goal, rest, comma };
    }).filter(Boolean);
    const fmt = (v, comma) => comma ? v.toLocaleString('en-IN') : String(v);
    runs.forEach(r => { r.host.textContent = '0' + r.rest; });
    onceInView(stats, () => {
      const t0 = performance.now(), dur = 1600;
      const step = t => {
        const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
        runs.forEach(r => { r.host.textContent = fmt(Math.round(r.goal * e), r.comma) + r.rest; });
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }

  // ── Tour pages: the route draws itself as a line of stations ──
  document.querySelectorAll('.stops').forEach(list => {
    [...list.children].forEach((li, i) => li.style.setProperty('--i', i));
    if (reduced) return;
    list.classList.add('is-waiting');
    onceInView(list, () => requestAnimationFrame(() => list.classList.remove('is-waiting')), '0px');
  });
})();
