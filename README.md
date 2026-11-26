# isaac-asf.github.io

My personal site, hosted with GitHub Pages at https://isaac-asf.github.io

Plain HTML, CSS and JavaScript. There is no build step.

## Structure

| File | Purpose |
| --- | --- |
| `index.html`, `about.html`, `projects.html`, `contact.html` | The pages |
| `style.css` | All styling (animated background, typography, navbar, cards) |
| `common.js` | Injects the background and navbar on every page, handles the mobile menu, active link and scroll-reveal |
| `favicon.svg` | Site icon |
| `media/` | Images (for example `pattern.png`, the background overlay) |

## Adding a page

1. Copy an existing page, for example `about.html`, and edit the title, description and content.
2. Add the page to the `links` list at the top of `common.js`.

## Notes

- Elements with `class="reveal"` fade in on scroll. Direct children of `<main>` do this automatically.
- Animations are turned off for visitors who prefer reduced motion.
