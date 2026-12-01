(function () {
  var hb = document.getElementById('hb');
  var mm = document.getElementById('mm');
  var bar = document.getElementById('read-bar');

  function toggleMenu(forceOpen) {
    if (!hb || !mm) return;
    var isOpen = typeof forceOpen === 'boolean' ? forceOpen : !mm.classList.contains('open');
    mm.classList.toggle('open', isOpen);
    hb.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    hb.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
  }

  if (hb && mm) {
    hb.addEventListener('click', function () {
      toggleMenu();
    });
    mm.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        toggleMenu(false);
      });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && mm.classList.contains('open')) {
        toggleMenu(false);
      }
    });
  }

  document.querySelectorAll('.fq').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = btn.closest('.fi');
      if (!item) return;
      var willOpen = !item.classList.contains('open');
      item.classList.toggle('open', willOpen);
      btn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
    });
  });

  if (bar) {
    window.addEventListener('scroll', function () {
      var doc = document.documentElement;
      var max = doc.scrollHeight - doc.clientHeight;
      var pct = max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0;
      bar.style.width = pct.toFixed(1) + '%';
    }, { passive: true });
  }
})();
