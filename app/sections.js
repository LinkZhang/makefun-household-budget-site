// NestEgg's page assembly: one long page with five sections, built from
// the shared state. `redraw()` rebuilds the numbers that depend on the
// plan — cards, bars and the 50/30/20 strip — without losing the
// visitor's place on the page.

import { BUCKETS, SINGAPORE } from './facts.js';
import { dollars, percent, shareOf, addUp } from './money.js';
import { plan } from './state.js';
import { shareBars, splitStrip } from './bars.js';
import { workbenchSection } from './workbench.js';
import { targetsSection, addTargetForm } from './targets.js';
import { benchmarksSection } from './singapore.js';
import { notesSection } from './notes.js';

function bucketTotals() {
  return BUCKETS.map((b) => ({
    label: b.label,
    tint: b.tint,
    amount: plan.spending
      .filter((row) => row.group === b.id)
      .reduce((s, row) => s + row.dollars, 0),
  }));
}

function ruleSplit() {
  const income = addUp(plan.income);
  const byRule = { needs: 0, wants: 0, saving: 0 };
  for (const row of plan.spending) {
    const bucket = BUCKETS.find((b) => b.id === row.group);
    if (bucket) byRule[bucket.rule] += row.dollars;
  }
  const spent = byRule.needs + byRule.wants + byRule.saving;
  // The strip is the whole take-home pay: needs, wants, saving, and
  // whatever is left over — the four parts add up to the income.
  return [
    { label: 'Needs', tint: '#16324f', amount: byRule.needs },
    { label: 'Wants', tint: '#f2a541', amount: byRule.wants },
    { label: 'Saving', tint: '#2a9d8f', amount: byRule.saving },
    { label: 'Left over', tint: '#cfc6b2', amount: Math.max(0, income - spent) },
  ];
}

export function buildPage(root) {
  const redraw = () => {
    const income = addUp(plan.income);
    const spending = addUp(plan.spending);
    const saving = plan.spending
      .filter((row) => row.group === 'saving')
      .reduce((s, row) => s + row.dollars, 0);
    const left = income - spending;

    const set = (id, text) => {
      const el = root.querySelector('#' + id);
      if (el) el.textContent = text;
    };
    set('sum-income', dollars(income));
    set('sum-spending', dollars(spending));
    set('sum-left', dollars(left));
    set('sum-saving', dollars(saving));
    set('sum-rate', percent(shareOf(saving, income)));

    const bars = root.querySelector('#share-bars');
    if (bars) bars.innerHTML = shareBars(bucketTotals());
    const strip = root.querySelector('#rule-strip');
    if (strip) strip.innerHTML = splitStrip(ruleSplit());
  };

  root.innerHTML = `
    <section class="block" id="overview">
      <h2>Overview</h2>
      <p class="lede">One month at a glance for the Tan household — what comes in, what goes out, and what is left to save.</p>
      <div class="cards">
        <div class="card"><div class="label">Income</div><div class="figure" id="sum-income"></div><div class="hint">per month</div></div>
        <div class="card"><div class="label">Spending</div><div class="figure" id="sum-spending"></div><div class="hint">per month, saving included</div></div>
        <div class="card accent"><div class="label">Left over</div><div class="figure" id="sum-left"></div><div class="hint">income minus spending</div></div>
        <div class="card"><div class="label">Saving rate</div><div class="figure" id="sum-rate"></div><div class="hint"><span id="sum-saving"></span> a month set aside</div></div>
      </div>
      <div class="panel" style="margin-top:14px">
        <h3>Where the money goes</h3>
        <p class="sub">Each bucket's share of the month's spending, as horizontal bars.</p>
        <div class="bars" id="share-bars"></div>
      </div>
      <div class="panel">
        <h3>The 50/30/20 split</h3>
        <p class="sub">Every dollar of take-home pay, split four ways: needs, wants, saving — and what is left over. The rule of thumb says 50/30/20; the Tans sit near 46/4/17.</p>
        <div id="rule-strip"></div>
      </div>
    </section>
    <section class="block" id="money">
      <h2>Money in &amp; out</h2>
      <p class="lede">Edit any figure and the whole page follows. Add a line for anything the table is missing.</p>
      <div data-slot="workbench"></div>
    </section>
    <section class="block" id="targets">
      <h2>Savings targets</h2>
      <p class="lede">Three things the Tans are saving towards — and how far along each one is.</p>
      <div data-slot="targets"></div>
      <div data-slot="add-target" style="margin-top:14px"></div>
    </section>
    <section class="block" id="benchmarks">
      <h2>Singapore benchmarks</h2>
      <p class="lede">How the Tans' $5,920 of monthly spending compares with the national average of $5,931 — and where households at every income level sit.</p>
      <div data-slot="benchmarks"></div>
    </section>
    <section class="block" id="notes">
      <h2>Money notes</h2>
      <p class="lede">Short notes on keeping a household budget that actually gets used.</p>
      <div data-slot="notes"></div>
    </section>`;

  root.querySelector('[data-slot="workbench"]').append(workbenchSection(redraw));
  root.querySelector('[data-slot="targets"]').append(targetsSection(redraw));
  root.querySelector('[data-slot="add-target"]').append(addTargetForm(redraw));
  root.querySelector('[data-slot="benchmarks"]').append(benchmarksSection());
  root.querySelector('[data-slot="notes"]').append(notesSection());
  redraw();
  return redraw;
}

// Keep the sidebar link for the section in view highlighted.
export function watchSections() {
  const links = [...document.querySelectorAll('.rail-nav a')];
  const pick = () => {
    const pos = window.scrollY + 140;
    let current = 'overview';
    for (const section of document.querySelectorAll('section.block')) {
      if (section.offsetTop <= pos) current = section.id;
    }
    for (const link of links) link.classList.toggle('on', link.dataset.section === current);
  };
  window.addEventListener('scroll', pick, { passive: true });
  pick();
}
