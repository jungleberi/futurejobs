# FUTUREJOBS™

A satirical job board of the least sensible jobs of the future.

**Live site:** <https://jungleberi.github.io/futurejobs/>

Every role is based on a real public statement by a politician, technology
executive, civil servant or celebrity. Every salary, company, location,
requirement, statistic and sensibility score is invented.

## What's here

- `index.html` — the job board: 12 roles, filters, search, expandable details,
  provenance quotes.
- `sources.html` — every quote used on the site, with a link.
- `styles.css` — the visual system: near-black, acid lime, Space Grotesk,
  orbital hero, responsive cards.
- `app.js` — the 12 listings, filters, search, sort and the fake apply toast.

## Run locally

Open `index.html` in a browser, or serve the folder:

```
python -m http.server 8765 --bind 127.0.0.1
```

Then visit <http://127.0.0.1:8765/>.

## Fact vs. invention

The quotes are real and linked on `sources.html`. Everything else — salaries,
companies, locations, requirements, statistics, sensibility scores and
testimonials — is satire. No vacancies exist.

The full research note lives in a separate private repository; this public
site contains only the material needed to read and check the board.
