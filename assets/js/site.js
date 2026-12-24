/* Shared site behaviour, phase 2. */
(function () {
  if (new Date().getMonth() === 11) {
    document.documentElement.classList.add('is-december');
  }

  var main = document.querySelector('main');
  if (main && !main.id) main.id = 'main-content';
  if (main && !document.querySelector('.skip-link')) {
    var skip = document.createElement('a');
    skip.className = 'skip-link';
    skip.href = '#' + main.id;
    skip.textContent = 'skip to content';
    document.body.insertBefore(skip, document.body.firstChild);
  }

  /* Folder rails duplicate the top navigation. Keep them as a visual
     desktop accent without adding keyboard or screen-reader stops. */
  document.querySelectorAll('.mac-folder-dock,.page-folder-dock').forEach(function (dock) {
    dock.setAttribute('aria-hidden', 'true');
    dock.querySelectorAll('a').forEach(function (link) {
      link.setAttribute('tabindex', '-1');
    });
  });
})();
