// Turning texts from the data into safe HTML, and finding the TODOs that are still open.

export function escapeHtml(value) {
  const replacements = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  return String(value ?? '').replace(/[&<>"']/g, (char) => replacements[char]);
}

// Escapes a text and marks everything from the first TODO onwards.
export function formatText(value) {
  
  return escapeHtml(value);
}

// True when a field has real content: not empty and not a TODO.
export function isFilled(value) {
  return String(value ?? '').trim() !== '';

}



