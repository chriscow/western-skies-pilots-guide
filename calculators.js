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
    const payback = !price ? "No outlay" : gain <= 0 ? "None"
      : hours < 0.1 ? "Under 0.1 h" : `${count(Math.round(hours * 10) / 10)} h`;
    const insight = gain > 0
      ? `Owning adds ${money(gain)} per trip to your pay, or ${hourly(gain)} per hour.`
      : gain < 0 ? `Borrowing leaves you ${money(-gain)} more per trip.`
        : "Your pay is the same either way.";
    return metrics([
      ["Pilot / h · shared", hourly(sharedPilot)], ["Pilot / h · own", hourly(ownPilot)],
      ["Buyer payback", payback]
    ]) + `
      <table>
        <thead><tr><th>Per trip</th><th>Shared plane</th><th>Own plane</th></tr></thead>
        <tbody>
          <tr><td>Pilot net</td><td>${money(sharedPilot)}</td><td>${money(ownPilot)}</td></tr>
          <tr><td>Company share</td><td>30%</td><td>${ownCut}%</td></tr>
          <tr><td>Company net</td><td>${money(sharedNet)}</td><td>${money(ownNet)}</td></tr>
        </tbody>
      </table>
      <p class="note">${insight} Each cycle takes ${count(minutes)} minutes including ground time.${sharedNet < 0 ? ` The shared plane draws ${money(-sharedNet)} from reserves each trip.` : ""}</p>`;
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

  function base({ one, two, three, earned, mine }, fields) {
    const site = sites[fields.kind.value];
    const stations = one + two + three;
    document.getElementById("base-limit").textContent =
      `${count(site.reach)} nm reach · ${site.limit} outstations maximum`;
    if (stations > site.limit) {
      return `<p class="note">You have ${stations} outstations. Reduce the total to ${site.limit} or fewer, or choose a larger base.</p>`;
    }
    // Count earlier gates at every station that has reached a higher level.
    const gates = stations * 150000 + (two + three) * 600000 + three * 2000000;
    const tonnes = stations * 4 + (two + three) * 8 + three * 15;
    const daily = (1 + stations) * 40;
    const budget = metrics([
      ["Construction", money(site.cost + gates)], ["Gate materials", `${tonnes} t`],
      ["Supplies / week", money(daily * 7 * 30)]
    ]) + `<p>The base costs ${money(site.cost)} and gates cost ${money(gates)}. Stock ${daily} kg per day, or ${count(daily * 7)} kg for a week.</p>`;
    if (!stations) {
      return budget + '<p class="note">Complete the first outstation to unlock a daily goal. Until then, no goal bonuses apply.</p>';
    }

    const goal = 60000 + one * 20000 + two * 50000 + three * 100000;
    const target = tier => goal * tier.threshold / 100;
    const next = tiers.find(tier => earned < target(tier));
    const tier = tiers.filter(tier => earned >= target(tier)).at(-1);
    const company = Math.min(earned, goal * 2) * (tier?.treasury ?? 0) / 100;
    const nextStep = next
      ? `Another <strong>${money(target(next) - earned)}</strong> by 00:00 UTC reaches ${next.threshold}% (${money(target(next))}). At that point the treasury earns ${money(target(next) * next.treasury / 100)} and participating pilots earn ${next.pilot}% on their eligible pay.`
      : "The 200% cap is reached. Further jobs cannot raise today’s bonus at this base.";
    const overCap = earned > goal * 2;
    const personal = overCap ? "50% tier" : money(mine * (tier?.pilot ?? 0) / 100);
    const warning = mine > earned ? "Your part cannot exceed the base’s eligible pay. Check both amounts."
      : overCap ? "The total exceeds the cap. Check your personal settlement after midnight UTC." : "";
    return budget + metrics([
      ["Daily goal", money(goal)], [`Treasury +${tier?.treasury ?? 0}%`, money(company)],
      [overCap ? "Pilot bonus" : `Your bonus +${tier?.pilot ?? 0}%`, mine > earned ? "—" : personal]
    ]) + (warning ? `<p>${warning}</p>` : "") + `<p class="note">${nextStep}</p>`;
  }

  connect("pay", "split-result", pay);
  connect("base", "base-result", base);
})();
