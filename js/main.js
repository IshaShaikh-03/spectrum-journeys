// Spectrum Tour & Travel: site script. No dependencies.

// ── Years since founding (11 Nov 2008), so the number never goes stale ──
(function updateYears() {
  const founded = new Date(2008, 10, 11);
  const now = new Date();
  let years = now.getFullYear() - founded.getFullYear();
  if (now < new Date(now.getFullYear(), founded.getMonth(), founded.getDate())) years -= 1;
  document.querySelectorAll('[data-years]').forEach(el => { el.textContent = years; });
  document.querySelectorAll('[data-year]').forEach(el => { el.textContent = now.getFullYear(); });
})();

// ── Nav background after scrolling ──
const nav = document.getElementById('main-nav');
if (nav) {
  const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 8);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

// ── Mobile menu ──
const burger   = document.getElementById('nav-burger');
const mobMenu  = document.getElementById('mob-menu');
const mobClose = document.getElementById('mob-close-btn');
if (burger && mobMenu && mobClose) {
  const open = () => {
    mobMenu.classList.add('open');
    burger.setAttribute('aria-expanded', 'true');
    burger.setAttribute('aria-label', 'Close menu');
    document.body.style.overflow = 'hidden';
    mobClose.focus();
  };
  const close = (returnFocus = true) => {
    mobMenu.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', 'Open menu');
    document.body.style.overflow = '';
    if (returnFocus) burger.focus();
  };
  burger.addEventListener('click', open);
  mobClose.addEventListener('click', () => close());
  mobMenu.querySelectorAll('[data-mob]').forEach(l => l.addEventListener('click', () => close(false)));
  mobMenu.addEventListener('keydown', e => {
    if (e.key === 'Escape') { close(); return; }
    if (e.key !== 'Tab') return;
    const focusable = Array.from(mobMenu.querySelectorAll('a, button'));
    const first = focusable[0];
    const last  = focusable[focusable.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
}

// ── "Request this vehicle" pre-selects the vehicle in the form ──
const vehicleSelect = document.getElementById('vehicle');
// Links from the other pages carry the choice in the address: /contact?vehicle=minibus or ?type=corporate
(function preselect() {
  const q = new URLSearchParams(location.search);
  const pick = (id, value) => {
    const sel = document.getElementById(id);
    if (sel && value && [...sel.options].some(o => o.value === value)) sel.value = value;
  };
  pick('vehicle', q.get('vehicle'));
  pick('travel-type', q.get('type'));
})();
document.querySelectorAll('[data-vehicle]').forEach(link => {
  link.addEventListener('click', () => {
    if (vehicleSelect) vehicleSelect.value = link.dataset.vehicle;
  });
});

// ── Enquiry form (Formspree) ──
const form = document.getElementById('enquiry-form');
if (form) {
  const ok  = document.getElementById('form-ok');
  const err = document.getElementById('form-err');
  const btn = form.querySelector('.form-submit');
  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const messages = {
    fname: 'Please enter your first name.',
    lname: 'Please enter your last name.',
    email: 'Please enter an email address we can reply to.',
  };

  const setError = (field, message) => {
    const id = field.id + '-err';
    let note = document.getElementById(id);
    if (message) {
      if (!note) {
        note = document.createElement('span');
        note.className = 'field-err';
        note.id = id;
        field.insertAdjacentElement('afterend', note);
      }
      note.textContent = message;
      field.setAttribute('aria-invalid', 'true');
      field.setAttribute('aria-describedby', id);
    } else {
      if (note) note.remove();
      field.removeAttribute('aria-invalid');
      field.removeAttribute('aria-describedby');
    }
  };

  const validate = () => {
    let firstBad = null;
    ['fname', 'lname', 'email'].forEach(name => {
      const field = form.elements[name];
      const value = field.value.trim();
      const bad = !value || (name === 'email' && !emailRe.test(value));
      setError(field, bad ? messages[name] : '');
      if (bad && !firstBad) firstBad = field;
    });
    if (firstBad) firstBad.focus();
    return !firstBad;
  };

  ['fname', 'lname', 'email'].forEach(name => {
    form.elements[name].addEventListener('input', e => {
      if (e.target.getAttribute('aria-invalid') === 'true') setError(e.target, '');
    });
  });

  form.addEventListener('submit', async e => {
    e.preventDefault();
    err.style.display = 'none';
    if (!validate()) return;

    btn.textContent = 'Sending…';
    btn.disabled = true;

    try {
      const res = await fetch('https://formspree.io/f/xwvzbkgv', {
        method: 'POST',
        body: new FormData(form),
        headers: { 'Accept': 'application/json' },
      });
      if (!res.ok) throw new Error('send failed');
      form.reset();
      btn.style.display = 'none';
      ok.style.display = 'block';
      if (typeof gtag === 'function') gtag('event', 'generate_lead', { method: 'enquiry_form' });
    } catch {
      btn.textContent = 'Send enquiry';
      btn.disabled = false;
      err.style.display = 'block';
    }
  });
}

// ── Wheel glide ──
// With Windows' animation effects off, Chromium drops its own wheel smoothing and each notch jumps the
// page 100 px. A stepped wheel (notches in multiples of 120) gets an eased glide instead. Trackpads and
// touch are already smooth and are left alone.
if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  let goal = null, raf = 0, last = 0;
  const clampY = y => Math.max(0, Math.min(y, document.documentElement.scrollHeight - window.innerHeight));
  const glide = t => {
    const dt = Math.min(48, t - last); last = t;
    const y = window.scrollY;
    const next = y + (goal - y) * (1 - Math.exp(-dt / 90));
    if (Math.abs(goal - next) < 0.6) { window.scrollTo({ top: goal, behavior: 'instant' }); goal = null; raf = 0; return; }
    window.scrollTo({ top: next, behavior: 'instant' });
    raf = requestAnimationFrame(glide);
  };
  const stop = () => { goal = null; cancelAnimationFrame(raf); raf = 0; };
  window.addEventListener('wheel', e => {
    if (e.ctrlKey || e.shiftKey || !e.deltaY || e.wheelDeltaY % 120 !== 0) return;
    if (e.target.closest && e.target.closest('.board, textarea, select')) return;
    e.preventDefault();
    goal = clampY((goal === null ? window.scrollY : goal) + e.deltaY * 1.1);
    if (!raf) { last = performance.now(); raf = requestAnimationFrame(glide); }
  }, { passive: false });
  window.addEventListener('keydown', stop);
  window.addEventListener('pointerdown', stop);
  document.addEventListener('click', e => { if (e.target.closest && e.target.closest('a[href^="#"], a[href^="/#"]')) stop(); });
}
