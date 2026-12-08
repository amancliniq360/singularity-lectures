# A Singularity Workshop Lectures

The Season 04 lecture page: one static page, no build step, no dependencies except the web fonts.

## Run it

Open `index.html` in a browser, or serve the folder:

```sh
python3 -m http.server 8000
# then open http://localhost:8000
```

## Files

| File | What it holds |
| --- | --- |
| `index.html` | The page: hero, next lecture, schedule, evening format, archive, practical details, footer |
| `styles.css` | Tokens, layout, components, breakpoints |
| `script.js` | Validates the reserve form and composes a seat request in the visitor's mail app |

## Design

Warm paper `#F7F2E8`, ink `#17140E`, brick accent `#B23A20`; Fraunces for display, Inter for text, IBM Plex Mono for labels and dates. One page, fluid from 320px up: three-column rows become stacked rows under 860px.

## The reserve form

There is no backend. On submit the page checks the fields and opens a prefilled `mailto:` to `lectures@singularity.workshop`. Point it at a real endpoint in `script.js` when there is one.

## Before publishing

- Replace the contact address, speaker names and the archive links with the real ones.
- The readings, tickets and recordings are not built yet; the archive cards and the `.ics` link are placeholders.
