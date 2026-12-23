# Western Skies Pilot’s Guide

**[Open the Pocket Pilots strategy guide for Western Sky pilots](https://chriscow.github.io/western-skies-pilots-guide/)**

One of our pilots earned $1,646 for flying mail from Snohomish to Port Townsend. That delivery also won the airport for Western Sky. Sometimes the job that helps the crew most is a few rows down the board.

New to Pocket Pilots? [Follow one of our flights to Whidbey](https://chriscow.github.io/western-skies-pilots-guide/#start), from picking a job to switching planes on the island. The [pilot glossary](https://chriscow.github.io/western-skies-pilots-guide/#glossary) explains airport codes and job labels, and [NimbleBit’s wiki](https://pilots.nimblebit.com/wiki/start.html) shows you around the game.

If you’re already flying with us, [plan your next flight](https://chriscow.github.io/western-skies-pilots-guide/#member) or go straight to the topic you need.

- [Western Sky’s spending plan](https://chriscow.github.io/western-skies-pilots-guide/#spending) explains when a shared Puffin can earn more than another gate. Use the [cash calculator](https://chriscow.github.io/western-skies-pilots-guide/#cash-check) to see what we’d have left after setting aside a week of supplies.
- [Which base needs the next flight?](https://chriscow.github.io/western-skies-pilots-guide/#focus) compares both daily goals. Enter the amounts credited at each base and the work the crew can still finish before midnight UTC.
- [Finding gate materials](https://chriscow.github.io/western-skies-pilots-guide/#materials) shows where to look for BUILD jobs, how to recognize a WSK delivery and why an airport might have none.
- [Flying over Puget Sound](https://chriscow.github.io/western-skies-pilots-guide/#study) shows what the pilot kept and what went to the company on 24 jobs. Try the [pay calculator](https://chriscow.github.io/western-skies-pilots-guide/#calculator) with a receipt of your own.
- [Company aircraft](https://chriscow.github.io/western-skies-pilots-guide/#buy) explains why we’d keep the Swallow on coastal searches, use a Puffin for group charters and wait on a Merlin until pilots start missing work. If you’re spending your own cash, see [Buying your own plane](https://chriscow.github.io/western-skies-pilots-guide/#personal).
- [The aircraft explorer](https://chriscow.github.io/western-skies-pilots-guide/#fleet) compares what Western Sky and its pilots would keep on a charter. Pick a local airport or enter the length of the shorter runway on your route.
- [Bases and outstations](https://chriscow.github.io/western-skies-pilots-guide/#outstations) shows our Paine Field–Bellingham and Port Townsend–Friday Harbor routes. Compare adding Whidbey Air Park to the first network or Port Angeles to the second.
- [Running two bases](https://chriscow.github.io/western-skies-pilots-guide/#owner) covers construction, supplies and the featured charter. The [base planner](https://chriscow.github.io/western-skies-pilots-guide/#planner) compares today’s bonus with what the same work would earn after we added an outstation.

If you’re still flying the free Skylark, [start with Private Pilot](https://chriscow.github.io/western-skies-pilots-guide/#start).

## Reading offline and updating the guide

Open `index.html` in a browser to read the guide offline. To preview it on a local server, run `python3 -m http.server 8000 --bind 127.0.0.1` in this directory. GitHub Pages publishes the root of the `main` branch.

The articles live in `index.html`. Keep their IDs and the section IDs stable so shared links still work. The titles and groups supply the navigation in `guide.js`, and the formulas for pay and daily goals live in `calculators.js`.

Before changing a price or rule, check [NimbleBit’s release notes](https://pilots.nimblebit.com/wiki/whats-new.html) and the relevant source linked in the chapter. The aircraft in `fleet.js` use each model’s published time and operating cost for direct trips of 25, 50 and 100 nautical miles. Keep each pair together. The [passenger fares](https://pilots.nimblebit.com/wiki/pay.html) live in `guide.js`.

The airport selector and runway comparison read the linked records in the `fields` table in `index.html`. Keep the airport codes consistent with the receipts and check the published lengths against the game before relying on a close fit. The runway count only tests length at both ends. It cannot predict which jobs will appear on another plane’s board.

The 24 anonymized observations in `study.js` are part of the 60 flights with recorded results summarized in [What our early flights tell us](https://chriscow.github.io/western-skies-pilots-guide/#station-evidence). Keep new samples separate so readers can still reproduce the original comparison. Leave account details, private flight logs and company invitation codes out of the repository.

The route chart uses approximate straight-line distances between published airport coordinates. Match each diagram row and its buttons by base code in `index.html`. The preview shows additional gate costs. The base planner totals all gates for one network. The daily flight calculator assumes one single-gate station at each base and tests each way to reach a bonus threshold. Update those assumptions in `calculators.js` when the network changes. The cash calculator reserves a week of supplies across both bases.

This independent fan guide is unaffiliated with NimbleBit. The cover is an original AI-generated illustration. DM Sans and Barlow Condensed are bundled with their SIL Open Font Licenses in `assets/`.
