/* The Mum Circle: quiet motion and form helpers. No libraries.
   The "js" class is added by an inline line in <head> so nothing flashes. */
(function () {
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* (3) "falling long": reserve the final width first, so the line never reflows */
  var longs = document.querySelectorAll(".long");
  function sizeLong(el) {
    el.style.width = "";
    el.style.letterSpacing = ".08em";
    var w = el.getBoundingClientRect().width;
    el.style.letterSpacing = "";
    el.style.width = Math.ceil(w) + "px";
  }
  if (longs.length) {
    var ready = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
    ready.then(function () {
      Array.prototype.forEach.call(longs, sizeLong);
      if (reduce || !("IntersectionObserver" in window)) {
        Array.prototype.forEach.call(longs, function (el) { el.classList.add("is-wide"); });
        return;
      }
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { e.target.classList.add("is-wide"); io.unobserve(e.target); }
        });
      }, { threshold: 1 });
      Array.prototype.forEach.call(longs, function (el) { io.observe(el); });
    });
    window.addEventListener("resize", function () { Array.prototype.forEach.call(longs, sizeLong); });
  }

  /* (6) the 90-Day Design Path hairline follows the reader through its section */
  var lines = document.querySelectorAll(".path-line");
  if (lines.length && !reduce) {
    var ticking = false;
    var update = function () {
      ticking = false;
      var vh = window.innerHeight;
      Array.prototype.forEach.call(lines, function (line) {
        var sec = line.closest("[data-path-section]") || line.parentNode;
        var r = sec.getBoundingClientRect();
        // 0 when the section top reaches 80% of the viewport, 1 when its bottom reaches 40%
        var start = vh * 0.8, end = vh * 0.4;
        var p = (start - r.top) / ((start - end) + r.height);
        p = Math.max(0, Math.min(1, p));
        line.style.setProperty("--p", p.toFixed(3));
      });
    };
    window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    window.addEventListener("resize", update);
    update();
  }

  /* (7) Scripts module: ARIA tabs; advances every 7 s while idle and in view;
     stops for good once the visitor interacts. No auto-advance under reduced motion. */
  Array.prototype.forEach.call(document.querySelectorAll("[data-scripts]"), function (mod) {
    var tabs = mod.querySelectorAll('[role="tab"]');
    var panels = mod.querySelectorAll('[role="tabpanel"]');
    var current = 0, timer = null, stopped = reduce, visible = false;
    function select(i, focus) {
      current = (i + tabs.length) % tabs.length;
      Array.prototype.forEach.call(tabs, function (t, j) {
        var on = j === current;
        t.setAttribute("aria-selected", on ? "true" : "false");
        t.tabIndex = on ? 0 : -1;
        panels[j].classList.toggle("is-active", on);
      });
      if (focus) tabs[current].focus();
    }
    function stop() { stopped = true; clearInterval(timer); timer = null; }
    function run() {
      clearInterval(timer); timer = null;
      if (!stopped && visible) timer = setInterval(function () { select(current + 1, false); }, 7000);
    }
    Array.prototype.forEach.call(tabs, function (t, i) {
      t.addEventListener("click", function () { stop(); select(i, false); });
      t.addEventListener("keydown", function (e) {
        var k = e.key, n = null;
        if (k === "ArrowRight") n = current + 1; else if (k === "ArrowLeft") n = current - 1;
        else if (k === "Home") n = 0; else if (k === "End") n = tabs.length - 1;
        if (n !== null) { e.preventDefault(); stop(); select(n, true); }
      });
    });
    ["pointerdown", "focusin"].forEach(function (ev) { mod.addEventListener(ev, stop); });
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (es) { visible = es[0].isIntersecting; run(); }, { threshold: 0.6 }).observe(mod);
    }
  });

  /* Forms: send marketing_consent and is_gift as an explicit "no" when the box is left unticked.
     Without JavaScript the field is simply empty, which also means no. */
  Array.prototype.forEach.call(document.querySelectorAll("form[data-netlify]"), function (form) {
    form.addEventListener("submit", function () {
      ["marketing_consent", "is_gift"].forEach(function (name) {
        var box = form.querySelector('input[type="checkbox"][name="' + name + '"]');
        if (box && !box.checked) {
          var h = document.createElement("input");
          h.type = "hidden"; h.name = name; h.value = "no";
          form.appendChild(h);
        }
      });
    });
  });
})();
