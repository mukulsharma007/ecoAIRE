// Links and locations that lead from a note to the exact place in a paper.

import { escapeHtml, formatText, isFilled } from './text.js';

// All precise links available for a note: the highlighted passage online and the PDF page.
// A note can name its own web page (htmlUrl), e.g. an abstract page when the full text is only a PDF.
export function linksToSource(study, note) {
  const links = [];
  const webPage = isFilled(note.htmlUrl) ? note.htmlUrl : study.htmlUrl;

  if (isFilled(note.url)) links.push({ href: note.url, label: 'Open the source' });

  if (isFilled(note.textFragment) && isFilled(webPage)) {
    const words = encodeURIComponent(note.textFragment.trim()).replace(/-/g, '%2D');
    links.push({ href: `${webPage}#:~:text=${words}`, label: 'Highlight it online' });
  }

  if (isFilled(note.pdfPage) && isFilled(study.pdfUrl)) {
    links.push({ href: `${study.pdfUrl}#page=${note.pdfPage}`, label: `Open PDF page ${note.pdfPage}` });
  }

  if (links.length === 0) {
    const href = [study.htmlUrl, study.pdfUrl].find(isFilled) || `https://doi.org/${study.doi}`;
    links.push({ href, label: 'Open the paper' });
  }
  return links;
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
