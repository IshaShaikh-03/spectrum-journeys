<p align="center">
  <img src="docs/readme/hero.png" alt="Spectrum Tour &amp; Travel: corporate mobility and travel from Ahmedabad" width="100%">
</p>

<p align="center">
  <strong>The public website of Spectrum Tour &amp; Travel, Ahmedabad.</strong><br>
  Corporate transfers, staff transport, pilgrimage circuits and group tours, turned into calls, WhatsApp chats and enquiries.
</p>

<p align="center">
  <a href="https://www.spectrumtourandtravels.in"><strong>Open the site</strong></a>
  &nbsp;·&nbsp;
  <a href="#whats-on-it">What's on it</a>
  &nbsp;·&nbsp;
  <a href="#how-its-built">How it's built</a>
  &nbsp;·&nbsp;
  <a href="#run-it-locally">Run it locally</a>
</p>

<p align="center">
  <img alt="Vanilla HTML, CSS and JS" src="https://img.shields.io/badge/stack-HTML%20%C2%B7%20CSS%20%C2%B7%20JS-d8a55c?style=flat-square&labelColor=0f0d0b">
  <img alt="No build step" src="https://img.shields.io/badge/build%20step-none-d8a55c?style=flat-square&labelColor=0f0d0b">
  <img alt="Vercel" src="https://img.shields.io/badge/hosting-Vercel-d8a55c?style=flat-square&labelColor=0f0d0b">
  <img alt="Structured data" src="https://img.shields.io/badge/schema.org-TravelAgency-d8a55c?style=flat-square&labelColor=0f0d0b">
</p>

## Why it looks like this

Spectrum sells reliable movement: daily staff transport and executive cabs for companies like Mitsubishi Electric, Nestlé and Tata, and organised pilgrimage and leisure trips for families and groups. The site has two readers. A corporate travel desk wants proof (the fleet, the compliance numbers, the clients already served) and a fast way to ask for a quote. A family planning Chardham wants to see the vehicle and talk to a person.

So the design borrows from Japanese editorial restraint rather than a tourism template: warm washi-paper grounds, sumi-black type in light Montserrat, soft rounded shapes that follow the flowing logo, wide margins (ma) and section names set vertically in the margin. One vermilion hanko-style seal marks the founding year. The black script logo and its rainbow come from Spectrum's business cards; the rainbow appears once, as a hairline at the top of the page. The photographs carry the colour. Every section ends in a call, a WhatsApp chat or the enquiry form, and on phones a call and WhatsApp bar stays at the bottom of the screen.

## Screenshots

<table>
  <tr>
    <td align="center"><img src="docs/readme/home.png" width="180" alt="The home page on a phone"><br><sub>The first screen</sub></td>
    <td align="center"><img src="docs/readme/fleet.png" width="180" alt="The fleet"><br><sub>The fleet, vehicle by vehicle</sub></td>
    <td align="center"><img src="docs/readme/tours.png" width="180" alt="Tour offerings"><br><sub>Where people go</sub></td>
    <td align="center"><img src="docs/readme/booking.png" width="180" alt="The enquiry form"><br><sub>The enquiry form</sub></td>
    <td align="center"><img src="docs/readme/route.png" width="180" alt="The Chardham Yatra route page"><br><sub>A route page</sub></td>
  </tr>
</table>

## What's on it

- **Corporate and leisure, side by side.** Two doors from the first screen: account-managed corporate travel, and tours for families and groups.
- **The fleet.** Urbania, sedans and SUVs, Tempo Travellers, mini buses and coaches, each with seats and what it is used for.
- **Why Spectrum.** Trained, ID-verified drivers, GPS on every vehicle, CCTV in staff buses, the Motor Transport Act registration, GST and PAN, and 24/7 support.
- **Tours.** Pilgrimage circuits, Rajasthan, the Himalayas, Kerala, Goa and corporate retreats.
- **Route pages** for Chardham Yatra, Somnath and Dwarka, and the Statue of Unity, each with its own itinerary, FAQ and booking buttons.
- **Trust.** The companies served as a logo wall (official logos in `assets/img/clients/`, grey until hovered; companies without a usable official logo appear as text), the company story since 2008 and a FAQ.
- **Enquiries.** Call, WhatsApp, or a form that sends straight to the office's inbox.

## How it's built

