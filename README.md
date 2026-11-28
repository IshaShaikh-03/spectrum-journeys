<p align="center">
  <picture>
    <source media="(max-width: 600px)" srcset="docs/readme/hero-mobile.webp">
    <img src="docs/readme/hero.webp" alt="Spectrum Tour &amp; Travel: on the road since 2008. The website on a laptop and a phone" width="100%">
  </picture>
</p>

<p align="center">
  <strong>The website of Spectrum Tour &amp; Travel, a travel desk in Sarkhej, Ahmedabad, since 2008.</strong><br>
  Staff transport and cabs for companies, pilgrimages and tours for families, turned into calls, WhatsApp chats and quotes.
</p>

<p align="center">
  <a href="https://www.spectrumtourandtravels.in"><img alt="Spectrum Tour &amp; Travel: Open the site" src="https://img.shields.io/badge/Spectrum%20Tour%20%26%20Travel-Open%20the%20site-b5402c?style=for-the-badge"></a>
</p>

<p align="center">
  <a href="#what-it-looks-like">What it looks like</a> ·
  <a href="#features">Features</a> ·
  <a href="#pages">Pages</a> ·
  <a href="#design-system">Design system</a> ·
  <a href="#run-it-locally">Run it locally</a>
</p>

## What it is

Spectrum sells reliable movement: daily staff buses and executive cabs for companies like Mitsubishi Electric, Nestlé and Tata, and organised pilgrimages and holidays for families and groups. The site has two readers. A corporate travel desk wants proof (the fleet, the compliance numbers, the clients already served) and a fast way to ask for a quote. A family planning Chardham wants to see the vehicle and talk to a person. Every page ends in a call, a WhatsApp chat or the quote form.

## What it looks like

<picture>
  <source media="(max-width: 600px)" srcset="docs/readme/pages-mobile.webp">
  <img src="docs/readme/pages.webp" alt="Five pages, one line: the fleet and the about pages on two laptops" width="100%">
</picture>

**Five pages, one line.** Home, the fleet, tours, the story and a quote. On wide screens a railway line in the margin starts at Ahmedabad and carries you from one page to the next.

<picture>
  <source media="(max-width: 600px)" srcset="docs/readme/routes-mobile.webp">
  <img src="docs/readme/routes.webp" alt="Every route has its months: the split-flap routes board on a laptop and the Chardham Yatra page on a phone" width="100%">
</picture>

**Every route has its months.** A split-flap board marks what is good to travel this month, and every tour has its own page with its route drawn as a line of stops.

<picture>
  <source media="(max-width: 600px)" srcset="docs/readme/quote-mobile.webp">
  <img src="docs/readme/quote.webp" alt="A quote in 24 hours: the fleet strip on a phone and the quote page on a laptop" width="100%">
</picture>

**A quote in 24 hours.** Call or WhatsApp from a bar that stays on the phone screen, or send the form, which arrives with the vehicle already chosen.

## Features

- **A journey, not a template.** The railway line in the margin (one station per page, a vermilion carriage that rides as you read), a split-flap routes board that knows the month, seat plans that fill seat by seat, and tour photos that morph into their pages in Chrome (View Transitions). All in `js/journey.js`.
- **Two scroll moments** from the design kit (`js/moments/`): a statement that darkens word by word on the home page, and one trip told in four photographs that wipe up from the foot on the about page.
- **Alive on every machine.** The hero enters once (words rise, the photo is uncovered, "Since 2008." signs itself, the seal stamps), headings rise word by word, the numbers count up. Motion runs whatever the OS reduce-motion setting says, and a stepped mouse wheel gets an eased glide.
- **Built for phones first.** Tested from 320 px phones (portrait and sideways) to 2560 px desktops: tour cards become rows, the board stacks, and a call and WhatsApp bar stays at the foot of the screen.
- **Trust in plain view.** The clients' own logos, grey until hovered; the registration, GST, PAN and Motor Transport Act numbers; and a FAQ.
- **Facts that keep themselves current.** The years since 11 November 2008 and the board's "good now" months are worked out in the browser, so the site never says "16 years" again.
- **A share card for every page,** 1200x630 in the site's own look (`assets/img/og/`).
- **Search and AI readers.** `TravelAgency`, `LocalBusiness`, `FAQPage` and breadcrumbs in JSON-LD, Open Graph and Twitter cards, a sitemap, a `robots.txt` that welcomes search and answer engines but turns away training-only scrapers, and an `llms.txt` with the company facts.

