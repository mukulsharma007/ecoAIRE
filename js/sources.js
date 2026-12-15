// Links and locations that lead from a note to the exact place in a paper.

import { escapeHtml, formatText, isFilled } from './text.js';

// The PDF.js viewer on this site, and the studies whose PDF is saved as papers/<study id>.pdf
const PDF_VIEWER = 'pdfjs/web/viewer.html';
const HOSTED_PDFS = ['gu2014', 'fern2013', 'lep2008'];

// One "Open the source" button per note. For a hosted PDF it opens your copy at the
// note's page and highlights the words in textFragment (or the quote, if that is empty).
// A study whose PDF is not hosted yet opens the journal's PDF at that page instead.
export function linksToSource(study, note) {
  const label = 'Open the source';

  if (isFilled(note.url)) return [{ href: note.url, label }];

  const words = (note.textFragment || note.quote || '').trim();
  if (HOSTED_PDFS.includes(study.id) && isFilled(words)) {
    const search = encodeURIComponent(words);
    const href = `${PDF_VIEWER}?file=../../papers/${study.id}.pdf#page=${note.pdfPage}&search=${search}&phrase=true`;
    return [{ href, label }];
  }

  if (isFilled(study.pdfUrl) && isFilled(note.pdfPage)) {
    return [{ href: `${study.pdfUrl}#page=${note.pdfPage}`, label }];
  }

  const href = [study.htmlUrl, study.pdfUrl].find(isFilled) || `https://doi.org/${study.doi}`;
  return [{ href, label }];
}

// "Results, page 405" from a note's section and printed page.
export function describeLocation(note) {
  const page = String(note.page ?? '');
  const parts = [
    note.section && formatText(note.section),
    page && (page.includes('TODO') ? formatText(page) : `page ${escapeHtml(page)}`),
  ];
  return parts.filter(Boolean).join(', ') || '<mark class="todo">TODO: location</mark>';
}