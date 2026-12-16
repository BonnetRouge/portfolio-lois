(function () {
  'use strict';

  var burger = document.querySelector('.burger');
  var menu = document.getElementById('menu-principal');
  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* --- Menu mobile -------------------------------------------------------- */

  function setMenu(open) {
    burger.setAttribute('aria-expanded', String(open));
    menu.classList.toggle('is-open', open);
  }

  function isMenuOpen() {
    return burger.getAttribute('aria-expanded') === 'true';
  }

  burger.addEventListener('click', function () {
    setMenu(!isMenuOpen());
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && isMenuOpen()) {
      setMenu(false);
      burger.focus();
    }
  });

  document.addEventListener('click', function (event) {
    if (isMenuOpen() && !burger.contains(event.target) && !menu.contains(event.target)) {
      setMenu(false);
    }
  });

  /* --- Défilement doux vers les ancres ------------------------------------ */

  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (event) {
      // Laisse le navigateur gérer Ctrl/Cmd/Maj + clic (nouvel onglet, etc.)
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

      var hash = link.getAttribute('href');
      var target = document.getElementById(hash.slice(1));
      if (!target) return;

      event.preventDefault();
      setMenu(false);

      target.scrollIntoView({
        behavior: reducedMotion.matches ? 'auto' : 'smooth',
        block: 'start'
      });

      if (window.location.hash !== hash) {
        window.history.pushState(null, '', hash);
      }

      // Déplace aussi le focus, pour la navigation au clavier
      target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    });
  });
})();
