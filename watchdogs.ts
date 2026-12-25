// @ts-nocheck
/* Self-healing for unattended years: reload when the clock jumps (e.g. after a power cut the time gets corrected by the network) or when the screen freezes. */
(function () {
  if (typeof window === 'undefined' || window.__wsbWatchdogs) return;
  window.__wsbWatchdogs = true;
  var perf = typeof performance !== 'undefined' && performance.now ? performance : null;
  var base = Date.now() - (perf ? perf.now() : 0);
  function reloadNow(reason) {
    try {
      var last = parseInt(localStorage.getItem('wsb_wd_last') || '0', 10);
      var min = reason === 'clock' ? 60000 : 600000; // never reload in a loop
      if (Date.now() - last < min) return;
      localStorage.setItem('wsb_wd_last', String(Date.now()));
    } catch (e) {}
    try { location.reload(); } catch (e) {}
  }
  // 1) clock correction: the system time moved by more than 2 minutes compared to the page's own timer
  if (perf) {
    setInterval(function () {
      var drift = Date.now() - (base + perf.now());
      if (Math.abs(drift) > 120000) reloadNow('clock');
    }, 10000);
  }
  // 2) frozen screen: nothing on screen changed for 2 minutes (the seconds of the clock normally change every second)
  var lastSig = null, same = 0;
  setInterval(function () {
    try {
      var sig = document.body ? document.body.innerText : '';
      if (sig === lastSig) same++; else { same = 0; lastSig = sig; }
      if (same >= 6) { same = 0; reloadNow('freeze'); }
    } catch (e) {}
  }, 20000);
})();

export {};
