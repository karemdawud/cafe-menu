# Nadwa: cafe menu page

A menu page for a small cafe: the full menu with filter chips, a note on how the
coffee is made, the address and a booking button. Plain HTML, CSS and a little
JavaScript. No frameworks, no build step.

**This is a sample project.** Nadwa is a fictional cafe, built as a portfolio
piece. The address and phone number are invented. The prices are typical Cairo
prices for 2026.

The live page: https://karemdawud.github.io/cafe-menu/

## The files

| File | What it is |
| --- | --- |
| `index.html` | The words: header, hero, the menu, the coffee note, find us, footer. |
| `style.css` | How it looks: colours, type, the two menu columns, the phone layout. |
| `script.js` | Two jobs: the phone menu, and the filter chips. |
| `README.md` | This file. |

## What is on the page

1. **Sample notice.** The black line at the top, so nobody mistakes it for a real cafe.
2. **Header.** The name, the Arabic line under it, three links and a Book a table button.
3. **Hero.** One line about the place, a short paragraph, two buttons and a row of facts.
4. **The menu.** Five groups with a row of chips above them: All, Breakfast,
   Sandwiches, Coffee, Cold drinks, Sweets. The chips hide and show the groups.
5. **How we make the coffee.** Three short notes.
6. **Find us.** Address, hours table, WhatsApp and phone.
7. **Footer.** The sample note and a link back to the portfolio.

## How to change the menu

Each group is one `<section class="menu-group">` with a `data-category` that the
chips use. Inside it, each dish is one `<li>`:

```html
<li>
  <span class="item-name">Shakshuka</span>
  <span class="price">185 EGP</span>
  <span class="item-note">Two eggs baked in tomato and pepper sauce, with baladi bread.</span>
</li>
```

To add a whole new group (say, juices), copy a `<section class="menu-group">`
block, give it a new `data-category`, and add a matching chip:

```html
<button class="chip" type="button" data-filter="juices">Juices</button>
```

The two names must match exactly.

## How to change the hours and the address

- The hours are in the table inside `<section id="find-us">`, and again in the
  hero facts at the top.
- The address is the first block in that section.
- The booking links all point at `https://wa.me/201000000001`. Replace that
  number with a real one, in international form with no plus sign and no spaces.

## How to change the colours

The first block of `style.css` holds every colour:

```css
:root {
  --bg: #f7f5f0;      /* the page behind everything */
  --surface: #ffffff; /* cards and the header */
  --tint: #eef0e8;    /* the tinted band */
  --ink: #1b2420;     /* the main writing */
  --muted: #616b63;   /* smaller, greyer writing */
  --line: #dcdcd2;    /* thin borders */
  --accent: #1f4d3f;  /* links, buttons, prices, chips */
}
```

## How the live page updates

GitHub Pages builds this site from the repository. Commit a change and the live
page updates by itself in about a minute.
