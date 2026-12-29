/* Regent Hat Collection — home page search + category filters */
(function () {
  var grid = document.getElementById('grid');
  if (!grid) return;
  var chipsBox = document.getElementById('chips');
  var input = document.getElementById('q');
  var empty = document.getElementById('empty');
  var count = document.getElementById('count');
  var cards = Array.prototype.slice.call(document.querySelectorAll('.card'));
  var categories = ['All', 'Hats & Caps', 'Helmets', 'Crowns & Headwear'];
  var params = new URLSearchParams(window.location.search);
  var cur = params.get('cat');
  if (categories.indexOf(cur) === -1) cur = 'All';

  function renderChips() {
    chipsBox.innerHTML = '';
    categories.forEach(function (c) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'chip' + (c === cur ? ' on' : '');
      b.textContent = c;
      b.setAttribute('aria-pressed', c === cur ? 'true' : 'false');
      b.addEventListener('click', function () { cur = c; renderChips(); apply(); });
      chipsBox.appendChild(b);
    });
  }

  function apply() {
    var q = (input.value || '').trim().toLowerCase();
    var shown = 0;
    cards.forEach(function (card) {
      var ok = (cur === 'All' || card.dataset.cat === cur) && (!q || card.dataset.q.indexOf(q) !== -1);
      card.style.display = ok ? '' : 'none';
      if (ok) shown++;
    });
    if (empty) empty.style.display = shown ? 'none' : 'block';
    if (count) count.textContent = shown + ' of ' + cards.length + ' hats';
  }

  input.addEventListener('input', apply);
  document.addEventListener('keydown', function (e) {
    if (e.key === '/' && document.activeElement !== input) { e.preventDefault(); input.focus(); }
    if (e.key === 'Escape' && document.activeElement === input) { input.value = ''; apply(); input.blur(); }
  });
  renderChips();
  apply();
})();
