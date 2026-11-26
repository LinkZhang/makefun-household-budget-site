// NestEgg's entry point: build the page into <main id="app"> and
// start watching the scroll position for the sidebar highlight.

import { buildPage, watchSections } from './sections.js';

const app = document.getElementById('app');
buildPage(app);
watchSections();
