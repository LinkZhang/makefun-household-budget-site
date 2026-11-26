// The "Money notes" section: short, practical write-ups for a family
// keeping its first budget. Written for this site, in plain language.

export const NOTES = [
  {
    heading: 'Pay yourself first',
    body: 'Move the savings amount out on payday, before the month gets going. The Tans put $800 into their emergency fund the day the salaries land — what is left is what the month runs on, not the other way round.',
  },
  {
    heading: 'The 50/30/20 rule, as a starting point',
    body: 'Needs around half of take-home pay, wants around three-tenths, saving around two-tenths. The Tans sit at about 46% needs, 4% wants and 17% saving — lean on wants, because the hawker centres and the gym are cheap here. Treat the rule as a compass, not a test.',
  },
  {
    heading: 'Hawker food is a budget superpower',
    body: 'Singapore households spend $966 a month eating out against $456 cooking at home — the national average leans on hawker centres and coffee shops. A family that cooks three nights a week and eats out the rest can keep food near $1,260, as the Tans do.',
  },
  {
    heading: 'An emergency fund before anything fancy',
    body: 'Six months of essential spending is the usual target: $18,000 for the Tans. At $800 a month they get there in about fourteen months. Only then do the holiday fund and the investments get their full share.',
  },
  {
    heading: 'Review the plan once a month',
    body: 'Sit down on the first Sunday of the month, look at what actually left the account, and fix the numbers that were wrong. A budget that never changes is a budget nobody uses — the Tans re-check theirs every month.',
  },
  {
    heading: 'Small leaks sink the month',
    body: 'Coffee, snacks and streaming come to $135 a month for the Tans — small lines, easy to miss, and nearly half the leisure bucket. Cutting one subscription and two takeaway coffees a week frees roughly $50 a month, enough to pull the Japan trip a month closer.',
  },
];

export function notesSection() {
  const wrap = document.createElement('div');
  wrap.className = 'note-list';
  wrap.innerHTML = NOTES.map(
    (n) => `<article class="note"><h3>${n.heading}</h3><p>${n.body}</p></article>`,
  ).join('');
  return wrap;
}
