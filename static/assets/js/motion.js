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
