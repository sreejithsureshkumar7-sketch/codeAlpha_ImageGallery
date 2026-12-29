# CodeAlpha_ImageGallery

**Task 1 — Image Gallery** for the CodeAlpha Frontend Development Internship.

- **Intern:** Sreejith S
- **Student ID:** CA/DF1/554222
- **Domain:** Frontend Development
- **Batch:** 15 December 2026 – 15 January 2027

## What it does

A responsive photo gallery with 12 photos in three categories (Nature, City, Details):

- Category filter buttons (All / Nature / City / Details) with a live photo count
- Hover effect on every card: photo zoom, lift shadow, and a zoom icon
- Lightbox viewer with previous / next buttons, photo title, category, and a position counter (for example `3 / 5`)
- Lightbox navigation follows the **filtered** set — filter to Nature and the arrows cycle only through nature photos
- Keyboard support: `←` / `→` to move, `Esc` to close, `Tab` stays inside the viewer
- Graceful states: an empty-category message and a clear error message if a photo fails to load
- Fully responsive down to a 360px phone screen; all buttons are at least 44px touch targets

## Tech used

Plain HTML, CSS and JavaScript — no frameworks, no build step. Photos are served from [picsum.photos](https://picsum.photos) using fixed photo IDs, so the same images load every time.

## How to run

Open `index.html` in any browser. An internet connection is needed for the photos to load.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Page structure: header, filters, gallery grid, lightbox |
| `style.css` | Layout, hover effects, transitions, responsive rules |
| `script.js` | Photo data, filtering, lightbox and keyboard logic |

## Design

Warm Editorial style: cream `#FAF6ED` ground, sand `#EDE3D0` surfaces, deep forest green `#1C3A2E` primary, terracotta `#C96F4A` accent (darkened `#A84E2B` for small text and filled buttons, for WCAG AA contrast), ink `#22201C` text. Fraunces serif display headings with an italic terracotta accent, Inter for body text — both from Google Fonts, with Georgia/system fallbacks so the page still looks right offline. Flat design: 1px borders, pill buttons, no gradients or glow.

## What I learned

Building the filter and lightbox around one shared "visible photos" list, so navigation can never drift out of sync with what is on screen; handling keyboard focus properly in a modal dialog; and designing hover, empty and error states instead of only the happy path.
