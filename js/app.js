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

  var billInput = document.getElementById('calc-bill');
  var shareInput = document.getElementById('calc-share');
  var tierBtns = document.querySelectorAll('.calc-tier');
  var partsCost = 220;

  function updateCalc() {
    if (!billInput || !shareInput) return;
    var bill = Number(billInput.value) || 165;
    var share = Number(shareInput.value) || 22;
    var monthlySave = Math.round(bill * (share / 100));
    var yearlySave = monthlySave * 12;
    var totalSpend = 39 + partsCost;
    var paybackMonths = monthlySave > 0 ? (totalSpend / monthlySave) : 0;
    var solarCompare = Math.max(0, 12000 - totalSpend);

    var elBill = document.getElementById('calc-bill-val');
    var elShare = document.getElementById('calc-share-val');
    var elTotal = document.getElementById('res-total');
    var elMonthly = document.getElementById('res-monthly');
    var elYearly = document.getElementById('res-yearly');
    var elPayback = document.getElementById('res-payback');
    var elSolar = document.getElementById('res-solar');

    if (elBill) elBill.textContent = '$' + bill + '/mo';
    if (elShare) elShare.textContent = share + '%';
    if (elTotal) elTotal.textContent = '$' + totalSpend + ' total ($39 + $' + partsCost + ' parts)';
    if (elMonthly) elMonthly.textContent = '$' + monthlySave + '/mo';
    if (elYearly) elYearly.textContent = '$' + yearlySave.toLocaleString('en-US') + '/yr';
    if (elPayback) elPayback.textContent = paybackMonths.toFixed(1) + ' months';
    if (elSolar) elSolar.textContent = '$' + solarCompare.toLocaleString('en-US') + ' less than $12k solar';
  }

  if (billInput && shareInput) {
    billInput.addEventListener('input', updateCalc);
    shareInput.addEventListener('input', updateCalc);
    tierBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        tierBtns.forEach(function (b) {
          b.classList.remove('active');
          b.setAttribute('aria-pressed', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-pressed', 'true');
        partsCost = Number(btn.getAttribute('data-cost')) || 220;
        updateCalc();
      });
    });
    updateCalc();
  }
})();