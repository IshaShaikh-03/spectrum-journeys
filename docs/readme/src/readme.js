// Spectrum Tour & Travel's README pictures, drawn by the README Kit (Work\Playbooks\README Kit\render.py).
// Every wide picture has a "-mobile" twin that the README swaps in on screens up to 600 px.
// The screens come from scripts/readme-shots.py against the live site (desktops 1280x800 at 2x, phones
// 393x852 at 2x on the Galaxy S24 Ultra). Type is the site's own Montserrat with Amsterdam Laviera for the
// accent line, read from assets/fonts; the ground is the site's washi paper with the logo's rainbow hairline.
const INK = '#24221f', SHU = '#b5402c';
const PAPER = (at, glow = '#ebe2d2') => `radial-gradient(860px 660px at ${at}, ${glow} 0%, rgba(247,244,238,0) 70%), #f7f4ee`;
const RAINBOW = (w) => ({ type: 'html', x: 0, y: 0, z: 35, html: `<div style="width:${w}px;height:6px;background:linear-gradient(90deg,#3fae49,#f2c318,#f28a1e,#e8453c,#c94f9b,#3f63c9)"></div>` });
const LOGO = (x, y, h) => ({ type: 'html', x, y, z: 35, html: `<img src="assets/logo.png" style="height:${h}px;display:block">` });
const P = (src, x, y, w, rot = 0, z = 24) => ({ type: 'phone', src, x, y, w, rot, z });
const L = (src, x, y, w, z = 20) => ({ type: 'laptop', src, x, y, w, z });
const F = '../../../assets/fonts/';
const panel = (head, sub, items, glow) => ({
  w: 1600, h: 760, bg: PAPER('76% 54%', glow), color: INK, accent: SHU, grain: false,
  head: { x: 80, y: 190, size: 96, max: 560, lines: head }, sub: { x: 82, width: 500, size: 26, text: sub }, items: [RAINBOW(1600), ...items],
});
const tall = (head, sub, items, glow) => ({
  w: 1080, h: 1360, bg: PAPER('56% 74%', glow), color: INK, accent: SHU, grain: false,
  head: { x: 66, y: 90, size: 116, max: 950, lines: head }, sub: { x: 70, width: 920, size: 34, text: sub }, items: [RAINBOW(1080), ...items],
});

window.README = {
  name: 'Spectrum Tour & Travel', icon: null,
  fonts: {
    head: { family: 'Montserrat', src: F + 'montserrat-400.woff2', weight: 400, upper: false, lh: 1.06, tracking: '-0.02em' },
    accent: { family: 'Amsterdam Laviera', src: F + 'amsterdam-laviera.woff2', weight: 400 },
    body: { family: 'MontserratMedium', src: F + 'montserrat-500.woff2', weight: 500 },
    brand: { family: 'MontserratSemi', src: F + 'montserrat-600.woff2', weight: 600 },
  },
  layouts: {
    hero: {
      w: 1600, h: 820, bg: PAPER('74% 54%'), color: INK, accent: SHU, grain: false,
      head: { x: 80, y: 250, size: 104, max: 600, lines: ['On the road', 'since 2008.'] },
      sub: { x: 84, width: 520, size: 27, gap: 30, text: 'The website of Spectrum Tour & Travel, Ahmedabad: staff transport and cabs for companies, pilgrimages and tours for families.' },
      items: [RAINBOW(1600), LOGO(84, 96, 74), L('desktop-home.png', 720, 120, 700), P('phone-home.png', 1268, 228, 250, 5)],
    },
    'hero-mobile': {
      w: 1080, h: 1350, bg: PAPER('56% 76%'), color: INK, accent: SHU, grain: false,
      head: { x: 66, y: 230, size: 140, max: 950, lines: ['On the road', 'since 2008.'] },
      sub: { x: 70, width: 920, size: 36, text: 'Staff transport and cabs for companies, pilgrimages and tours for families, from Ahmedabad.' },
      items: [RAINBOW(1080), LOGO(70, 80, 92), L('desktop-home.png', 100, 790, 700), P('phone-home.png', 760, 760, 250, 5)],
    },
    pages: panel(['Five pages,', 'one line.'], 'Home, the fleet, tours, the story and a quote. On wide screens a railway line in the margin carries you from one page to the next.', [
      L('desktop-fleet.png', 700, 70, 640), L('desktop-about.png', 930, 320, 560, 22),
    ]),
    'pages-mobile': tall(['Five pages,', 'one line.'], 'Home, the fleet, tours, the story and a quote, joined by a railway line in the margin.', [
      L('desktop-fleet.png', 90, 600, 700), L('desktop-about.png', 330, 860, 640, 22),
    ]),
    routes: panel(['Every route', 'has its months.'], 'A split-flap board marks what is good to travel this month, and every tour has its own page and its own line of stops.', [
      L('desktop-board.png', 690, 110, 690), P('phone-route.png', 1290, 190, 240, 5),
    ], '#e9ddd5'),
    'routes-mobile': tall(['Every route', 'has its months.'], 'A split-flap board marks what is good to travel this month.', [
      L('desktop-board.png', 100, 650, 700), P('phone-board.png', 760, 640, 250, 5),
    ], '#e9ddd5'),
    quote: panel(['A quote in', '24 hours.'], 'Call or WhatsApp from a bar that stays on the phone screen, or send the form, which arrives with the vehicle already chosen.', [
      P('phone-strip.png', 650, 110, 250, -4), L('desktop-contact.png', 940, 200, 600, 22),
    ]),
    'quote-mobile': tall(['A quote in', '24 hours.'], 'Call, WhatsApp, or the form, with the vehicle already chosen.', [
      P('phone-strip.png', 120, 640, 250, -4), P('phone-contact.png', 560, 640, 250, 4),
    ]),
  },
};
