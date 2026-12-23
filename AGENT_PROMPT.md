# AGENT PROMPT: Interior Design Studio Portfolio with Consultation Booking

## Step 0: Work inside this folder
This `AGENT_PROMPT.md` is already inside the project folder `interior-design/`. Write every file **inside this same folder**. Do not create another project folder.

```
interior-design/
├── AGENT_PROMPT.md     # this file (leave it)
├── README.md           # how to customise this theme (brand, colours, data, WhatsApp)
├── index.html          # landing (hero, projects, services, process, packages, reviews, footer)
├── project.html        # project case study (reads ?id=...) with before/after slider
├── consult.html        # consultation booking → WhatsApp
├── policy.html         # privacy, terms, refund and booking policy (tabs)
└── assets/
    ├── CREDITS.md      # source + licence of every online image/video used
    ├── css/style.css   # design tokens (CSS variables), motion, animations
    ├── img/            # fallback SVGs, logo, favicon
    └── js/
        ├── config.js   # brand, WhatsApp number, package prices, storage keys (EDIT HERE ONLY)
        ├── projects.js # projects, services, process steps, packages, testimonials (+ asset URLs)
        ├── app.js      # landing UI (filters, masonry, before/after, lightbox)
        ├── project.js  # case study page logic
        └── consult.js  # booking form + WhatsApp message
```

## Goal
An editorial **interior design studio** site for Dhaka apartments, duplexes and offices: a portfolio of real rooms with before/after sliders, a service menu (full design, single room, kitchen, office, 3D visualisation), a transparent process, package pricing per sq ft, and a **consultation booking** that captures space size, budget band and preferred time, then sends everything on WhatsApp. Follow-ups are manual. No backend.

## Quality bar: this is a premium, sellable theme
This site is sold as a **commercial website theme**, so it must look and feel like a top template on a premium marketplace, not a quick demo.
- **Own visual identity.** Follow the design direction below exactly. It must not look like a generic Tailwind starter (no default blue, no everything-centred layouts, no same-size card grids everywhere). Use asymmetric layouts, overlapping elements, bold type moments and generous whitespace.
- **Design tokens in one place.** Put colours, fonts, radius and shadows in `tailwind.config` (inline `<script>` before the Tailwind CDN loads its config) **and** as CSS variables in `style.css`, so a buyer can rebrand the whole theme by changing a few values.
- **Typography.** Maximum two font families. Fluid sizes with `clamp()`. Tight letter-spacing on large headings, comfortable line-height (1.6–1.7) on body text, max ~70 characters per line.
- **Spacing and depth.** 8px spacing rhythm, consistent radius, layered soft shadows, subtle borders. Sections breathe (96–128px vertical padding on desktop).
- **States.** Every interactive element has hover, `focus-visible`, active and disabled states. Design empty, error, loading and success states too.
- **Micro-interactions.** Where the site has a bag/basket: "fly to bag" animation + badge bump and an "Added ✓" button state. Everywhere: button press feedback, image fade-in on load, smooth drawer and accordion, animated toasts. Animate only `transform` and `opacity`, 150–600ms, custom easing (`cubic-bezier(.22,1,.36,1)`), parallax through `requestAnimationFrame`.
- **Mobile first.** Full-screen mobile menu with staggered links, sticky bottom action bar on detail pages, 44px minimum tap targets, no horizontal scroll at 360px.
- **Real content.** No lorem ipsum. Write realistic Bangladesh-context copy, names and prices (৳). Prices formatted with Bangladeshi grouping (`৳1,25,000`).
- **Consistency.** Header, footer, drawer, WhatsApp bubble and toasts look and behave identically on every page.
- **SEO and sharing.** Unique `<title>` and meta description per page, Open Graph tags, favicon (SVG), and JSON-LD structured data that fits the business.
- **Accessibility.** WCAG AA contrast, semantic landmarks, `alt` text, `aria-label` on icon buttons, keyboard navigation, focus trap in drawer and modals, `Esc` closes overlays, respect `prefers-reduced-motion`.
- **Performance.** No heavy libraries. Lazy-load images, set `width`/`height` to avoid layout shift, size CDN images through URL parameters.

