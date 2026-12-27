# Western Skies Pilot’s Guide

**[Open the Pocket Pilots strategy guide for Western Sky pilots](https://chriscow.github.io/western-skies-pilots-guide/)**

Help Western Sky earn daily bonuses at Paine Field and Port Townsend. We recommend [adding Port Angeles to Port Townsend’s network](https://chriscow.github.io/western-skies-pilots-guide/#spending) once we can regularly reach $200,000 a day in qualifying jobs at each base.

## Where to start

- [Choose a flight](https://chriscow.github.io/western-skies-pilots-guide/#member) between Paine Field and Bellingham or Whidbey, or fly between Port Townsend and Friday Harbor. [Compare both goals](https://chriscow.github.io/western-skies-pilots-guide/#focus) to see where the next flight helps most.
- [Take your first paid flight](https://chriscow.github.io/western-skies-pilots-guide/#first-job) in the free Skylark. Look up terms in our [pilot glossary](https://chriscow.github.io/western-skies-pilots-guide/#glossary) or [NimbleBit’s wiki](https://pilots.nimblebit.com/wiki/start.html).
- [Compare planes](https://chriscow.github.io/western-skies-pilots-guide/#fleet) and [check your pay](https://chriscow.github.io/western-skies-pilots-guide/#calculator) before buying.
- [Review the spending plan](https://chriscow.github.io/western-skies-pilots-guide/#spending) or use the [route map](https://chriscow.github.io/western-skies-pilots-guide/#outstations) to compare possible outstations.
- [Find BUILD jobs](https://chriscow.github.io/western-skies-pilots-guide/#materials) when Western Sky starts a new gate.
- [Compare airport standings](https://chriscow.github.io/western-skies-pilots-guide/#standings) around Paine Field and the San Juan Islands. The closest margins appear first.
- [Explore barn find leads](https://chriscow.github.io/western-skies-pilots-guide/#barn-finds) and check the map before traveling.

## Reading offline and updating the guide

Open `index.html` in a browser to read the guide offline. To preview it on a local server, run `python3 -m http.server 8000 --bind 127.0.0.1` in this directory. GitHub Pages publishes the root of the `main` branch.

The articles live in `index.html`. Keep their IDs and the section IDs stable so shared links still work. The titles and groups supply the navigation in `guide.js`, and the formulas for pay and daily goals live in `calculators.js`.

The airport chapter reads a public company score snapshot from `standings-data.js`. A separate scheduled task checks every six hours and publishes changed scores only. The panel shows when the published snapshot was collected and the next scheduled check; update the UTC schedule anchor in `standings.js` if the task schedule changes. The page works offline. Reload it for a newer published snapshot or check the in-game leaderboard before committing to a flight. Distances from KPAE use approximate straight-line distances from [OurAirports](https://ourairports.com/countries/US/WA/).

Before changing a price or rule, check [NimbleBit’s release notes](https://pilots.nimblebit.com/wiki/whats-new.html) and the relevant source linked in the chapter. The aircraft in `fleet.js` use each model’s published time and operating cost for direct trips of 25, 50 and 100 nautical miles. Keep each pair together. The [passenger fares](https://pilots.nimblebit.com/wiki/pay.html) live in `guide.js`.

The airport selector and runway comparison read the linked records in the `fields` table in `index.html`. Keep the airport codes consistent with the receipts and check the published lengths against the game before relying on a close fit. The runway count only tests length at both ends. It cannot predict which jobs will appear on another plane’s board.

The 24 anonymized observations in `study.js` are part of the 60 flights with recorded results summarized in [What our early flights tell us](https://chriscow.github.io/western-skies-pilots-guide/#station-evidence). Keep new samples separate so readers can still reproduce the original comparison. Leave account details, private flight logs and company invitation codes out of the repository.

The route chart uses approximate straight-line distances between published airport coordinates. Match each diagram row and its buttons by base code in `index.html`. The preview shows additional gate costs. The base planner totals all gates for one network. The daily flight calculator starts with two single-gate outstations at Paine Field and one at Port Townsend. The Port Angeles preview adds a second outstation at Port Townsend. Each calculation compares ways to reach the next bonus at either base. Update those assumptions in `calculators.js` when the network changes. The cash calculator reserves a week of supplies across both bases.

This independent fan guide is unaffiliated with NimbleBit. The cover is an original AI-generated illustration. DM Sans and Barlow Condensed are bundled with their SIL Open Font Licenses in `assets/`.
