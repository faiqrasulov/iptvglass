// Small page behaviour, no libraries: the hero window that changes channel, a hint for visitors who are
// not on a Mac, a jump to the install steps after Download, and a soft reveal while scrolling.
(function () {
  var doc = document.documentElement;
  var calm = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  // --- Hero window: click a channel and the picture and guide follow; it also changes by itself.
  var mac = document.querySelector(".mac");
  if (mac) {
    var rows = [].slice.call(mac.querySelectorAll(".row"));
    var panes = [].slice.call(mac.querySelectorAll(".pane"));
    var current = 1, timer = null, seen = false, touched = false;
    var show = function (n) {
      current = n;
      rows.forEach(function (r, i) { r.classList.toggle("on", i === n); });
      panes.forEach(function (p, i) { p.classList.toggle("on", i === n); });
    };
    var next = function () {
      var n = current;
      do { n = (n + 1) % rows.length; } while (rows[n].offsetParent === null && n !== current);
      show(n);
    };
    var stop = function () { if (timer) { clearInterval(timer); timer = null; } };
    var start = function () { if (!timer && !calm && !touched && seen && !document.hidden) timer = setInterval(next, 4200); };
    rows.forEach(function (r, i) {
      r.addEventListener("click", function () { touched = true; stop(); show(i); });
    });
    document.addEventListener("visibilitychange", function () { if (document.hidden) stop(); else start(); });
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (e) { seen = e[0].isIntersecting; if (seen) start(); else stop(); }, { threshold: 0.35 }).observe(mac);
    }
  }

  // --- Not on a Mac (phone, tablet, Windows, Linux): say so and offer to send the link.
  var isMac = /Mac/i.test(navigator.platform || "") && (navigator.maxTouchPoints || 0) < 2;
  var box = document.querySelector(".elsewhere");
  if (!isMac && box) {
    doc.classList.add("not-mac");
    box.hidden = false;
    var copied = box.querySelector(".copied");
    document.getElementById("send-link").addEventListener("click", function () {
      var url = location.origin + location.pathname + (doc.lang && doc.lang !== "en" ? "?lang=" + doc.lang : "");
      var done = function () { copied.hidden = false; };
      if (navigator.share) { navigator.share({ title: "IPTV Glass", url: url }).catch(function () {}); return; }
      if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(url).then(done, function () { prompt("", url); }); return; }
      prompt("", url);
    });
  }

  // --- On a Mac, Download also brings the install steps into view: the beta needs "Open Anyway" once.
  if (isMac) {
    var install = document.getElementById("install");
    var started = install && install.querySelector(".started");
    [].forEach.call(document.querySelectorAll('a[href$="IPTV-Glass.dmg"]'), function (a) {
      a.addEventListener("click", function () {
        if (!install) return;
        if (started) started.hidden = false;
        setTimeout(function () { install.scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "start" }); }, 700);
      });
    });
  }

  // --- Soft reveal on scroll. Without this script, or with reduced motion, everything is simply visible.
  if (!calm && "IntersectionObserver" in window) {
    var items = document.querySelectorAll(".trust, .why h2, .pcard, .more h2, .features li, .install h2, .steps > li, .tv-text, .tvset, .faq details, .final");
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    [].forEach.call(items, function (el) {
      var r = el.getBoundingClientRect();
      if (r.top < innerHeight) return;            // already on screen at load: leave it alone
      el.classList.add("reveal");
      io.observe(el);
    });
  }

  // --- Mac + Apple TV scene: plays once when it scrolls into view; reduced motion keeps the final state.
  var pt = document.querySelector(".pt-stage");
  if (pt && !calm && "IntersectionObserver" in window) {
    var po = new IntersectionObserver(function (e) {
      if (e[0].isIntersecting) { pt.classList.add("play"); po.disconnect(); }
    }, { threshold: 0.6 });
    po.observe(pt);
  }
})();
