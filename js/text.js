export function escapeHtml(value) {
  const replacements = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  return String(value ?? '').replace(/[&<>"']/g, (char) => replacements[char]);
}

export function formatText(value) {
  
  return escapeHtml(value);
}

export function isFilled(value) {
  return String(value ?? '').trim() !== '';

}



