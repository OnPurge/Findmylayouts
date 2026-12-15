/* Find my layouts · small, dependency-free interactions.
   Everything works without JavaScript; this only adds polish. */
(function () {
  var d = document;
  var root = d.documentElement;
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  root.classList.add("js");

  /* Fade sections in as they scroll into view */
  var reveals = d.querySelectorAll(".reveal");
  if (!reduce && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("is-visible"); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.06 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* Reading progress under the header */
  var bar = d.querySelector(".progress span");
  if (bar) {
    var update = function () {
      var h = root.scrollHeight - window.innerHeight;
      bar.style.transform = "scaleX(" + (h > 0 ? Math.min(1, window.scrollY / h) : 0) + ")";
    };
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
  }

  /* "On this page": highlight the part you are reading */
  var toc = d.querySelector(".toc ol");
  if (toc && "IntersectionObserver" in window) {
    var links = Array.prototype.slice.call(toc.querySelectorAll("a[href^='#']"));
    var byPart = {};
    links.forEach(function (a) { byPart[a.getAttribute("href").slice(1)] = a; });
    var mark = function (part) {
      var a = byPart[part];
      if (!a || a.getAttribute("aria-current") === "true") return;
      links.forEach(function (l) { l.removeAttribute("aria-current"); });
      a.setAttribute("aria-current", "true");
      var left = a.offsetLeft - (toc.clientWidth - a.offsetWidth) / 2;
      toc.scrollTo({ left: Math.max(0, left), behavior: reduce ? "auto" : "smooth" });
    };
    var io2 = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) mark(e.target.getAttribute("data-part")); });
    }, { rootMargin: "-40% 0px -55% 0px" });
    d.querySelectorAll("[data-part]").forEach(function (s) { io2.observe(s); });
  }

  /* Click a screenshot to see it larger. Without JS the link opens the image. */
  var dlg = d.getElementById("lightbox");
  if (dlg && typeof dlg.showModal === "function") {
    var big = dlg.querySelector("img");
    var cap = dlg.querySelector("p");
    var closeBtn = dlg.querySelector("button");
    var opener = null;
    d.addEventListener("click", function (e) {
      var link = e.target.closest && e.target.closest("a.zoom");
      if (!link) return;
      e.preventDefault();
      var img = link.querySelector("img");
      opener = link;
      big.src = link.getAttribute("href");
      big.alt = img ? img.alt : "";
      cap.textContent = img ? img.alt : "";
      dlg.showModal();
      closeBtn.focus();
    });
    closeBtn.addEventListener("click", function () { dlg.close(); });
    dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener("close", function () { big.removeAttribute("src"); if (opener) opener.focus(); });
  }
})();
