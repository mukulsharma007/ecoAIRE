import { escapeHtml, formatText, isFilled } from './text.js';
const PDF_VIEWER = 'pdfjs/web/viewer.html';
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
export function describeLocation(note) {
  const page = String(note.page ?? '');
  const parts = [
    note.section && formatText(note.section),
    note.page && `page ${escapeHtml(note.page)}`,
  ];
  return parts.filter(Boolean).join(', ');
}