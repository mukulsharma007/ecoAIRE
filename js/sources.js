// Links and locations that lead from a note to the exact place in a paper.

import { escapeHtml, formatText, isFilled } from './text.js';

// The PDF.js viewer on this site. Each study's PDF is given by "pdfFile" in data/studies.json.
const PDF_VIEWER = 'pdfjs/web/viewer.html';

// One "Open the source" button per note. It opens the study's PDF on this site (pdfFile)
// at the note's page and highlights the words in textFragment (or the quote, if that is empty).
// A study without a pdfFile opens the journal's PDF at that page instead.
export function linksToSource(study, note) {
  const label = 'Open the source';

  if (isFilled(note.url)) return [{ href: note.url, label }];

  const words = (note.textFragment || note.quote || '').trim();
  if (isFilled(study.pdfFile) && isFilled(words)) {
    const search = encodeURIComponent(words);
    const href = `${PDF_VIEWER}?file=../../${study.pdfFile}#page=${note.pdfPage}&search=${search}&phrase=true`;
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
