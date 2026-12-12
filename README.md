# UCSD For Safe AI

A one-page static site. No build step and no dependencies.

- `index.html`: all content
- `styles.css`: design tokens and layout
- `main.js`: mobile menu, FAQ accordion, quote ticker

## Run locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Before launch

Each item is marked `TODO` in `index.html`, or noted here.

- [ ] Signal group: the "Join the group chat" card and Signal mentions are removed for now; add them back with the invite link
- [ ] Confirm the referral code in the Our Futures First link
- [ ] Check the bill summaries against the official text on leginfo.legislature.ca.gov
- [ ] San Diego reps feature: the "Call your reps" card shows "Coming soon" until it is built
