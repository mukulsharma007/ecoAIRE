// The details panel: what one study says for one part of H-O-C-E,
// or an overview of the study with its citation, links and the three opinions.

import { PARTS } from './config.js';
import { icon } from './icons.js';
import { linksToSource, describeLocation } from './sources.js';
import { escapeHtml, formatText, isFilled } from './text.js';

function sheetElement() {
  return document.querySelector('#sheet');
}

function partTabs(study, currentPart) {
  const buttons = Object.keys(PARTS).map((part) => `
    <button class="button button--small" data-action="show-part" data-study="${study.id}" data-part="${part}"
            aria-pressed="${part === currentPart}">${PARTS[part].name}</button>`).join('');
  return `<div class="part-tabs" role="group" aria-label="Parts of this study">${buttons}</div>`;
}

function noteView(study, note) {
  const quote = note.quote ? `<blockquote class="quote">${formatText(note.quote)}</blockquote>` : '';
  const figure = note.figure ? `<p class="note__where">${icon('image')}<span>${formatText(note.figure)}</span></p>` : '';
  const table = note.table ? `<p class="note__where">${icon('table')}<span>${formatText(note.table)}</span></p>` : '';
  const links = linksToSource(study, note).map((link) => `
    <a class="button button--small" href="${escapeHtml(link.href)}" target="_blank" rel="noopener">${link.label}</a>`).join('');
  return `
    <section class="note">
      <h3>${formatText(note.label)}</h3>
      <p>${formatText(note.text)}</p>
      ${quote}
      <p class="note__where">${icon('book')}<span>Found in: ${describeLocation(note)}</span></p>
      ${figure}
      ${table}
      <div class="note__links">${links}</div>
    </section>`;
}

export function partSheetView(study, part) {
  const notes = study.notes[part] || [];
  return `
    <div class="sheet__head">
      <span class="card__picture">${icon(study.icon)}</span>
      <div>
        <p class="sheet__study">${formatText(study.name)}</p>
        <h2 id="sheet-title">${PARTS[part].name}</h2>
      </div>
    </div>
    <p class="sheet__question">${PARTS[part].question}</p>
    ${notes.map((note) => noteView(study, note)).join('')}
    ${partTabs(study, part)}`;
}

export function studySheetView(study, data) {
  const links = [
    `<a class="button button--small" href="https://doi.org/${escapeHtml(study.doi)}" target="_blank" rel="noopener">DOI</a>`,
    isFilled(study.htmlUrl) ? `<a class="button button--small" href="${escapeHtml(study.htmlUrl)}" target="_blank" rel="noopener">Full text</a>` : '',
    isFilled(study.pdfUrl) ? `<a class="button button--small" href="${escapeHtml(study.pdfUrl)}" target="_blank" rel="noopener">PDF</a>` : '',
  ];
  return `
    <div class="sheet__head">
      <span class="card__picture">${icon(study.icon)}</span>
      <div>
        <p class="sheet__study">Study details</p>
        <h2 id="sheet-title">${formatText(study.name)}</h2>
      </div>
    </div>
    <p class="citation">${formatText(study.citation)}</p>
    <div class="links">${links.filter(Boolean).join('')}</div>

    <h3>Three opinions on the evidence</h3>
    <ul class="opinions">
      <li><strong>Hi Knowledge experts</strong>${formatText(study.opinions.experts)}</li>
      <li><strong>The authors</strong>${formatText(study.opinions.authors)}</li>
      <li><strong>My reading</strong>${formatText(study.opinions.mine)}</li>
    </ul>

    <h3>In the expert Excel sheet</h3>
    <p>Row ${escapeHtml(study.excel.row)} of “Relevant papers” in the
      <a href="${escapeHtml(data.hypothesis.sheetUrl)}" target="_blank" rel="noopener">biotic resistance sheet</a>:
      ${formatText(study.excel.coding)}.</p>

    ${partTabs(study, null)}`;
}

export function openSheet(html) {
  document.querySelector('#sheet-body').innerHTML = html;
  const sheet = sheetElement();
  if (!sheet.open) sheet.showModal();
  sheet.scrollTop = 0;
}

export function closeSheet() {
  sheetElement().close();
}

// Draws the close button and lets a click on the dark area outside the panel close it.
// Esc closes it too: that is built into <dialog>.
export function setUpSheet() {
  document.querySelector('.sheet__close').innerHTML = icon('cross');
  sheetElement().addEventListener('click', (event) => {
    if (event.target === event.currentTarget) closeSheet();
  });
}
