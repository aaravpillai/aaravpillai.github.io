/* Shared site behaviour, phase 2. One copy of snowfall and folder dragging. */
(function () {
  var isDecember = new Date().getMonth() === 11;
  if (isDecember) document.documentElement.classList.add('is-december');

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

  /* Draggable folder accent. A plain click still follows the link;
     dragging past a small threshold suppresses that click once. */
  document.querySelectorAll('.mac-folder-link').forEach(function (el) {
    var startX = 0, startY = 0, baseX = 0, baseY = 0, moved = false, active = false;
    el.addEventListener('pointerdown', function (e) {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      active = true; moved = false;
      startX = e.clientX; startY = e.clientY;
      baseX = parseFloat(el.dataset.x || '0'); baseY = parseFloat(el.dataset.y || '0');
      el.setPointerCapture(e.pointerId);
    });
    el.addEventListener('pointermove', function (e) {
      if (!active) return;
      var dx = e.clientX - startX, dy = e.clientY - startY;
      if (Math.abs(dx) + Math.abs(dy) > 6) moved = true;
      if (!moved) return;
      el.dataset.x = baseX + dx; el.dataset.y = baseY + dy;
      el.style.setProperty('--folder-x', (baseX + dx) + 'px');
      el.style.setProperty('--folder-y', (baseY + dy) + 'px');
    });
    function end() {
      if (moved) {
        el.addEventListener('click', function suppress(ev) {
          ev.preventDefault(); ev.stopPropagation();
          el.removeEventListener('click', suppress, true);
        }, true);
      }
      active = false;
    }
    el.addEventListener('pointerup', end);
    el.addEventListener('pointercancel', end);
  });

  /* December snowfall, respecting reduced motion. */
  if (!isDecember) return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var symbols = ['✳', '❄', '·', '✦'];
  var made = 0;
  function flake() {
    if (made > 38) { var old = document.querySelector('.snowflake'); if (old) old.remove(); made--; }
    var el = document.createElement('span');
    el.className = 'snowflake';
    el.setAttribute('aria-hidden', 'true');
    el.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    el.style.left = (Math.random() * 100) + 'vw';
    el.style.setProperty('--drift', (Math.random() * 90 - 45) + 'px');
    var duration = 9 + Math.random() * 10;
    el.style.animationDuration = duration + 's';
    el.style.fontSize = (7 + Math.random() * 10) + 'px';
    document.body.appendChild(el); made++;
    setTimeout(function () { el.remove(); made--; }, duration * 1000);
  }
  for (var i = 0; i < 14; i++) setTimeout(flake, i * 250);
  setInterval(flake, 650);
})();

(function () {
  var nodes = document.querySelectorAll('.god-node');
  var fact = document.querySelector('.god-fact');
  if (!nodes.length || !fact) return;
  var found = 0;
  nodes.forEach(function (node) {
    node.addEventListener('click', function () {
      if (!node.classList.contains('found')) { node.classList.add('found'); found++; }
      node.setAttribute('aria-pressed', 'true');
      fact.textContent = node.getAttribute('data-fact') + ' · ' + found + '/' + nodes.length + ' found' + (found === nodes.length ? ' · cabinet complete ✳' : '');
    });
  });
})();
