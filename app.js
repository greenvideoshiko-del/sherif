(function () {
  "use strict";

  var REEL_ID = "34Xeu8Qxv3s";

  // Showreel: swap the cover for a YouTube embed on click.
  var reel = document.getElementById("reel");
  var play = document.getElementById("reelPlay");
  if (reel && play) {
    play.addEventListener("click", function (e) {
      e.preventDefault();
      var frame = document.createElement("iframe");
      frame.src = "https://www.youtube-nocookie.com/embed/" + REEL_ID + "?autoplay=1&rel=0&modestbranding=1";
      frame.title = "ATHAR 2026 showreel";
      frame.allow = "accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture";
      frame.allowFullscreen = true;
      reel.innerHTML = "";
      reel.appendChild(frame);
      reel.style.cursor = "default";
    });
  }

  // Cards: swap the poster for the real player on click (YouTube embed or local video).
  Array.prototype.forEach.call(document.querySelectorAll(".js-play"), function (btn) {
    btn.addEventListener("click", function () {
      var yt = btn.getAttribute("data-yt");
      var src = btn.getAttribute("data-video");
      var el;
      if (yt) {
        el = document.createElement("iframe");
        el.src = "https://www.youtube-nocookie.com/embed/" + yt + "?autoplay=1&rel=0&modestbranding=1&playsinline=1";
        el.title = btn.getAttribute("aria-label") || "Video";
        el.allow = "accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture";
        el.allowFullscreen = true;
      } else if (src) {
        el = document.createElement("video");
        el.src = src;
        el.controls = true;
        el.autoplay = true;
        el.playsInline = true;
        el.preload = "metadata";
        el.setAttribute("playsinline", "");
        el.title = btn.getAttribute("aria-label") || "Video";
      }
      if (!el) { return; }
      btn.innerHTML = "";
      btn.appendChild(el);
      btn.style.cursor = "default";
    }, { once: true });
  });

  // Filters
  var chips = document.querySelectorAll(".chip");
  var cards = document.querySelectorAll(".card");
  Array.prototype.forEach.call(chips, function (chip) {
    chip.addEventListener("click", function () {
      var want = chip.getAttribute("data-filter");
      Array.prototype.forEach.call(chips, function (c) {
        var on = c === chip;
        c.classList.toggle("is-active", on);
        c.setAttribute("aria-selected", on ? "true" : "false");
      });
      Array.prototype.forEach.call(cards, function (card) {
        var kind = card.getAttribute("data-kind");
        card.classList.toggle("is-hidden", want !== "all" && kind !== want);
      });
    });
  });

  // Copy email
  var copyBtn = document.getElementById("copyEmail");
  if (copyBtn) {
    copyBtn.addEventListener("click", function () {
      var email = copyBtn.getAttribute("data-email");
      var done = function () {
        copyBtn.textContent = "COPIED";
        setTimeout(function () { copyBtn.textContent = "COPY EMAIL"; }, 1800);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(done, done);
      } else {
        var tmp = document.createElement("textarea");
        tmp.value = email;
        document.body.appendChild(tmp);
        tmp.select();
        try { document.execCommand("copy"); } catch (err) {}
        document.body.removeChild(tmp);
        done();
      }
    });
  }

  // Reveal on scroll
  var targets = document.querySelectorAll(".card, .about-copy, .about-tools, .contact-line");
  if ("IntersectionObserver" in window) {
    Array.prototype.forEach.call(targets, function (el) { el.classList.add("reveal"); });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    Array.prototype.forEach.call(targets, function (el) { io.observe(el); });
    // Safety net: never leave content invisible if the observer misses.
    setTimeout(function () {
      Array.prototype.forEach.call(targets, function (el) { el.classList.add("is-in"); });
    }, 1400);
  }
})();
