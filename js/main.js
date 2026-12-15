// Starts the page: loads the data, draws every section and reacts to clicks.

import { state, loadData, findStudy, findDifference } from './data.js';
import { escapeHtml, formatText, isFilled, countTodos } from './text.js';
import { cardView, zoomView, gridView, differencesView, sourcesView } from './views.js';
import { partSheetView, studySheetView, openSheet, closeSheet, setUpSheet } from './sheet.js';

function setHtml(selector, html) {
  document.querySelector(selector).innerHTML = html;
}

function renderPage() {
  const data = state.data;

  const todoCount = countTodos(data);
  const todoPill = document.querySelector('#todo-count');
  todoPill.hidden = todoCount === 0;
  todoPill.textContent = `${todoCount} TODO${todoCount === 1 ? '' : 's'} left`;

  setHtml('#definition', `“${formatText(data.hypothesis.definition)}”`);
  setHtml('#definition-source', `${formatText(data.hypothesis.name)}, as defined by the
    <a href="${escapeHtml(data.hypothesis.networkUrl)}" target="_blank" rel="noopener">Hi Knowledge network</a>`);
  document.querySelector('#definition-box').hidden = false;

  setHtml('#cards', data.studies.map((study) => cardView(study, data.scaleLevels)).join(''));
  setHtml('#zoom', zoomView(data));
  setHtml('#grid', gridView(data));
  setHtml('#differences', differencesView(data));
  setHtml('#sources', sourcesView(data));
  setHtml('#sources-note', `The hypothesis and the expert ratings come from the
    <a href="${escapeHtml(data.hypothesis.networkUrl)}" target="_blank" rel="noopener">Hi Knowledge network</a> and its
    <a href="${escapeHtml(data.hypothesis.sheetUrl)}" target="_blank" rel="noopener">Excel sheet on biotic resistance</a>.`);

  const repo = isFilled(data.meta.repoUrl)
    ? `<a href="${escapeHtml(data.meta.repoUrl)}">${escapeHtml(data.meta.repoUrl)}</a>`
    : formatText(data.meta.repoUrl);
  setHtml('#footer-text', `Made by ${formatText(data.meta.author)} for the EcoAIRE screening task. Code and README: ${repo}`);
}


// ---- Highlighting a difference in the grid ---------------------------------

// Colours the grid boxes that belong to the highlighted difference.
function markCells() {
  const difference = findDifference(state.activeDifference);
  document.querySelectorAll('.cell').forEach((cell) => {
    const involved = Boolean(difference)
      && difference.rows.includes(cell.dataset.row)
      && difference.studies.includes(cell.dataset.study);
    cell.classList.toggle('is-measurement', involved && difference.type === 'measurement');
    cell.classList.toggle('is-meaning', involved && difference.type === 'meaning');
  });
}

function toggleDifference(id) {
  state.activeDifference = state.activeDifference === id ? null : id;
  const difference = findDifference(state.activeDifference);

  document.querySelectorAll('.difference').forEach((item) => {
    const isActive = item.dataset.difference === state.activeDifference;
    const button = item.querySelector('[data-action="toggle-difference"]');
    item.classList.toggle('difference--active', isActive);
    button.setAttribute('aria-pressed', String(isActive));
    button.textContent = isActive ? 'Hide' : 'Show me';
  });

  const showing = document.querySelector('#showing');
  showing.hidden = !difference;
  showing.className = difference ? `showing showing--${difference.type}` : 'showing';
  showing.innerHTML = difference
    ? `<p>Showing: ${formatText(difference.title)}</p>
       <button class="button button--small" data-action="clear-difference">Stop showing</button>`
    : '';

  markCells();
  if (difference) scrollToSection('#compare');
}

function scrollToSection(selector) {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelector(selector).scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
}


// ---- Clicks ------------------------------------------------------------------

// Every clickable element names its action in data-action.
const actions = {
  'show-part': (button) => openSheet(partSheetView(findStudy(button.dataset.study), button.dataset.part)),
  'show-study': (button) => openSheet(studySheetView(findStudy(button.dataset.study), state.data)),
  'toggle-difference': (button) => toggleDifference(button.dataset.difference),
  'clear-difference': () => toggleDifference(state.activeDifference),
  'close-sheet': () => closeSheet(),
};

function handleClick(event) {
  const button = event.target.closest('[data-action]');
  const action = button && actions[button.dataset.action];
  if (action && state.data) action(button);
}


// ---- Start -------------------------------------------------------------------

function showDataError(error) {
  const hint = error instanceof SyntaxError
    ? 'Check data/studies.json for a missing comma, a comma after the last item or a missing quote mark.'
    : 'Check that data/studies.json exists and that the page is opened through a web server.';
  const box = document.querySelector('#data-error');
  box.hidden = false;
  box.innerHTML = `The study data could not be read. ${hint} Browser message: ${escapeHtml(error.message)}`;
}

async function start() {
  setUpSheet();
  document.addEventListener('click', handleClick);
  try {
    state.data = await loadData();
  } catch (error) {
    showDataError(error);
    return;
  }
  document.querySelector('#file-notice').hidden = true;
  renderPage();
}

start();
