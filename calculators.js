(() => {
  const amount = new Intl.NumberFormat("en-US", {
    style: "currency", currency: "USD", minimumFractionDigits: 0, maximumFractionDigits: 2
  });
  const money = n => amount.format(n);
  const count = n => n.toLocaleString("en-US");
  const metrics = entries => `<div class="metrics">${entries.map(([name, value]) =>
    `<div><span>${name}</span><strong>${value}</strong></div>`).join("")}</div>`;

  function connect(formId, resultId, calculate) {
    const form = document.getElementById(formId);
    const result = document.getElementById(resultId);
    const fields = [...form.querySelectorAll('input[type="number"]')];
    function update() {
      const values = {};
      for (const field of fields) {
        if (!field.validity.valid || !Number.isSafeInteger(field.valueAsNumber)) {
          const range = field.max ? `between ${field.min} and ${field.max}` : `of at least ${field.min}`;
          result.textContent = `Enter a whole number ${range} for “${field.labels[0].textContent.trim()}”.`;
          return;
        }
        values[field.name] = field.valueAsNumber;
      }
      result.innerHTML = calculate(values, form.elements);
    }
    form.addEventListener("input", update);
    form.addEventListener("reset", () => setTimeout(update, 0));
    form.addEventListener("submit", event => event.preventDefault());
    update();
  }

  function pay({ gross, costs, fees, duration, idle, price }, fields) {
    const ownCut = fields.internal.checked ? 10 : 0;
    const minutes = duration + idle;
    const hourly = net => money(Math.round(net * 60 / minutes));
    const sharedPilot = gross * 70 / 100 - fees;
    const sharedNet = gross * 30 / 100 - costs;
    const ownPilot = gross * (100 - ownCut) / 100 - fees - costs;
    const ownNet = gross * ownCut / 100;
    const gain = (gross * (30 - ownCut) - costs * 100) / 100;
    const hours = price / gain * minutes / 60;
    const payback = !price ? "Free" : gain <= 0 ? "Never"
      : hours < 0.1 ? "Under 0.1 h" : `${count(Math.round(hours * 10) / 10)} h`;
    const insight = gain > 0
      ? `You’d keep ${money(gain)} more per trip in your own plane, or ${hourly(gain)} more per hour.`
      : gain < 0 ? `You’d keep ${money(-gain)} more per trip in the company plane because Western Sky pays the operating costs.`
        : "You’d earn the same amount in either plane.";
    const trips = gain > 0 && price ? Math.ceil(price / gain) : 0;
    const recovery = trips
      ? ` At that rate, it would take ${count(trips)} ${trips === 1 ? "trip" : "trips"} to earn back the purchase price.`
      : "";
    return metrics([
      ["Your hourly pay · shared", hourly(sharedPilot)], ["Your hourly pay · owned", hourly(ownPilot)],
      ["Time to break even", payback]
    ]) + `
      <table>
        <thead><tr><th>Per trip</th><th>Company plane</th><th>Your plane</th></tr></thead>
        <tbody>
          <tr><td>You keep</td><td>${money(sharedPilot)}</td><td>${money(ownPilot)}</td></tr>
          <tr><td>Company share</td><td>30%</td><td>${ownCut}%</td></tr>
          <tr><td>Western Sky keeps</td><td>${money(sharedNet)}</td><td>${money(ownNet)}</td></tr>
        </tbody>
      </table>
      <p class="note">${insight}${recovery} The hourly rates allow ${count(minutes)} ${minutes === 1 ? "minute" : "minutes"} from one takeoff to the next.${sharedNet < 0 ? ` Western Sky would need ${money(-sharedNet)} from reserves to cover costs on each trip.` : ""}</p>`;
  }

  const sites = {
    Airstrip: { cost: 150000, reach: 220, limit: 2 },
    Regional: { cost: 500000, reach: 600, limit: 4 },
    Hub: { cost: 1500000, reach: 1500, limit: 6 }
  };
  const tiers = [
    { threshold: 100, treasury: 50, pilot: 25 },
    { threshold: 150, treasury: 75, pilot: 35 },
    { threshold: 200, treasury: 100, pilot: 50 }
  ];

  function network(one, two, three) {
    const stations = one + two + three;
    // Include the earlier gates at every station that has reached a higher level.
    return {
      stations,
      gates: stations * 150000 + (two + three) * 600000 + three * 2000000,
      tonnes: stations * 4 + (two + three) * 8 + three * 15,
      daily: (1 + stations) * 40,
      goal: stations ? 60000 + one * 20000 + two * 50000 + three * 100000 : 0
    };
  }

  function settlement(goal, earned) {
    const tier = tiers.filter(tier => earned >= goal * tier.threshold / 100).at(-1);
    return {
      tier,
      company: Math.min(earned, goal * 2) * (tier?.treasury ?? 0) / 100
    };
  }

  function base({ one, two, three, earned, mine }, fields) {
    const site = sites[fields.kind.value];
    const { stations, gates, tonnes, daily, goal } = network(one, two, three);
    document.getElementById("base-limit").textContent =
      `${count(site.reach)} nm reach · ${site.limit} outstations maximum`;
    if (stations > site.limit) {
      return `<p class="note">This plan has ${stations} outstations, but the base can support only ${site.limit}. Reduce the total to ${site.limit} or fewer${site.limit < 6 ? " or choose a larger base" : ""}.</p>`;
    }
    const built = fields.built.checked;
    const price = built ? "The base is already paid for." : `The base costs ${money(site.cost)} and the gates add ${money(gates)}.`;
    const budget = metrics([
      [built ? "All gates" : "Base and gates", money((built ? 0 : site.cost) + gates)], ["Gate materials", `${tonnes} t`],
      ["Weekly supply cost", money(daily * 7 * 30)]
    ]) + `<p>${price} To keep the base open, plan on ${daily} kg of supplies a day, or ${count(daily * 7)} kg a week.</p>`;
    if (!stations) {
      return budget + '<p class="note">Finish the first gate at an outstation to unlock a daily goal. Until then, the crew can fly base jobs but can’t earn a daily bonus.</p>';
    }

    const target = tier => goal * tier.threshold / 100;
    const next = tiers.find(tier => earned < target(tier));
    const { tier, company } = settlement(goal, earned);
    const nextStep = next
      ? `Earn another <strong>${money(target(next) - earned)}</strong> on qualifying jobs before midnight UTC to reach ${next.threshold}% of the goal (${money(target(next))}). That would bring Western Sky’s bonus to ${money(target(next) * next.treasury / 100)} and give each pilot an extra ${next.pilot}% of their qualifying pay.`
      : "You’ve reached twice the goal. Further jobs here won’t increase the bonus, so check whether another base needs help before midnight.";
    const overCap = earned > goal * 2;
    const personal = overCap && mine > 0 ? "50% rate" : money(mine * (tier?.pilot ?? 0) / 100);
    const warning = mine > earned ? "Your pay can’t exceed the base total. Check that the total includes your flights."
      : overCap && mine > 0 ? "Only pay up to twice the goal counts. Check your bonus in the game after midnight UTC to see how much of your flying qualified." : "";
    let comparison = `<p>This base has room for ${site.limit} outstations and all the slots are taken in this plan.</p>`;
    if (stations < site.limit) {
      const expanded = network(one + 1, two, three);
      const after = settlement(expanded.goal, earned);
      const difference = after.company - company;
      const change = difference === 0 ? "the same as before" :
        `${money(Math.abs(difference))} ${difference < 0 ? "less" : "more"} than before`;
      comparison = `<p id="next-station"><strong>What if we add one more outstation?</strong> Opening one gate there would raise the daily goal to ${money(expanded.goal)}. At the same ${money(earned)} in qualifying pay, Western Sky would earn a bonus of <strong>${money(after.company)}</strong>, ${change}. The pilot bonus rate would be ${after.tier?.pilot ?? 0}%. We’d also need another 40 kg of supplies a day, or $1,200 if we buy them.</p>`;
    }
    return budget + metrics([
      ["Daily goal", money(goal)], [`Company bonus (${tier?.treasury ?? 0}%)`, money(company)],
      [overCap ? "Your bonus" : `Your bonus (${tier?.pilot ?? 0}%)`, mine > earned ? "Check pay" : personal]
    ]) + (warning ? `<p>${warning}</p>` : "") + `<p class="note">${nextStep}</p>` + comparison;
  }

  // Count only open outstations. Each has one gate. The route preview and
  // dispatch calculator use the same starting point for each base.
  const currentStations = { KPAE: 2, "0S9": 1 };

  function dispatch({ paine, port, remaining }, fields) {
    const know = fields.know?.checked === true;
    const paineGoal = network(currentStations.KPAE, 0, 0).goal;
    const portGoal = network(currentStations["0S9"] + Number(know), 0, 0).goal;
    const bonus = (north, south) =>
      settlement(paineGoal, north).company + settlement(portGoal, south).company;
    const current = bonus(paine, port);
    // Do not direct new flights to a base beyond its bonus cap.
    const roomPaine = Math.max(0, 2 * paineGoal - paine);
    const roomPort = Math.max(0, 2 * portGoal - port);
    const work = Math.min(remaining, roomPaine + roomPort);
    const low = Math.max(0, work - roomPort);
    const high = Math.min(roomPaine, work);
    // Between tiers, the bonus changes at a constant rate. Check each end
    // of the range and each split that reaches a tier at either base.
    const gaps = (goal, paid) => tiers.map(t => goal * t.threshold / 100 - paid);
    const paineGaps = gaps(paineGoal, paine);
    const portGaps = gaps(portGoal, port);
    const splits = [high, low, ...paineGaps, ...portGaps.map(gap => work - gap)];
    let best = current, north = 0;
    for (const share of splits) {
      if (share < low || share > high) continue;
      const total = bonus(paine + share, port + work - share);
      if (total > best) {
        best = total;
        north = share;
      }
    }
    const gap = amounts => {
      const next = amounts.find(amount => amount > 0);
      return next ? money(next) : "At cap";
    };
    const score = metrics([
      ["KPAE to next tier", gap(paineGaps)], ["0S9 to next tier", gap(portGaps)],
      ["Bonus so far", money(current)]
    ]);
    if (!roomPaine && !roomPort) return score + '<p class="note">Both bonuses are at their maximum. Look for work that pays well or helps hold an airport.</p>';
    if (!remaining) return score + '<p class="note">With no more flights, this is the combined treasury bonus at midnight UTC.</p>';
    if (best === current) return score + '<p class="note">These flights alone won’t increase either bonus. Take the best paying jobs or see if another pilot can help close a gap.</p>';
    const parts = [];
    if (north) parts.push(`<strong>${money(north)} at Paine Field</strong> (KPAE, KBLI or W10)`);
    if (work > north) parts.push(`<strong>${money(work - north)} at Port Townsend</strong> (${know ? "0S9, KFHR or KNOW" : "0S9 ↔ KFHR"})`);
    const extra = remaining > work ? ` The remaining ${money(remaining - work)} is above both bonus caps.` : "";
    return score + `<p class="note">Aim for another ${parts.join(" and ")}. That would bring the combined treasury bonus to <strong>${money(best)}</strong>, a gain of ${money(best - current)}.${extra}</p>`;
  }

  function purchase({ available, credit, openStations }, fields) {
    const next = fields.purchase.value;
    const upgrade = next === "KBLI2" || next === "shire-KBLI2";
    const plane = fleet.find(p => p.id === (next === "shire-KBLI2" ? "shire" : next));
    const newStation = !plane && !upgrade;
    if (newStation && openStations >= sites.Regional.limit + sites.Airstrip.limit) {
      return '<p class="note">All six outstation slots are full. Check Company → Bases before planning another gate.</p>';
    }
    // Bellingham already has its first gate. Credit only reduces the cost
    // of the extra gate, even when the crew buys a plane at the same time.
    const firstGate = network(1, 0, 0).gates;
    const gateCost = upgrade ? network(0, 1, 0).gates - firstGate : newStation ? firstGate : 0;
    const applied = Math.min(gateCost, credit);
    const cash = (plane?.price ?? 0) + gateCost - applied;
    const stations = openStations + Number(newStation);
    // Keep a week of stock for both bases plus all their completed outstations.
    const reserve = (2 + stations) * 40 * 7 * 30;
    const balance = available - cash - reserve;
    const subject = upgrade ? (plane ? "the Shire and second Bellingham gate" : "the second Bellingham gate") :
      plane ? "the " + plane.name : "the gate at " + next;
    const note = !gateCost ? "Keep any gate credit for the next outstation." :
      applied ? `This uses ${money(applied)} in gate credit and leaves ${money(credit - applied)} for later.` : "";
    const advice = balance < 0 ? `Save another ${money(-balance)} to cover ${subject} and a week of supplies.` :
      `You can cover ${subject} and a week of supplies with ${money(balance)} left over.`;
    return metrics([
      ["Cash for purchase", money(cash)], ["Supply reserve", money(reserve)],
      [balance < 0 ? "Still needed" : "Cash left over", money(Math.abs(balance))]
    ]) + `<p>${advice} ${note}</p>`;
  }

  connect("dispatch", "dispatch-result", dispatch);
  connect("budget", "budget-result", purchase);
  connect("pay", "split-result", pay);
  connect("base", "base-result", base);

  const stages = document.querySelectorAll(".stages button");
  const routes = document.querySelectorAll("#station-chart .route-pair");
  const totals = document.getElementById("stage-totals");
  const baseForm = document.getElementById("base");
  function preview(selected) {
    const { base, add } = selected.dataset;
    for (const button of stages) button.setAttribute("aria-pressed", String(button === selected));
    for (const route of routes) {
      const active = route.dataset.base === base;
      route.classList.toggle("active", active);
      route.querySelector(".proposed").classList.toggle("included", active && Boolean(add));
    }
    // Quote only the gate work that remains.
    const current = network(currentStations[base], 0, 0);
    const plan = add ? network(current.stations + 1, 0, 0) : current;
    totals.innerHTML = metrics([
      ["Daily goal", money(plan.goal)], ["Daily supplies", `${plan.daily} kg`],
      ["New gate cost", money(plan.gates - current.gates)], ["New materials", `${plan.tonnes - current.tonnes} t`]
    ]) + `<a class="more" href="#planner">Plan for ${base}${add ? " with " + add : " today"} →</a>`;
    totals.querySelector("a").onclick = () => {
      const fields = baseForm.elements;
      fields.built.checked = true;
      fields.kind.value = base === "KPAE" ? "Regional" : "Airstrip";
      fields.one.value = plan.stations;
      fields.two.value = fields.three.value = 0;
      baseForm.dispatchEvent(new Event("input"));
    };
  }
  for (const button of stages) button.onclick = () => preview(button);
  document.querySelector(".stages [role=group]").hidden = false;
  preview(stages[0]);
})();
