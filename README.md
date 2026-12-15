# Zahra - a fictional coffee shop page

A full one-page site for a small coffee shop that doesn't exist: hero, menu, story, a mosaic photo wall, opening hours and a contact form. The point of this one was layout and CSS, not JavaScript - the whole page runs on about 100 lines of JS for the mobile menu and form validation.

**Live:** https://mohamed-esmat-soliman.github.io/zahra-coffee/

## Run it locally

Open `index.html`, or:

```bash
python3 -m http.server 8000
```

> Zahra is invented. The address, the prices, the two owners and the reviews are made up, and the footer says so.

## What's in it

- **Sticky header** with an underline-on-hover nav and a mobile panel that collapses only when JavaScript is available - with JS off you still get a usable horizontal nav.
- **Fluid type** with `clamp()` throughout, so the headline scales between phone and desktop without breakpoints for every size.
- **Menu** as a CSS grid with a dotted leader between the dish and its price, and the description on a second line spanning the row.
- **Mosaic gallery** built with `grid-template-columns` plus row/column spans, falling back to one column on a phone. The "photos" are layered CSS gradients - no image files, so the page weighs nothing.
- **Contact form** with inline validation: each field has its own error line, `aria-invalid` and a `.has-error` class, and the form says plainly that it is a demo with no server behind it.
- **Small touches**: skip link, `:focus-visible` rings, `scroll-margin-top` so anchor links don't hide under the sticky header, `prefers-reduced-motion` respected, and no horizontal scroll at 320px.

## How it works

`index.html` is plain semantic markup: `<header>`, `<main>`, one `<section>` per block, `<figure>` for the gallery tiles, a real `<table>` with a `<caption>` for the hours. `style.css` does the rest with custom properties at the top:

```css
:root {
  --cream: #fbf6ef;
  --ink: #2a1a12;
  --accent: #c2542b;
  --serif: "Iowan Old Style", Georgia, serif;
}
```

`main.js` only does two things: it toggles `.is-open` on the nav (keeping `aria-expanded` in sync, closing on Escape and on link click), and it validates the three form fields with a small rules table, one validator per field.

## Concepts this covers

- CSS custom properties for colour, type and spacing
- `clamp()` fluid type that scales without a breakpoint for every size
- CSS Grid for the menu and an explicit mosaic for the gallery
- a mobile nav that degrades to a usable nav without JavaScript
- focus management: skip link, `:focus-visible`, Escape to close
- form validation with `aria-invalid`, per-field errors and a status message
- `prefers-reduced-motion` and no horizontal scroll at 320px

## What I'd add next

- Real photography, compressed and served as `srcset`.
- A small menu filter (espresso / filter / kitchen) for phones.
- `prefers-color-scheme: dark` using the same custom properties.

## Honest note

This is a learning build, written with help while studying. It is practice work, not production code, and I'm not claiming professional experience from it.
