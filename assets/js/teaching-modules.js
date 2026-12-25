/* Teaching page: builds the module cards from the list of the tutorials site
   (matieres.js in shervinkarimi/sitetd), so a module added there shows up here.
   Labels are in French and match the home page of the tutorials site.
   If the list cannot be loaded, the plain link already in the page stays. */
(function () {
  var box = document.getElementById('td-modules');
  if (!box) return;
  var site = box.dataset.site;

  // Same pictograms as the tutorials site; an unknown name falls back to "livre"
  var ICONS = {
    sante: '<path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7z"/><path d="M3.2 12h4.3l1.5-3 3 6 1.5-3h7.3"/>',
    graphique: '<path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 6-6"/>',
    balance: '<path d="M12 3v18"/><path d="M5 21h14"/><path d="M3 7h18"/><path d="M6 7l-3 7a3 3 0 0 0 6 0z"/><path d="M18 7l-3 7a3 3 0 0 0 6 0z"/>',
    livre: '<path d="M2 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H2z"/><path d="M22 4h-7a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h8z"/>',
    calcul: '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M8 6h8M8 11h.01M12 11h.01M16 11h.01M8 15h.01M12 15h.01M16 15h.01M8 19h8"/>',
    globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20z"/>'
  };

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  }

  // Compact card: pictogram, title, length and button. Topics stay on the tutorials site.
  function card(m) {
    var soon = m.statut === 'bientot' || !m.page, demo = m.statut === 'demo';
    var c = el('div', 'td-card ' + (soon ? 'td-off' : demo ? 'td-demo' : 'td-on'));
    c.lang = 'fr';

    var head = el('div', 'td-head'), icon = el('span', 'td-picto');
    icon.innerHTML = '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[m.icone] || ICONS.livre) + '</svg>';
    head.append(icon, el('strong', '', m.titre));

    var length = [m.exercices ? m.exercices + ' exercices' : '', m.duree].filter(Boolean).join(' · ');
    var foot = el('div', 'td-foot');
    foot.append(el('span', 'td-count', soon ? 'Bientôt disponible' : length));
    if (!soon) {
      var a = el('a', 'td-btn', demo ? 'Essayer' : 'Commencer');
      a.href = site; // always the home page of the tutorials site, not the module page
      a.target = '_blank';
      foot.append(a);
    }
    c.append(head, foot);
    return c;
  }

  var s = document.createElement('script');
  s.src = site + 'matieres.js';
  s.onload = function () {
    if (Array.isArray(window.MATIERES) && window.MATIERES.length) box.replaceChildren.apply(box, window.MATIERES.map(card));
    s.remove();
  };
  document.head.append(s);
})();
