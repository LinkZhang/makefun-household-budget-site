// Hearth Ledger — boot and hash router. One route per section, each
// reached by a link in the header; the active link is highlighted.

import { renderDashboard } from './views.js';
import { renderPlanner, bindPlanner } from './planner.js';
import { renderGoals, bindGoals } from './goals.js';
import { renderBenchmarks } from './benchmarks.js';
import { renderGuides } from './tips.js';

const ROUTES = {
  '': { render: renderDashboard },
  plan: { render: renderPlanner, bind: bindPlanner },
  goals: { render: renderGoals, bind: bindGoals },
  compare: { render: renderBenchmarks },
  guides: { render: renderGuides },
};

const app = document.getElementById('app');

function route() {
  const hash = window.location.hash.replace(/^#\/?/, '');
  const key = hash.split('/')[0];
  const page = ROUTES[key] ?? ROUTES[''];
  app.innerHTML = page.render();
  if (page.bind) page.bind(app, route);
  document.querySelectorAll('.site-nav a').forEach((link) => {
    link.classList.toggle('active', link.dataset.route === (ROUTES[key] ? key : ''));
  });
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', route);
route();