## Dual theme: light and dark (required)
Every page ships with **both a light and a dark theme** of equal quality. Neither may look like an afterthought.
- The palette in the design direction defines this theme's **default** mood. Design the other theme as a true counterpart with the same identity (same accent hues, tuned for contrast). It must not be a simple colour inversion.
- Tailwind `darkMode: 'class'` on `<html>`. All colours come from CSS variables (`--bg`, `--surface`, `--surface-2`, `--text`, `--muted`, `--border`, `--primary`, `--accent`, `--shadow` …) defined for `:root` and `.dark`, and mapped into `tailwind.config` colours, so components never hardcode a theme colour.
- **Theme toggle** in the navbar and mobile menu (sun/moon icon with a smooth rotate/morph animation). First visit follows `prefers-color-scheme`; the choice is saved in `localStorage` (`<prefix>.theme.v1`) and shared by all pages.
- **No flash:** a tiny inline script in `<head>` (before CSS paints) applies the saved/system theme class. Theme changes cross-fade colours in ~250ms (respect reduced motion).
- Check both themes for: AA contrast, glass/blur panels, shadows (softer glows in dark, real shadows in light), borders, 3D glare highlights, image overlays and gradients on photos, form fields, focus rings, SVG charts/maps/icons, toasts, drawer, WhatsApp bubble, footer, empty/success states and the logo (provide light and dark variants).
- Set `<meta name="theme-color">` for both schemes and update it on toggle. Print styles (`@media print`) always use the light theme.

## Tech rules (strict)
- Pure HTML, CSS, vanilla JavaScript. No frameworks, no build tools, no three.js.
- Tailwind CSS via CDN: `https://cdn.tailwindcss.com` (configure theme tokens with `tailwind.config`).
- Lucide icons via CDN, pinned: `https://unpkg.com/lucide@0.460.0/dist/umd/lucide.min.js`. Call `lucide.createIcons()` after every dynamic render.
- Google Fonts: "Lora" or "Fraunces" for headings, "Inter" for body, "Hind Siliguri" for Bangla words.
- Opens by double-clicking `index.html`, no server needed (no `fetch` of local JSON; data lives in JS files).
- Fully responsive (test at 360px, 768px, 1024px, 1440px).


