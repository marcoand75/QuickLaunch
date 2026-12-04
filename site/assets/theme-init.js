// Sincrono nel <head>: evita il lampo del tema sbagliato. Deve restare minimo.
// Prefisso sito "quicklaunch_" (l'host serve più siti: evita le collisioni).
(function () {
  var root = document.documentElement;
  var saved = null;
  try { saved = localStorage.getItem('quicklaunch_theme'); } catch (e) {}
  if (saved !== 'dark' && saved !== 'light') {
    saved = matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  }
  root.dataset.theme = saved;
  root.classList.add('js');
})();
