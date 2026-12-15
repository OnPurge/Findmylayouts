(function () {
  "use strict";

  var config = window.PORTFOLIO || {};

  /* Links marked data-link="email | linkedin | resume" are filled from config.js */
  document.querySelectorAll("[data-link]").forEach(function (link) {
    var type = link.dataset.link;
    if (!config[type]) return;
    link.href = type === "email" ? "mailto:" + config.email : config[type];
    if (type !== "email") {
      link.target = "_blank";
      link.rel = "noopener";
    }
  });

  /* Back to top */
  var top = document.querySelector("[data-back-to-top]");
  if (top) {
    top.addEventListener("click", function (event) {
      event.preventDefault();
      var calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: 0, behavior: calm ? "auto" : "smooth" });
      document.querySelector("#main").focus({ preventScroll: true });
    });
  }

  /* Concept film: the video only loads when someone presses play */
  var player = document.querySelector("[data-player]");
  if (player) {
    var poster = player.querySelector("[data-poster]");
    var video = player.querySelector("video");
    var meta = player.querySelector("[data-film-meta]");

    var showPoster = function (message) {
      video.hidden = true;
      poster.hidden = false;
      if (message) meta.textContent = message;
    };

    video.addEventListener("error", function () {
      showPoster("The film isn't available right now.");
    });
    video.addEventListener("ended", function () {
      showPoster();
      poster.focus();
    });
    poster.addEventListener("click", function () {
      if (!video.src) video.src = config.film || "assets/video/tracer-concept-film.mp4";
      poster.hidden = true;
      video.hidden = false;
      video.focus();
      var started = video.play();
      if (started) started.catch(function () { /* the error listener handles missing files */ });
    });
  }
})();