## Pages

| Page | What it does |
| --- | --- |
| `index.html` | Home, the short version: the hero, the clients, corporate and leisure side by side, the fleet as a strip of six, the statement, the three most-booked routes |
| `fleet.html` | Six vehicles from 4 to 50 seats with their seat plans, and the standards that come with every one |
| `tours.html` | The three tours with full plans, the routes board, and the routes built to order |
| `about.html` | The story since 2008, the company's registrations, the numbers, and one trip from the first call to the road home |
| `contact.html` | The quote form, the desk's numbers and address, and the questions before you book |
| `chardham-yatra.html`, `somnath-dwarka.html`, `statue-of-unity.html` | One page per tour, with its route drawn as a line of stops |
| `404.html` | A branded error page |

Old one-page links (`/#fleet`, `/#booking` ...) are forwarded to the new pages by a line of script in the home page's head, and the old `/route-*` addresses redirect permanently.

## Stack

| Layer | Technology |
| --- | --- |
| Markup | Semantic HTML5, no framework, no build step |
| Styling | One `css/main.css` with custom properties |
| Interactivity | Vanilla JavaScript: `js/main.js` (menu, form, years, wheel glide), `js/journey.js` (the journey pieces), `js/moments/` |
| Typography | Montserrat (the logo's "TOURS &amp; TRAVELS" face) and Amsterdam Laviera, a brush script close to the logo's "Spectrum", self-hosted in `assets/fonts/` |
| Images | WebP in three or four widths for `srcset`; the full-size originals live in the client folder, not here |
| Forms | Formspree, which emails the office, so the site has no server to run |
| Hosting | Vercel, deployed on every push to `main`; `vercel.json` serves clean addresses (`/fleet`, `/chardham-yatra`), `.htaccess` does the same on Apache |

## Design system

Japanese editorial restraint rather than a tourism template. Warm washi-paper grounds and sumi-black type; soft, rounded shapes that follow the flowing logo; wide margins. One vermilion hanko seal marks the founding year, and the logo's rainbow appears once, as a hairline at the top of every page. The photographs carry the colour.

```css
--bg:  #f7f4ee;   /* washi paper            */
--ink: #24221f;   /* sumi                   */
--shu: #b5402c;   /* the seal, used sparingly */
```

## Run it locally

<details>
<summary><strong>Setup, structure and deploy</strong></summary>

No build step. Serve the folder:

```bash
git clone https://github.com/IshaShaikh-03/spectrum-journeys.git
cd spectrum-journeys
npx serve .
```

Open http://localhost:3000. `serve` handles the clean addresses the same way Vercel does.

```text
index.html fleet.html tours.html about.html contact.html
chardham-yatra.html somnath-dwarka.html statue-of-unity.html 404.html
css/main.css               every style
js/main.js                 menu, nav state, years since 2008, the quote form, the wheel glide
js/journey.js              hero words, line map, routes board, seat plans, reveals, tour stops
js/moments/                the two scroll moments (statement, photo chapters)
assets/img/                photos (WebP sizes), client logos, share cards (og/) and the brand marks
assets/fonts/              Montserrat and Amsterdam Laviera
sitemap.xml robots.txt llms.txt site.webmanifest
vercel.json .htaccess      clean addresses and redirects
scripts/                   image conversion, README captures
```

Nav, footer and the line map are repeated in each page's file, so a change there goes in all of them.

Pushing to `main` deploys to Vercel. `scripts/`, `docs/` and the README are left out of the deployment by `.vercelignore`. The canonical host is `https://www.spectrumtourandtravels.in`.

Spectrum's drivers and office use a separate internal app for duties, fuel and live fleet GPS: `TheAlgo7/spectrum-operations-app` (private).

The pictures on this page come from `scripts/readme-shots.py` (captures in `docs/readme/src/assets`) and `docs/readme/src/readme.js`, drawn by The Algothrim's README Kit.

</details>

## Licence

Copyright © 2026 Spectrum Tour &amp; Travel, Ahmedabad. Designed and built by [The Algothrim](https://thealgothrim.com). All rights reserved.

The code is public to read and learn from. It is not licensed for reuse, and the photos, logo and company details belong to Spectrum Tour &amp; Travel.
