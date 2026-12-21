# Western Skies Pilot’s Guide

**[Read the Pocket Pilots strategy wiki](https://chriscow.github.io/western-skies-pilots-guide/)**

A field guide for pilots choosing their next aircraft and company owners planning a fleet, a base and a daily goal. Independent fan project, unaffiliated with NimbleBit.

- [Buying order](https://chriscow.github.io/western-skies-pilots-guide/#buy) and [aircraft explorer](https://chriscow.github.io/western-skies-pilots-guide/#fleet)
- [Company flying](https://chriscow.github.io/western-skies-pilots-guide/#member) and [ownership calculator](https://chriscow.github.io/western-skies-pilots-guide/#calculator)
- [Company operations](https://chriscow.github.io/western-skies-pilots-guide/#owner) and [base planner](https://chriscow.github.io/western-skies-pilots-guide/#planner)
- [Flight analysis](https://chriscow.github.io/western-skies-pilots-guide/#study) and [sources](https://chriscow.github.io/western-skies-pilots-guide/#sources)

## Run and maintain

Open `index.html` directly or serve this directory with `python3 -m http.server 8000 --bind 127.0.0.1`. Everything needed for the guide is local. GitHub Pages publishes the root of `main`.

Edit the articles in `index.html`. Each article’s ID is its permanent link. Its title and group supply the navigation in `guide.js`. Keep subsection IDs unique. The calculators live in `calculators.js`.

Check [game updates](https://pilots.nimblebit.com/wiki/whats-new.html) before updating prices or rules. In `fleet.js`, verify each fixed-wing shop entry against its individual aircraft page. Keep direct trip time and operating cost paired at 100 nautical miles. The 24 anonymized observations in `study.js` are a historical sample. Document a new sample separately so the comparison remains reproducible.

The cover is an original AI-generated illustration. Local copies of DM Sans and Barlow Condensed include their SIL Open Font Licenses in `assets/`.
