# Demo Café menu (practice page)

A one-page menu for a small cafe, built with plain HTML, CSS and JavaScript and
written for a phone first. This is a **practice project**: the cafe, the dishes
and the prices are all placeholders. No real business is represented.

Live page: https://karemdawud.github.io/cafe-menu/

## How to run it

Nothing to install and nothing to build.

- Open the live page above, or
- keep the three files in one folder and double-click `index.html`.

## What is on the page

1. A thin bar at the top saying it is a demo.
2. A small header with the name and one line about the place.
3. Category chips that stay at the top while you scroll and jump to a section.
4. Three menu sections, each with dishes, a short description and a price.
5. An order box with WhatsApp and Call buttons.
6. A "Top" button that appears once you scroll down.

## The files

| File | What it does |
| --- | --- |
| `index.html` | The dishes, the prices and the structure. |
| `style.css` | Colours, spacing, the chips and the phone layout. |
| `script.js` | Highlights the chip you tapped and shows the Top button. |

## Turning it into a real page for a real business

1. **Name.** Change "Demo Café" in the header and in `<title>`.
2. **Dishes.** Each dish is one `<article class="item">` block with a name, a
   description and a price. Copy a block to add a dish, delete a block to remove
   one.
3. **Prices.** They are written as `00 EGP` on purpose. Replace them.
4. **Categories.** Each section is one `<section class="menu-section" id="...">`,
   and each chip links to that id with `href="#..."`. If you add a section, add a
   chip with the same name after the `#`.
5. **Phone numbers.** Both buttons use `201000000000`. Replace it with the real
   number, country code first and no plus sign in the WhatsApp link.
6. **Colours.** In `style.css`, the `:root` block at the top holds every colour.
   `--accent` is the green.
7. **Remove the demo bar.** Delete the `<p class="demo-bar">` line once the page
   is for a real business.
