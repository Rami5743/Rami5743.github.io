// count.js: counts visits to the pages of rami5743.github.io with GoatCounter
// (no cookies, nothing personal is stored). A page joins with one line:
//
//   <script async src="https://rami5743.github.io/count.js"></script>
//
// Every page is recorded under its own path, without the query string, so
// ?lang=en and ?sort=… count as the same page. The numbers are on the
// GoatCounter dashboard of ENDPOINT. To move to another GoatCounter site,
// change ENDPOINT; no page needs to change.
//
// An address that only sends the visitor on somewhere else (dna/) is counted
// under its own path and then moves on, with the target in data-then:
//
//   <script async src="https://rami5743.github.io/count.js"
//           data-then="examples/chr7_real_browser.html"></script>
//
// The count goes out with sendBeacon, which the browser finishes after the
// page is left, so the visitor is sent on at once. If GoatCounter cannot be
// reached (a blocker, a network fault) the visitor is sent on anyway.
(function () {
  "use strict";
  var ENDPOINT = "https://theonemachine.goatcounter.com/count";
  var me = document.currentScript;
  var then = me && me.getAttribute("data-then");
  window.goatcounter = { path: location.pathname || "/", no_onload: !!then };
  var s = document.createElement("script");
  s.async = true;
  s.src = "https://gc.zgo.at/count.js";
  s.setAttribute("data-goatcounter", ENDPOINT);
  if (then) {
    var gone = false;
    var go = function () { if (!gone) { gone = true; location.replace(then); } };
    s.onload = function () {
      try { window.goatcounter.count(); } catch (err) { /* go on regardless */ }
      go();
    };
    s.onerror = go;
    setTimeout(go, 1500);
  }
  document.head.appendChild(s);
})();