## Proven patterns to reuse (reference theme)
A reviewed theme in this kit already solves the shop mechanics well: `shopkhana/` in this repo (branch `main`: https://github.com/SyedAmirAli/templates/tree/main/shopkhana) (read `js/store.js`, `js/checkout.js` and the scripts at the bottom of `index.html` and `product.html`). **Learn the patterns, do not copy its look, copy or brand.**
- **One shared store module** (an IIFE exposing a small API on `window`, e.g. `window.Store = { add, setQty, remove, clear, entries, count, subtotal, toast, onChange }`) used by every page, so the bag, badges and drawer stay in sync.
- **Event delegation with data attributes** (`data-add`, `data-inc`, `data-dec`, `data-remove`, `data-wish`, `data-open-drawer`) on `document`, so dynamically rendered cards work without re-binding.
- **Safe storage:** versioned keys (`brand.cart.v1`), every `localStorage` read/write wrapped in `try/catch`, parsed data validated before use, unknown IDs dropped.
- **Escape every string** inserted with `innerHTML` through an `esc()` helper (names, notes, data fields).
- **Saved details:** a profile that pre-fills the form, plus up to 6 saved addresses/contacts shown as pick-cards ("Use this" / delete), de-duplicated by phone + address; a "save for next time, stays in this browser only" checkbox.
- **Forms:** 16px input text on mobile (prevents iOS zoom), correct `type`, `inputmode` and `autocomplete`, Bangladesh district `<select>`, inline errors in one error box that scrolls into view.
- **Overlays:** drawer/modal/menu share one scrim, lock body scroll only while any overlay is open, return focus to the trigger on close, `Esc` closes the top one.
- **Listing UX:** search with a removable query chip, live result count, filter reset, a designed "nothing found" state, "Show more" pagination, sort select.
- **Detail UX:** hover magnifier on desktop, full-screen image viewer with arrows/swipe, tabs, related items, a "recently viewed" strip from `localStorage`.
- **Engagement:** infinite trust/announcement marquee that pauses on hover, countdown timers, progress bars (e.g. "% claimed" / "% funded"), testimonial slider, reviews with "load more", newsletter/WhatsApp opt-in.


## Images and video assets (important)
- When the design needs photos, product shots, avatars, backgrounds or a hero video, **search the internet and use copyright-free assets loaded straight from their CDN**. Do not download them into the project.
- Allowed sources: **Unsplash** (`images.unsplash.com`), **Pexels** (`images.pexels.com`, `videos.pexels.com`), **Pixabay** (`cdn.pixabay.com`), **Mixkit** (free video). For avatars use Unsplash portraits or `i.pravatar.cc`.
- **Every asset must match its context.** Living rooms show warm minimal interiors with natural light, kitchens show handleless cabinets and stone worktops, bedrooms show soft linen and wood, offices show calm workstations, and each project needs a matching "before" photo for the slider. Keep a warm-neutral, film-photography mood: oak, clay, linen, soft shadow, no harsh HDR.
- Open every URL once to confirm it loads and shows the right subject. Add size parameters (for example `?w=900&q=80&auto=format&fit=crop`) so pages load fast.
- No assets from Google Images, brand websites, watermarked stock, or anything that needs attribution you cannot give. No real brand logos.
- Every `<img>` needs `alt` text, `loading="lazy"` (except the hero), and an `onerror` fallback to a local SVG in `assets/img/`. Videos need a `poster` and `muted autoplay loop playsinline`.
- List every asset in `assets/CREDITS.md` (URL, source, what it shows, licence).

## Design direction: "Quiet Material"
- Mood: editorial, tactile, confident. Warm bone `#F6F1EA`, clay `#C87955` (accent), deep olive `#3C4A3E` (primary), charcoal `#1B1A17`, muted sand `#E7DED1`.
- Big serif display (Fraunces or Instrument Serif) with tight tracking, generous whitespace, thin rules, numbered section labels like `01 — Projects`.
- **Hero signature:** a full-bleed interior photo with a slow parallax and an offset type block that overlaps the image edge; a small vertical caption strip on the side.
- **Project cards:** masonry grid, image zoom on hover with a caption slide-up, room-type chips, square-metre and location meta.
- **Before/after slider:** draggable divider with a keyboard-accessible range fallback.
- Process shown as a numbered editorial list, packages as a comparison table with a highlighted middle tier.

## Landing page sections (index.html)
1. Navbar: logo, links (Projects, Services, Process, Packages, Contact), **"Book a consultation"**, theme toggle.
2. Hero with parallax interior, offset headline, studio blurb and two CTAs.
3. Numbers strip: projects delivered, sq ft designed, years, cities.
4. **Projects** masonry with room filters (Living, Kitchen, Bedroom, Office, Retail) and "Show more".
5. Before/after showcase block.
6. **Services** list with icon, one-line promise and "from ৳" price.
7. **Process**: 01 Consultation → 02 Concept & moodboard → 03 3D visualisation → 04 Material selection → 05 Execution supervision → 06 Handover.
8. **Packages** comparison table (Essential / Signature / Bespoke) with what's included.
9. Studio team, press mentions, testimonials slider.
10. FAQ, service area, **big footer**.

## Data (projects.js)
```js
projects: [{ id, title, room, location, area, year, cover, before, after, gallery: [], brief, approach: [],
             materials: [], scope, duration, budgetBand, featured }]
services: [{ id, name, icon, promise, priceFrom, includes: [] }]
process: [{ step, title, text, weeks }]
packages: [{ id, name, pricePerSqft, minArea, features: [], popular }]
testimonials: [{ name, area, text, photo, rating }]
faq: [{ q, a }]
```

## Config (config.js): the owner edits only this
```js
const CONFIG = {
  brand: { name: "YOUR STUDIO", tagline: "Interiors that feel lived in" },
  refPrefix: "ID",
  whatsappNumber: "8801817807594",
  currency: "৳",
  consult: { fee: 2000, duration: "90 minutes", modes: ["Studio visit", "On site", "Video call"] },
  budgetBands: ["Under ৳5 lakh", "৳5–15 lakh", "৳15–40 lakh", "৳40 lakh+"],
  storageKeys: { draft: "id.draft.v1", history: "id.history.v1", theme: "id.theme.v1" }
};
```
Never hardcode these values anywhere else. Read them everywhere through `CONFIG`.

## Project page (project.html?id=...)
- Full-bleed cover with title, location, year and area; sticky meta rail on desktop.
- Brief, approach as a numbered editorial list, materials as labelled swatch chips, scope, duration, budget band.
- Gallery with keyboard-accessible lightbox (arrows, `Esc`, swipe) and captions.
- Before/after slider for this project, "Next project" preview, and a "Discuss a similar space" CTA that pre-selects the project in the consultation form. Designed not-found state.

## Consult page (consult.html)
- Multi-step form with progress bar: 1. Space (apartment/duplex/office/retail, area in sq ft, rooms). 2. Scope (full design / single room / kitchen / office) and package. 3. Budget band and timeline. 4. Details (name, phone, area, preferred mode, preferred date/time, note, optional floor-plan upload). 5. Review: consultation fee from config and a required **TrxID** when paying in advance (or "pay after confirmation" option from config).
- Draft auto-saves and restores; time slots come from config so nothing is invented.
- WhatsApp message:
  ```
  🛋️ CONSULTATION BOOKING — Ref: ID-261114-K7Q2
  👤 Name: ... · 📞 ... · 📍 Dhanmondi
  🏠 Space: Apartment · 1,450 sq ft · 3 bed
  🎯 Scope: Full design · Package: Signature
  💰 Budget: ৳15–40 lakh · 🗓️ Timeline: 3–4 months
  🕒 Preferred: Sat 11:00 · Mode: On site
  🧾 Consult fee: ৳2,000 · bKash · TrxID: ...
  📎 Floor plan: attached
  Time: <date/time>
  ```
- Success screen with reference ID and a "what happens next" list.
## WhatsApp handoff and bubble
- Every order/booking opens `https://wa.me/<CONFIG.whatsappNumber>?text=<encodeURIComponent(message)>` in a new tab. Nothing is sent until the customer presses send in WhatsApp. The owner confirms and manages everything **manually** on WhatsApp (+8801817807594).
- Build the message with line breaks and emoji exactly in the format shown in this prompt, skip empty optional fields, and include each item's ID so the owner can identify it.
- Every submission gets a **reference ID** (prefix from config + date + 4 random characters, e.g. `GH-261114-K7Q2`) shown on the success screen and written at the top of the message. Keep the encoded message under ~1,800 characters (shorten long lists) so `wa.me` never breaks.
- Success screen: animated check, the reference ID, an **"Open WhatsApp again"** button (same link) and a "Continue" button. Save the last 20 submissions in `localStorage` as a simple local history.
- Next to the send button: a short line saying nothing is charged or published here, and links to the terms and privacy tabs of `policy.html`.
- **Floating WhatsApp bubble** on every page: fixed bottom-right, official WhatsApp green, soft pulse ring, tooltip ("Planning a room makeover?") on hover and once after 4s on first visit. Opens `wa.me/<number>?text=Assalamu%20alaikum%2C%20I%20would%20like%20to%20discuss%20an%20interior%20project`. It must never overlap back-to-top, toasts or the mobile sticky bar.

## Big footer
Dark, rich, multi-column footer (it is a selling point of the theme):
- Brand column: logo, short about text, social icons (Facebook, Instagram, YouTube, TikTok, WhatsApp).
- Studio column, Work column, Help column (consultation, packages, process, warranty, FAQ).
- Contact column: WhatsApp +8801817807594 (click to chat), phone, email and address placeholders, opening hours.
- A "Our process" mini strip and a WhatsApp CTA ("Send your floor plan on WhatsApp").
- Bottom bar: copyright with auto year, links to `policy.html` tabs, payment/service badges as styled text chips (no real brand logos), back-to-top button.

## policy.html and README.md
- `policy.html`: same header/footer, tabbed or sticky side-nav sections (Privacy, Terms, Refund/Return, Delivery or Booking policy) written for this business. Tabs are linkable with a hash (`policy.html#refund`).
- `README.md`: for theme buyers. Explain the file structure, how to change brand name, colours (tokens), fonts, WhatsApp number, charges, how to add or edit items in the data file, how to replace images, and how to deploy to any static host.

## Quality checklist (verify every item before finishing)
- [ ] All files are inside `interior-design/`; works by opening `index.html` directly; no console errors.
- [ ] Design follows the direction in this prompt and does not look like a generic template.
- [ ] Every image/video is a related, copyright-free CDN asset that loads; fallbacks work; `assets/CREDITS.md` complete.
- [ ] Lucide icons render everywhere, including dynamic content.
- [ ] 3D effects smooth on desktop; graceful fallback on touch devices and with reduced motion.
- [ ] Light and dark themes both polished; toggle saved across pages; no flash on load; system preference respected.
- [ ] Before/after slider works with pointer, touch and keyboard.
- [ ] Masonry grid has no layout jump; images reserve space with width/height.
- [ ] Package table math (price per sq ft × area) matches the data file.
- [ ] Consultation slots, fee and modes all come from config.
- [ ] WhatsApp messages correctly encoded with every detail; bubble on all pages.
- [ ] Saved customer details persist and auto-fill; "clear saved details" works.
- [ ] Keyboard, focus states, aria-labels, contrast AA; meta, Open Graph, JSON-LD present.
- [ ] Layout checked at 360px, 768px, 1024px, 1440px; no horizontal scroll.
- [ ] README.md and policy.html complete; config and data files clean and commented.

## Output
Build in this order: `index.html` → `project.html` → `consult.html` → `policy.html` → `README.md`. Finish each page completely before starting the next. Write all files in full (no "add code here" placeholders, no TODOs). Finish with a short summary of the files and how to change: WhatsApp number, brand name, colours, fonts, package prices, consultation fee and how to add projects.
