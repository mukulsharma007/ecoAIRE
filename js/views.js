// HTML for the sections of the page: study cards, the scale, the comparison grid,
// the differences and the list of sources. Each function returns a piece of HTML.

import { ANSWERS, PARTS, ROWS, DIFFERENCE_TYPES } from './config.js';
import { findStudy } from './data.js';
import { icon } from './icons.js';
import { escapeHtml, formatText } from './text.js';

function answerBadge(answerKey, small = false) {
  const answer = ANSWERS[answerKey];
  return `<span class="answer answer--${answerKey}${small ? ' answer--small' : ''}">${icon(answer.icon)}${answer.label}</span>`;
}

// Dots and words for the spatial scale, e.g. "●●○○○ Tank to site".
function scaleText(range, levels) {
  const [first, last] = range;
  const dots = levels.map((level, index) => {
    const isOn = index >= first && index <= last;
    return `<span class="dot${isOn ? ' dot--on' : ''}"></span>`;
  }).join('');
  return `<span class="dots">${dots}</span>${escapeHtml(levels[first].label)} to ${escapeHtml(levels[last].label.toLowerCase())}`;
}

export function cardView(study, levels) {
  const facts = [
    { icon: study.icon, label: 'Studied', value: formatText(study.facts.studied) },
    { icon: 'enter', label: 'Invader', value: formatText(study.facts.invader) },
    { icon: 'pin', label: 'Where', value: formatText(study.facts.where) },
    { icon: 'flask', label: 'How', value: formatText(study.facts.how) },
    { icon: 'zoom', label: 'Size', value: scaleText(study.scaleRange, levels) },
  ];
  const factItems = facts.map((fact) => `
    <li class="fact">${icon(fact.icon)}<span class="fact__label">${fact.label}</span><span>${fact.value}</span></li>`).join('');

  return `
    <article class="card card--${study.answer}">
      <div class="card__top">
        <span class="card__picture">${icon(study.icon)}</span>
        ${answerBadge(study.answer)}
      </div>
      <div class="card__body">
        <h3>${formatText(study.name)}</h3>
        <p class="card__finding">${formatText(study.finding)}</p>
        <ul class="facts">${factItems}</ul>
        <p class="card__rating">Hi Knowledge expert rating: ${formatText(study.opinions.experts)}</p>
        <button class="button" data-action="show-study" data-study="${study.id}">Details and sources</button>
      </div>
    </article>`;
}

export function zoomView(data) {
  const levels = data.scaleLevels.map((level) => `
    <span class="zoom__level">${icon(level.icon)}<span>${escapeHtml(level.label)}</span></span>`).join('');

  const studies = data.studies.map((study) => {
    const [first, last] = study.scaleRange;
    // With a name column (wide screens) the levels start at column 2, without it at column 1.
    const columns = `--band: ${first + 2} / ${last + 3}; --band-narrow: ${first + 1} / ${last + 2}`;
    const answer = ANSWERS[study.answer];
    return `
      <button class="zoom__study" data-action="show-study" data-study="${study.id}" style="${columns}">
        <span class="zoom__name">${icon(study.icon)}${formatText(study.name)}</span>
        <span class="zoom__track"></span>
        <span class="zoom__band zoom__band--${study.answer}">${icon(answer.icon)}${answer.label}</span>
      </button>`;
  }).join('');

  return `
    <div class="zoom" style="--levels: ${data.scaleLevels.length}">
      <div class="zoom__levels"><span class="zoom__corner"></span>${levels}</div>
      ${studies}
    </div>`;
}

export function gridView(data) {
  const studies = data.studies;
  const heads = studies.map((study) => `
    <div class="grid__head">
      <span class="grid__study">${icon(study.icon)}${formatText(study.name)}</span>
      ${answerBadge(study.answer, true)}
    </div>`).join('');

  const rows = ROWS.map((row) => {
    const cells = studies.map((study) => `
      <button class="cell" data-action="show-part" data-study="${study.id}" data-row="${row.key}" data-part="${row.part}">
        ${formatText(study.compare[row.key])}
      </button>`).join('');
    return `
      <div class="grid__label">
        <span class="part-letter" title="${PARTS[row.part].name}">${row.part}</span>
        <span><strong>${row.label}</strong><small>${PARTS[row.part].name}</small></span>
      </div>
      ${cells}`;
  }).join('');

  return `
    <div class="grid" style="--studies: ${studies.length}">
      <div class="grid__corner"></div>
      ${heads}
      ${rows}
    </div>`;
}

export function differencesView(data) {
  return Object.entries(DIFFERENCE_TYPES).map(([type, group]) => {
    const items = data.differences.filter((difference) => difference.type === type);
    return `
      <section class="differences__group differences__group--${type}">
        <h3 class="differences__title">${icon(group.icon)}${group.title}</h3>
        <p class="differences__hint">${group.hint}</p>
        <ul class="differences__list">${items.map(differenceView).join('')}</ul>
      </section>`;
  }).join('');
}

function differenceView(difference) {
  const chips = difference.studies.map((id) => {
    const study = findStudy(id);
    return study ? `<span class="chip">${icon(study.icon)}${escapeHtml(study.short)}</span>` : '';
  }).join('');
  return `
    <li class="difference" data-difference="${difference.id}">
      <h4>${formatText(difference.title)}</h4>
      <p>${formatText(difference.text)}</p>
      <div class="difference__footer">
        <span class="chips">${chips || '<mark class="todo">TODO: add studies</mark>'}</span>
        <button class="button button--small" data-action="toggle-difference" data-difference="${difference.id}" aria-pressed="false">Show me</button>
      </div>
    </li>`;
}

export function sourcesView(data) {
  return data.studies.map((study) => {
    const doiLink = `https://doi.org/${escapeHtml(study.doi)}`;
    return `<li>${formatText(study.citation)} <a href="${doiLink}" target="_blank" rel="noopener">${doiLink}</a></li>`;
  }).join('');
}
