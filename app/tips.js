// Hearth Ledger — Money guides: short, specific guides for household
// money, written for Singapore households and grounded in the survey
// figures on the averages page.

export function renderGuides() {
  return `
  <section class="page-head">
    <h1>Money guides</h1>
    <p>Five short guides. Each one ends with a number you can act on this week — a guide that ends with “spend less” is not a guide.</p>
  </section>

  <div class="guide-list">
    <div class="card">
      <h3>1. The 50/30/20 rule, in one minute</h3>
      <p>Split take-home pay three ways: about 50% for needs (housing, food, transport, utilities), about 30% for wants (eating out beyond the basics, streaming, holidays), and at least 20% for savings and extra debt payments. It is a starting point, not a law: a household paying off a mortgage in Singapore will often run needs above 50%, and that is fine if savings still clear 15%.</p>
      <p><strong>This week:</strong> open the <a href="#/plan">planner</a> and read your three percentages. If savings are under 10%, move one want — the second streaming subscription, the daily $7 coffee — to savings and watch the meter move.</p>
    </div>
    <div class="card">
      <h3>2. The emergency fund comes first</h3>
      <p>Before investing, before the holiday fund: three to six months of essential spending, in an account you can reach in a day. Essentials means housing, food, transport and utilities — for the Tan household that is about $4,100 a month, so six months is about $24,600. One income and a mortgage means aiming at six months; two stable incomes can aim at three.</p>
      <p><strong>This week:</strong> set up a standing transfer for the day after payday, even $200 a month. A fund that grows by itself is a fund that gets built.</p>
    </div>
    <div class="card">
      <h3>3. Food is where the money leaks</h3>
      <p>The average Singapore household spends $1,422 a month on food — $966 of it eating out and $456 on food for the home. Eating out is two-thirds of the food bill. You do not need to cook every night to fix that: swapping three hawker lunches a week for food cooked at home saves roughly $150–$200 a month, and packing lunch twice a week saves about the same again.</p>
      <p><strong>This week:</strong> count how many meals you bought out last week. If it is more than ten, pick two to cook. The point is not frugality — it is knowing the number.</p>
    </div>
    <div class="card">
      <h3>4. Annualise the big bills</h3>
      <p>Car insurance, road tax, home insurance, the annual holiday — these arrive once a year and wreck the month they land in. Add them up, divide by twelve, and treat that as a monthly line. The Tan household pays $160 a month for car insurance and road tax this way, so December never surprises them.</p>
      <p><strong>This week:</strong> list every bill you pay once a year, total it, divide by 12, and add a “yearly bills” line of that amount to the <a href="#/plan">planner</a>.</p>
    </div>
    <div class="card">
      <h3>5. Pay yourself first, literally</h3>
      <p>Saving what is left at month-end saves nothing, because there is never anything left. Move savings out on payday, before spending starts: a standing instruction to a separate account, on the day the salary lands. The amount matters less than the timing — $300 moved on payday beats $500 promised for month-end.</p>
      <p><strong>This week:</strong> set one standing transfer for the day after your next payday. Then check the <a href="#/goals">goals page</a> and watch its finish dates come closer.</p>
    </div>
  </div>`;
}
