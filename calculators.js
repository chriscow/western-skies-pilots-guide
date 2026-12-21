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

  function purchase({ available, credit }, fields) {
    const next = fields.purchase.value;
    const stations = { "0S9": 1, puffin: 1, W10: 2, S43: 3, WN07: 4 }[next];
    const plane = next === "puffin";
    const price = plane ? fleet.find(p => p.id === next).price : network(1, 0, 0).gates;
    const applied = plane ? 0 : Math.min(price, credit);
    const cash = price - applied;
    const reserve = network(stations, 0, 0).daily * 7 * 30;
    const balance = available - cash - reserve;
    const subject = plane ? "the Puffin" : "the gate at " + next;
    const note = plane ? "Keep any gate credit for the next outstation." :
      applied ? `This uses ${money(applied)} in gate credit and leaves ${money(credit - applied)} for later.` : "";
    const advice = balance < 0 ? `Save another ${money(-balance)} to cover ${subject} and a week of supplies.` :
      `You can cover ${subject} and a week of supplies with ${money(balance)} left over.`;
    return metrics([
      ["Cash for purchase", money(cash)], ["Supply reserve", money(reserve)],
      [balance < 0 ? "Still needed" : "Cash left over", money(Math.abs(balance))]
    ]) + `<p>${advice} ${note}</p>`;
  }

  connect("budget", "budget-result", purchase);
  connect("pay", "split-result", pay);
  connect("base", "base-result", base);

  const stages = document.querySelectorAll(".stages button");
  const legs = document.querySelectorAll("#station-chart .leg");
  const totals = document.getElementById("stage-totals");
  const baseForm = document.getElementById("base");
  function preview(step) {
    for (const button of stages) button.setAttribute("aria-pressed", String(+button.dataset.step === step));
    for (const leg of legs) leg.classList.toggle("included", +leg.dataset.leg <= step);
    const { gates, tonnes, daily, goal } = network(step, 0, 0);
    totals.innerHTML = metrics([
      ["Gates before credit", money(gates)], ["Materials", `${tonnes} t`],
      ["Daily goal", money(goal)], ["Daily supplies", `${daily} kg`]
    ]) + `<a class="more" href="#planner">Plan for ${step} ${step === 1 ? "outstation" : "outstations"} →</a>`;
    totals.querySelector("a").onclick = () => {
      const fields = baseForm.elements;
      fields.built.checked = true;
      fields.kind.value = "Regional";
      fields.one.value = step;
      fields.two.value = fields.three.value = 0;
      baseForm.dispatchEvent(new Event("input"));
    };
  }
  for (const button of stages) button.onclick = () => preview(+button.dataset.step);
  document.querySelector(".preview-help").hidden = false;
  preview(1);
})();
