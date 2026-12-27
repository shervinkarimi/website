/* Changing tab: the line under the menu glides to the new tab, the old page leaves on
   one side and the new one comes in from the other, following the order of the tabs.
   Works on top of Turbo; styles are in custom.css ("Changement d'onglet").
   Without this script, the tabs keep their own fixed line. */
(function () {
  var root = document.documentElement;
  if (root.classList.contains('has-glide')) return;
  root.classList.add('has-glide');
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ----- The line ----- */
  function placeLines(gliding) {
    document.querySelectorAll('.greedy-nav, .phone-nav').forEach(function (nav) {
      var line = nav.querySelector('.tab-line');
      if (!line) {
        line = document.createElement('span');
        line.className = 'tab-line';
        nav.append(line);
      }
      var tab = nav.querySelector('.visible-links .selected a') || (nav.matches('.phone-nav') && nav.querySelector('.selected a'));
      var box = tab && tab.getBoundingClientRect();
      if (!box || !box.width) { line.style.width = 0; return; }
      var from = nav.getBoundingClientRect();
      line.classList.toggle('gliding', Boolean(gliding) && line.offsetWidth > 0);
      line.style.left = box.left - from.left + 'px';
      line.style.width = box.width + 'px';
      line.style.top = box.bottom - from.top - line.offsetHeight + 'px';
    });
  }

  /* ----- The pages ----- */
  function tabIndex(body) {
    return Array.prototype.findIndex.call(body.querySelectorAll('.phone-nav li'), function (li) {
      return li.classList.contains('selected');
    });
  }

  function clean(body) {
    body.querySelectorAll('.page-leaving').forEach(function (e) { e.remove(); });
    body.querySelectorAll('.page-entering').forEach(function (e) { e.classList.remove('page-entering'); });
    root.classList.remove('page-sliding');
  }

  /* Copy of the page being left, frozen where it is on the screen */
  function leavingPage(main) {
    var layer = document.createElement('div'), sheet = document.createElement('div'), copy = main.cloneNode(true);
    copy.querySelectorAll('script, [data-turbo-permanent]').forEach(function (e) { e.remove(); });
    copy.querySelectorAll('[id]').forEach(function (e) { e.removeAttribute('id'); });
    copy.classList.remove('page-entering');
    layer.className = 'page-leaving';
    layer.setAttribute('aria-hidden', 'true');
    layer.inert = true;
    sheet.style.top = main.getBoundingClientRect().top - parseFloat(getComputedStyle(main).marginTop) + 'px';
    sheet.append(copy);
    layer.append(sheet);
    return layer;
  }

  document.addEventListener('turbo:before-cache', function () { clean(document.body); });

  document.addEventListener('turbo:before-render', function (event) {
    var next = event.detail.newBody, main = document.querySelector('#main'), nextMain = next.querySelector('#main');
    var from = tabIndex(document.body), to = tabIndex(next);
    root.classList.add('page-changed');
    clean(next);
    root.classList.remove('page-sliding');
    if (calm.matches || !main || !nextMain || from < 0 || to < 0 || from === to) return;

    root.style.setProperty('--slide', to > from ? 1 : -1);
    root.classList.add('page-sliding');
    next.append(leavingPage(main));
    nextMain.classList.add('page-entering');
    nextMain.addEventListener('animationend', function (e) {
      if (e.target === nextMain) clean(document.body);
    });
  });

  document.addEventListener('turbo:render', function () {
    if (window.updateActiveTab) window.updateActiveTab();
    placeLines(!calm.matches);
  });
  document.addEventListener('turbo:load', function () { placeLines(true); });
  window.addEventListener('resize', function () { placeLines(false); });
  window.addEventListener('load', function () { placeLines(false); });
  if (document.readyState !== 'loading') placeLines(false);
  else document.addEventListener('DOMContentLoaded', function () { placeLines(false); });
})();
