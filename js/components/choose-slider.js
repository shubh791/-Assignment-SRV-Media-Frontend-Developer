/* =========================================================
   choose-slider.js — "Choose the School" cards
   Desktop: static grid. Mobile (<=720px): swipeable slider with
   pagination dots. Re-evaluates on viewport change.
   ========================================================= */
(function () {
  'use strict';
  window.PSE.register(function () {
    var grid = document.getElementById('chooseGrid');
    var dotsWrap = document.getElementById('chooseDots');
    if (!grid) return;

    var count = grid.children.length;
    var index = 0;
    var mq = window.matchMedia('(max-width: 720px)');

    function renderDots() {
      if (!dotsWrap) return;
      dotsWrap.innerHTML = '';
      for (var i = 0; i < count; i++) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'dots__dot' + (i === index ? ' is-active' : '');
        b.setAttribute('aria-label', 'Go to slide ' + (i + 1));
        (function (idx) { b.addEventListener('click', function () { go(idx); }); })(i);
        dotsWrap.appendChild(b);
      }
    }
    function apply() {
      grid.style.transform = mq.matches ? 'translateX(' + (-index * 100) + '%)' : 'none';
      if (dotsWrap) {
        [].forEach.call(dotsWrap.children, function (d, i) {
          d.classList.toggle('is-active', i === index);
        });
      }
    }
    function go(i) {
      index = Math.max(0, Math.min(count - 1, i));
      apply();
    }

    renderDots();
    apply();
    mq.addEventListener('change', apply);
    window.PSE.addSwipe(grid, function (dir) { if (mq.matches) go(index + dir); });
  });
})();