- **Five pages, not one long scroll.** Home (`index.html`) is the short version: hero, clients, the two kinds of travel, the fleet as a strip, the statement, the three most-booked routes. The detail lives on `fleet.html`, `tours.html`, `about.html` and `contact.html`, and every page ends with a quote button and a "next stop" card. Old one-page links (`/#fleet`, `/#booking` ...) are forwarded to the new pages by a line of script in the home page's head. Nav, footer and the line map are repeated in each file, so a change there goes in all of them.
- **No framework, no build step.** The HTML files, `css/main.css` and `js/main.js`, served as they are. Photographs are WebP in three or four widths for `srcset`; the full-size originals live in the client folder (`Work/Clients/Spectrum Tours and Travels/Website Images`), not in this repo.
- **A journey, not a template.** On wide screens the site is drawn as a railway line in the left margin: it starts at Ahmedabad (home), every page is a station, and a vermilion carriage rides it as you scroll (`js/journey.js`). Tours sit on a split-flap routes board that marks what is in season this month; vehicles without photos show their seat plan, filling seat by seat; each tour page draws its route as a line of stations; in Chrome, a tour photo morphs into its page (View Transitions).
- **Two scroll moments** from the design kit (`js/moments/`): a statement that darkens word by word (home), and one trip told in four photographs that wipe up from the foot (about).
- **Quiet everywhere else.** The hero enters once on load (words rise, the photo is uncovered, the seal stamps); links, cards and photos answer the pointer. Motion runs whatever the OS reduce-motion setting says (the owner keeps it on and wants the page alive), and a stepped mouse wheel gets an eased glide (`js/main.js`).
- **Facts that keep themselves current.** The years since 11 November 2008 and the footer year are worked out in `js/main.js`, so the site never says "16 years" again.
- **Enquiries through Formspree.** The form posts to Formspree, which emails the office, so the site has no server to run.
- **Search and AI readers.** `TravelAgency`, `LocalBusiness`, `FAQPage` and service offers in JSON-LD, Open Graph and Twitter cards, a sitemap, a `robots.txt` that welcomes search and answer engines but turns away training-only scrapers, and an `llms.txt` with the company facts.
- **Clean addresses.** `vercel.json` serves `/fleet`, `/chardham-yatra` and the other pages without `.html`, and `.htaccess` does the same on Apache hosting.
- **Canonical host** is `https://www.spectrumtourandtravels.in`; the bare domain redirects to it.

| Layer | Choice |
|---|---|
| Markup | Semantic HTML5 |
| Style | One CSS file with custom properties: washi paper, sumi ink, one vermilion seal, the logo's rainbow as a hairline |
| Type | Montserrat (the logo's "TOURS & TRAVELS" face) for everything, Light for big type; Amsterdam Laviera, a brush script close to the logo's "Spectrum", for a few signature words. Both self-hosted from FontSpace in `assets/fonts/` |
| Script | Vanilla JavaScript, no dependencies |
| Forms | Formspree |
| Images | WebP in three sizes, made with sharp |
| Hosting | Vercel |

## Run it locally

No build step.

```bash
git clone https://github.com/IshaShaikh-03/spectrum-journeys.git
cd spectrum-journeys
npx serve .
```

Open http://localhost:3000. Opening `index.html` directly also works, but the clean route addresses need a server.

To refresh the README images: `python scripts/readme-shots.py` (Python with Playwright and Chrome).

## Project structure

```text
index.html                 the one-page site
chardham-yatra.html        tour pages (served at /chardham-yatra, /somnath-dwarka, /statue-of-unity;
                           the old /route-* addresses redirect permanently)
somnath-dwarka.html
statue-of-unity.html
404.html
css/main.css               every style
js/main.js                 menu, nav state, years since 2008, the enquiry form
js/journey.js              hero words, line map, routes board, seat plans, tour stops
js/moments/                the two scroll moments (photo chapters, statement)
assets/img/                photos (PNG sources and WebP sizes) and the brand marks
sitemap.xml robots.txt llms.txt site.webmanifest
vercel.json .htaccess      clean URLs on Vercel and Apache
scripts/                   image conversion, README screenshots
```

## Deploy

Pushing to `main` deploys to Vercel. `scripts/`, `docs/` and the README are left out of the deployment by `.vercelignore`.

## The operations app

Spectrum's drivers and office use a separate internal app for duties, fuel and live fleet GPS: `TheAlgo7/spectrum-operations-app` (private).

## Licence

Built for Spectrum Tour &amp; Travel by Gaurav Kumar, [The Algothrim](https://thealgothrim.com). All rights reserved.

The code is public to read and learn from. It is not licensed for reuse, and the photos, logo and company details belong to Spectrum Tour &amp; Travel.
