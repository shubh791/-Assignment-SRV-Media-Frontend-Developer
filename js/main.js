/* =========================================================
   main.js — bootstrap
   Runs every registered component once the DOM is ready.
   Load order (see index.html): helpers → components… → main
   ========================================================= */
(function () {
  'use strict';
  function init() {
    (window.PSE.modules || []).forEach(function (module) {
      try { module(); } catch (err) { console.error('[PSE] module failed:', err); }
    });
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
