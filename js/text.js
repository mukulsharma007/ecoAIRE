// Turning texts from the data into safe HTML, and finding the TODOs that are still open.

export function escapeHtml(value) {
  const replacements = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  return String(value ?? '').replace(/[&<>"']/g, (char) => replacements[char]);
}

// Escapes a text and marks everything from the first TODO onwards.
export function formatText(value) {
  const str = String(value ?? '');
  const todoAt = str.indexOf('TODO');
  if (todoAt === -1) return escapeHtml(str);
  return escapeHtml(str.slice(0, todoAt)) + `<mark class="todo">${escapeHtml(str.slice(todoAt))}</mark>`;
}

// True when a field has real content: not empty and not a TODO.
export function isFilled(value) {
  const str = String(value ?? '').trim();
  return str !== '' && !str.includes('TODO');
}

// Counts the texts that still contain TODO. Keys starting with _ are notes for the editor and are skipped.
export function countTodos(value) {
  if (typeof value === 'string') return value.includes('TODO') ? 1 : 0;
  if (Array.isArray(value)) return value.reduce((sum, item) => sum + countTodos(item), 0);
  if (value && typeof value === 'object') {
    return Object.entries(value)
      .filter(([key]) => !key.startsWith('_'))
      .reduce((sum, [, item]) => sum + countTodos(item), 0);
  }
  return 0;
}
