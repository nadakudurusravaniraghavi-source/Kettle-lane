// main.js: the page. It puts the open-or-closed sign at the top, marks today in the hours table, and runs
// the Menu button that shows the links on phones. TODO 8 is here; the sign's words come from hours.js.
import { HOURS, isOpen, statusText } from './hours.js';

const $ = (selector) => document.querySelector(selector);

// Add ?now=2026-12-07T20:45 to the address to see the sign at another moment (that one is a Monday evening).
const params = new URLSearchParams(location.search);
const now = params.has('now') ? new Date(params.get('now')) : new Date();

function showSign() {
  const sign = $('#status');
  try {
    sign.dataset.open = String(isOpen(HOURS, now));
    sign.textContent = statusText(HOURS, now);
  } catch (err) {
    sign.textContent = 'See the opening hours below';
    showProblem(err);
  }
  const today = $(`#hours-rows tr[data-day="${now.getDay()}"]`);
  if (today) {
    today.classList.add('today');
    const tag = document.createElement('span');
    tag.className = 'today-tag';
    tag.textContent = ' (today)';
    today.querySelector('th').append(tag);
  }
}

// The Menu button shows and hides the links on phones.
function setupMenu() {
  const button = $('.menu-button');
  const list = $('#site-nav');
  const isShown = () => button.getAttribute('aria-expanded') === 'true';
  const setMenu = (open) => {
    button.setAttribute('aria-expanded', String(open));
    if (open) $('#site-nav a').focus();
  };
  button.addEventListener('click', () => setMenu(!isShown()));
  list.addEventListener('click', (event) => {
    if (event.target.closest('a')) setMenu(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isShown()) {
      setMenu(false);
      button.focus();
    }
  });
}

// A TODO that is not written yet: say so at the bottom of the page. The note keeps the earliest TODO.
let shownTodo = Infinity;
function showProblem(err) {
  const box = $('#todo-note');
  const todo = /^TODO (\d+)/.exec(err.message);
  if (todo && Number(todo[1]) > shownTodo) return;
  if (todo) shownTodo = Number(todo[1]);
  box.textContent = todo
    ? `${err.message}. Write it, save, and reload the page. node check.mjs shows what it must do.`
    : `Something went wrong: ${err.message}. Press F12 and open the Console to see where.`;
  box.hidden = false;
}

showSign();
setupMenu();
window.kettleLane = { now };          // for trying things in the console
