// DataNusa router — hash routes, no framework, no network.
// Reads location.hash, renders the matching view into #app, marks the active
// nav link, and scrolls to the top. Unknown routes fall back to the home page.

import { ROUTES, ROUTE_TITLES } from './views.js';

const app = document.getElementById('app');
const nav = document.getElementById('mainNav');
const toggle = document.getElementById('navToggle');

function currentRoute() {
  const raw = location.hash.replace(/^#\/?/, '').split('?')[0].split('/')[0];
  return Object.prototype.hasOwnProperty.call(ROUTES, raw) ? raw : '';
}

function render() {
  const route = currentRoute();
  app.replaceChildren();
  app.appendChild(ROUTES[route]());
  document.title = route === ''
    ? 'DataNusa — Statistik Indonesia'
    : `DataNusa — ${ROUTE_TITLES[route]} · Statistik Indonesia`;
  nav.querySelectorAll('a').forEach((a) => {
    a.classList.toggle('active', a.dataset.route === route || (route === '' && a.dataset.route === 'home'));
  });
  window.scrollTo(0, 0);
  nav.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
}

toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
});

window.addEventListener('hashchange', render);
render();
