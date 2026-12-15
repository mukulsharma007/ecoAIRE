// When index.html is opened straight from the disk (file://), browsers block the page's
// modules and data. This small classic script still runs then, and shows how to open the page instead.

if (window.location.protocol === 'file:') {
  document.querySelector('#file-notice').hidden = false;
}
