// Simple line icons, drawn on a 24 × 24 grid. They take the colour of the text around them.

const ICONS = {
  fish: '<path d="M2 12c3-5.5 10-6 14-2l5-3v10l-5-3c-4 4-11 3.5-14-2z"/><circle cx="7" cy="11.2" r="1" fill="currentColor" stroke="none"/>',
  plant: '<path d="M12 21v-9"/><path d="M12 14c-4 0-7-3-7-7 4 0 7 3 7 7z"/><path d="M12 12c0-4 3-7 7-7 0 4-3 7-7 7z"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3c3.5 3.5 3.5 14.5 0 18-3.5-3.5-3.5-14.5 0-18z"/>',
  tank: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/>',
  site: '<rect x="4" y="4" width="16" height="16" rx="1"/><path d="M12 4v16M4 12h16"/>',
  stream: '<path d="M2 9c3-3 5 3 8 0s5 3 8 0 3-1 4 0"/><path d="M2 15c3-3 5 3 8 0s5 3 8 0 3-1 4 0"/>',
  basin: '<path d="M12 21v-8"/><path d="M12 13 6.5 6"/><path d="m12 13 5.5-7"/><path d="M8.8 9 4 9.5"/><path d="m15.2 9 4.8.5"/><path d="M6.5 6 5 3"/><path d="M17.5 6 19 3"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7"/>',
  question: '<path d="M9 9a3 3 0 1 1 4.4 2.7c-.9.5-1.4 1.1-1.4 2.3"/><circle cx="12" cy="18" r="1" fill="currentColor" stroke="none"/>',
  cross: '<path d="M6 6l12 12M18 6 6 18"/>',
  enter: '<path d="M14 4h5a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-5"/><path d="M3 12h11"/><path d="m10 8 4 4-4 4"/>',
  pin: '<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  flask: '<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-9V3"/><path d="M7.5 15h9"/>',
  zoom: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5.5 5.5"/>',
  ruler: '<rect x="2.5" y="8" width="19" height="8" rx="1.5"/><path d="M6.5 8v3M10.5 8v4M14.5 8v3M18.5 8v4"/>',
  bulb: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.6 10.8c.7.5 1.1 1.3 1.1 2.2h5c0-.9.4-1.7 1.1-2.2A6 6 0 0 0 12 3z"/>',
  book: '<path d="M4 4.5A1.5 1.5 0 0 1 5.5 3H20v15H5.5A1.5 1.5 0 0 0 4 19.5z"/><path d="M4 19.5A1.5 1.5 0 0 0 5.5 21H20"/>',
  image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5-9 9"/>',
  table: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M3 15h18M10 4v16"/>',
};

export function icon(name) {
  return `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name] || ''}</svg>`;
}
