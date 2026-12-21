# Western Skies Pilot’s Guide

**[Open the Pocket Pilots strategy guide for Western Sky pilots](https://chriscow.github.io/western-skies-pilots-guide/)**

One of our pilots earned $1,646 for flying mail from Snohomish to Port Townsend. That delivery also won the airport for Western Sky. Sometimes the job that helps the crew most is a few rows down the board.

[Plan your next flight](https://chriscow.github.io/western-skies-pilots-guide/#member) if you’re deciding where to go today. If you have a little longer, follow one of our flights through the guide.

- [Flying over Puget Sound](https://chriscow.github.io/western-skies-pilots-guide/#study) shows what the pilot kept and what went to the company on 24 jobs. Try the [pay calculator](https://chriscow.github.io/western-skies-pilots-guide/#calculator) with a receipt of your own.
- [Choosing the next plane](https://chriscow.github.io/western-skies-pilots-guide/#buy) explains why we’d keep the Swallow even after buying a Puffin. Compare the two on your usual route in the [aircraft explorer](https://chriscow.github.io/western-skies-pilots-guide/#fleet).
- [Planning a base](https://chriscow.github.io/western-skies-pilots-guide/#owner) walks through the first gate and the daily bonus. The [base planner](https://chriscow.github.io/western-skies-pilots-guide/#planner) shows how another gate changes the target for the whole crew.

If you’re still flying the free Skylark, [start with Private Pilot](https://chriscow.github.io/western-skies-pilots-guide/#start).

## Reading offline and updating the guide

Open `index.html` in a browser to read the guide offline. To preview it on a local server, run `python3 -m http.server 8000 --bind 127.0.0.1` in this directory. GitHub Pages publishes the root of the `main` branch.

The articles live in `index.html`. Keep their IDs and the section IDs stable so shared links still work. The titles and groups supply the navigation in `guide.js`, and the formulas for pay and daily goals live in `calculators.js`.

Before changing a price or rule, check [NimbleBit’s release notes](https://pilots.nimblebit.com/wiki/whats-new.html) and the relevant source linked in the chapter. The aircraft in `fleet.js` use each model’s published time and operating cost for the same direct trip of 100 nautical miles. Keep both figures together when you update a model.

The 24 anonymized observations in `study.js` are a historical sample. Keep new samples separate so readers can still reproduce the original comparison. Leave account details, private flight logs and company invitation codes out of the repository.

This independent fan guide is unaffiliated with NimbleBit. The cover is an original AI-generated illustration. DM Sans and Barlow Condensed are bundled with their SIL Open Font Licenses in `assets/`.
