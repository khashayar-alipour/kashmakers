<div align="center">

<img src="assets/banner.svg" alt="KashMakers Studio — Websites that make you look expensive" width="100%">

<br>

# KashMakers Studio

**Premium, conversion-focused websites — strategy, design and development shipped in under 7 days.**

<p>
  <a href="#overview">Overview</a> ·
  <a href="#features">Features</a> ·
  <a href="#screenshots">Screenshots</a> ·
  <a href="#page-sections">Sections</a> ·
  <a href="#getting-started">Getting started</a> ·
  <a href="#contact-form">Contact form</a> ·
  <a href="#deployment">Deployment</a>
</p>

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)](https://developer.mozilla.org/docs/Web/HTML) [![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)](https://developer.mozilla.org/docs/Web/CSS) [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)](https://developer.mozilla.org/docs/Web/JavaScript) [![No build step](https://img.shields.io/badge/build-none-c9f56d?style=flat-square&labelColor=080907)](#getting-started) [![License: MIT](https://img.shields.io/badge/license-MIT-2ea44f?style=flat-square)](LICENSE)

</div>

---

## Overview

KashMakers Studio is the marketing website for a small, senior design-and-build studio with a simple promise: **a complete, premium website live in less than one week**. It takes a visitor from "who are these people?" to "let's book a kickoff" through clear positioning, proof, pricing and a frictionless inquiry form.

The site is **hand-written with no framework, no bundler and no npm install**, split across three clear files: `index.html` for markup, `css/styles.css` for styling and `js/main.js` for behaviour. Open `index.html` and it runs. The design pairs a near-black, chartreuse-accented dark theme (the default) with a warm cream light theme, a floating glass navigation bar, editorial serif accents and restrained motion.

| Detail | Summary |
|---|---|
| **Promise** | Strategy, design and development shipped in under 7 days |
| **Packages** | Launch **$1,499** · Signature **$2,999** · Scale **$5,499** |
| **Stack** | HTML5 · CSS3 · vanilla JavaScript — no framework, no build |
| **Themes** | Dark (default) + light, remembered with `localStorage` |
| **Contact** | Live email delivery through Web3Forms + spam honeypot |
| **Type** | Manrope (sans) + Instrument Serif (editorial accents) |
| **License** | MIT — free to learn from, fork and adapt |

> **Brand line:** "Websites that make you look expensive. And convert like it, too."

---

## Features

### Design & experience
- Custom **dark / light theme** with a chartreuse accent and a warm cream light palette
- **Floating glass navbar** that highlights the section you're viewing
- Glass **mobile menu** with animated open / close states
- Editorial type pairing and oversized display headlines
- CSS-built **browser mockups** for the hero and all four portfolio projects
- Scroll-reveal animations, service-card pointer glow and a client marquee
- Full **responsive** layout for desktop, tablet and small phones
- Respects `prefers-reduced-motion` for visitors who disable animation

### Conversion & content
- Pricing tiers with buttons that **preselect the matching package** in the contact form
- Native `<dialog>` **case-study modal** with project metrics and scope
- FAQ accordion using native `<details>` / `<summary>`
- Availability and response-time cues throughout the contact area
- Contact form with validation, loading state, success panel and inline error recovery

### Engineering
- **Zero dependencies to install** — markup in `index.html`, styles in `css/styles.css`, behaviour in `js/main.js`
- **No inline styles or scripts in the markup** — all CSS lives in one stylesheet and all JS in two small scripts
- Semantic landmarks, skip link, ordered headings and visible focus states
- SEO meta, Open Graph tags, canonical URL and **JSON-LD `ProfessionalService` schema**
- Lazy-loaded below-the-fold imagery with CSS fallbacks
- No tracking scripts, no cookies, no third-party analytics
- Verified with Lighthouse: Accessibility **100**, Best Practices **100**

---

## Screenshots

<p align="center">
  <img src="assets/hero-dark.jpg" alt="KashMakers Studio homepage in the default dark theme" width="49%">
  <img src="assets/hero-light.jpg" alt="KashMakers Studio homepage in the warm light theme" width="49%">
</p>
<p align="center"><sub><strong>Dark theme</strong> (default) and the warm <strong>light theme</strong>.</sub></p>

<p align="center">
  <img src="assets/hero-mobile.jpg" alt="KashMakers Studio homepage on a mobile phone" width="300">
</p>
<p align="center"><sub>The <strong>responsive mobile layout</strong> — same content, reflowed for small screens.</sub></p>

---

## Page sections

| # | Section | Anchor | What's inside |
|---|---|---|---|
| 1 | **Hero** | `#home` | Availability badge, headline, primary CTAs, social proof, animated browser preview |
| 2 | **Services** | `#services` | Strategy & story, premium design, web development, launch & growth |
| 3 | **Process** | `#process` | Four-step, seven-day timeline with guarantees |
| 4 | **Work** | `#work` | Aurelia, Nova, Atlas and Pulse — each opens a case-study modal |
| 5 | **Testimonials** | `#testimonials` | 4.9 / 5 rating summary and three client quotes |
| 6 | **Pricing** | `#pricing` | Launch, Signature and Scale packages with a 7-day guarantee |
| 7 | **FAQ** | `#faq` | Four quick answers about scope, input, ownership and larger builds |
| 8 | **Contact** | `#contact` | Studio details, availability and the working inquiry form |
| 9 | **Footer** | — | Final CTA, sitemap columns, social links and back-to-top |

---

## Tech stack

| Layer | Choice | Why |
|---|---|---|
| Markup | **HTML5** | Semantic, accessible, no templating required |
| Styling | **CSS3 + custom properties** | Theme tokens, container queries, gradients and motion without a framework |
| Behaviour | **Vanilla JavaScript (ES6+)** | Small, dependency-free interactions |
| Fonts | [Manrope](https://fonts.google.com/specimen/Manrope) + [Instrument Serif](https://fonts.google.com/specimen/Instrument+Serif) | Modern sans paired with an editorial serif |
| Icons | [Bootstrap Icons 1.11.3](https://icons.getbootstrap.com/) via jsDelivr | Lightweight icon set loaded from CDN |
| Imagery | [Unsplash](https://unsplash.com/) | Editorial photography for the hero and portfolio mockups |
| Forms | [Web3Forms](https://web3forms.com/) | Serverless form delivery straight to email |
| Hosting | Any static host | GitHub Pages, Netlify, Vercel, Cloudflare Pages… |

**No build tools, package manager or database are required.**

---

## Project structure

```text
kashmakers/
├── index.html          # Page markup, metadata and content
├── css/
│   └── styles.css      # All styles: theme tokens, layout, components, responsive rules
├── js/
│   ├── theme-init.js   # Applies the saved theme before first paint (no flash)
│   └── main.js         # Nav, theme toggle, reveals, modals, pricing and form logic
├── assets/             # README banner and screenshots
│   ├── banner.svg
│   ├── hero-dark.jpg
│   ├── hero-light.jpg
│   └── hero-mobile.jpg
├── README.md           # You are here
└── LICENSE             # MIT
```

---

## Getting started

### 1. Clone the repository

```bash
git clone https://github.com/khashayar-alipour/kashmakers.git
cd kashmakers
```

### 2. Open the site

Double-click `index.html`, or serve it locally:

```bash
# Python 3
python -m http.server 8000

# or with Node.js
npx serve .
```

Then visit **http://localhost:8000**.

> An internet connection is needed for Google Fonts, Bootstrap Icons and the Unsplash photography. Everything else is local.

---

## Theming

The theme is controlled by the `data-theme` attribute on `<html>`:

```html
<html lang="en" data-theme="dark">  <!-- default -->
<html lang="en" data-theme="light"> <!-- warm cream theme -->
```

- The toggle stores the choice under the `km-theme` key in `localStorage`.
- `js/theme-init.js` is loaded synchronously in `<head>` and applies the saved theme **before paint**, preventing a flash of the wrong theme.
- All colours are CSS custom properties in `css/styles.css`. Change them in `:root` (dark) and `[data-theme="light"]`:

| Token | Purpose |
|---|---|
| `--bg`, `--bg-soft`, `--bg-elev` | Page and elevated surfaces |
| `--text`, `--text-soft`, `--muted` | Text hierarchy |
| `--accent`, `--accent-strong`, `--accent-text` | Chartreuse accent family |
| `--accent-soft`, `--accent-glow` | Tinted backgrounds and glows |
| `--line`, `--line-strong` | Borders and dividers |
| `--container` | Max content width (`1180px`) |
| `--font-sans`, `--font-serif` | Type families |

When changing the accent, update the matching values in **both** theme blocks, and adjust the `<meta name="theme-color">` value in `<head>`.

---

## Contact form

The inquiry form is **live** and sends real email through [Web3Forms](https://web3forms.com/).

- **Endpoint:** `https://api.web3forms.com/submit`
- **Access key:** stored in the hidden `access_key` input in `index.html` (public by design)
- **Visitor fields:** name, email, company (optional), package, budget, message, consent
- **Hidden metadata:** `subject`, `from_name`, and a `botcheck` honeypot for spam
- **Success flow:** client-side validation → disabled button + spinner → `fetch` POST → success panel
- **Failure flow:** friendly inline error with a direct email fallback, retry without losing input
- **No-JS fallback:** the form's native `action` and `method` still post directly to Web3Forms

Submissions are delivered to the inbox connected to the Web3Forms account. To use a different inbox, create a new form at Web3Forms and replace the hidden access key. Extra spam protection and form rules can be configured from the Web3Forms dashboard.

---

## Accessibility and performance

- **Lighthouse:** Accessibility **100** · Best Practices **100** · SEO **83** on the last local audit
  - The SEO deduction is only the missing `robots.txt` in the local `file://` test; the page already ships a meta description, Open Graph tags, canonical URL and JSON-LD.
- Skip-to-content link and semantic landmarks
- Sequential heading order and descriptive `alt` text
- Visible keyboard focus styles throughout
- `aria-expanded` mobile menu and `aria-current` navigation state
- Labelled `<dialog>` case-study modal with an explicit close button
- `prefers-reduced-motion` support and an `IntersectionObserver` fallback
- Lazy-loaded below-the-fold images and no heavy JavaScript framework

---

## Deployment

### GitHub Pages

1. Open **Settings → Pages** in this repository.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select branch **`main`** and folder **`/ (root)`**.
4. Save, then wait for the site to publish at:

```text
https://khashayar-alipour.github.io/kashmakers/
```

No build command or output directory is needed.

### Other static hosts

The site works on any static host. If asked for build settings, use:

| Setting | Value |
|---|---|
| Build command | *(none)* |
| Output / publish directory | `/` |
| Framework preset | Static / None |

> Before going live on a custom domain, update the canonical URL, Open Graph URL and JSON-LD `url` in `<head>` (they currently reference `https://kashmakers.studio/`).

---

## Customization

| What | Where |
|---|---|
| Colours & theme tokens | `:root` and `[data-theme="light"]` in `css/styles.css` |
| Fonts | Google Fonts `<link>` in `index.html` and `--font-sans` / `--font-serif` |
| Hero copy & CTAs | Markup inside `#home` in `index.html` |
| Services | `.services-grid` inside `#services` in `index.html` |
| Process & guarantees | `#process` in `index.html` |
| Prices & package features | `.pricing-grid` inside `#pricing`, plus JSON-LD `priceRange` |
| Testimonials | `.testimonial-grid` inside `#testimonials` |
| Portfolio cards | Four `.project-card` articles inside `#work` |
| Case-study modal content | `projectData` object in `js/main.js` |
| Form recipient | Hidden `access_key` in `#contact-form` in `index.html` |
| Email address | Contact section and footer |
| Social links | `.socials` in the footer |
| SEO metadata | `<head>` — title, description, Open Graph, canonical, JSON-LD |

---

## Browser support

Built for modern evergreen browsers: **Chrome, Edge, Firefox and Safari**. It uses CSS custom properties, container queries for the portfolio mockups, `backdrop-filter` for the glass surfaces, `<dialog>` and `IntersectionObserver`. Older browsers still receive readable content, but the richest visual effects may be reduced.

---

## Roadmap

- [x] Responsive single-page design
- [x] Dark and light themes with persistence
- [x] Working contact form with email delivery
- [x] Case-study modal and FAQ
- [ ] Publish with GitHub Pages
- [ ] Replace demo projects and testimonial content with real client work
- [ ] Connect a custom domain
- [ ] Add a journal / insights section
- [ ] Wire the portfolio to a CMS
- [ ] Add privacy-friendly analytics and conversion tracking

---

## License

Released under the **MIT License** © 2026 Khashayar Alipour. See [LICENSE](LICENSE) for details.

---

## Contact

**KashMakers Studio** — premium websites, shipped in a week.

- **Email:** [hello@kashmakers.studio](mailto:hello@kashmakers.studio)
- **GitHub:** [@khashayar-alipour](https://github.com/khashayar-alipour)
- **Repository:** [khashayar-alipour/kashmakers](https://github.com/khashayar-alipour/kashmakers)

Currently booking **two projects per month**.

<div align="center">
  <br>
  <sub>Designed &amp; built in-house · Live in 7 days. Obviously.</sub>
</div>
