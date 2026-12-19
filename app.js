/* locked page: the content is encrypted, the key comes from the password */
(function () {
  "use strict";

  var K = {
    it: 310000,
    salt: "7g7JuRZRItq8OUJDvG83DQ==",
    iv: "7UjQL7g1Hyn5ariF",
    ct: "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"
  };

  var te = new TextEncoder();
  var td = new TextDecoder();
  var gate = document.getElementById("gate");
  var site = document.getElementById("site");
  var form = document.getElementById("gate-form");
  var input = document.getElementById("pass");
  var msg = document.getElementById("gate-msg");
  var eye = document.getElementById("eye");

  function b64d(s) {
    var b = atob(s), u = new Uint8Array(b.length);
    for (var i = 0; i < b.length; i++) u[i] = b.charCodeAt(i);
    return u;
  }

  function unlock(pw) {
    return crypto.subtle
      .importKey("raw", te.encode(pw), { name: "PBKDF2" }, false, ["deriveKey"])
      .then(function (base) {
        return crypto.subtle.deriveKey(
          { name: "PBKDF2", salt: b64d(K.salt), iterations: K.it, hash: "SHA-256" },
          base,
          { name: "AES-GCM", length: 256 },
          false,
          ["decrypt"]
        );
      })
      .then(function (key) {
        return crypto.subtle.decrypt(
          { name: "AES-GCM", iv: b64d(K.iv), tagLength: 128 },
          key,
          b64d(K.ct)
        );
      })
      .then(function (buf) { return td.decode(buf); });
  }

  function busy(on) {
    if (!form) return;
    form.classList.toggle("is-busy", !!on);
    var btn = form.querySelector(".gate-btn");
    if (btn) btn.disabled = !!on;
    if (input) input.readOnly = !!on;
  }

  function wrong() {
    if (msg) msg.textContent = "\uD83D\uDC94";
    gate.classList.remove("shake");
    void gate.offsetWidth;
    gate.classList.add("shake");
    if (input) { input.value = ""; input.focus(); }
  }

  function open(html) {
    site.innerHTML = html;
    site.hidden = false;
    document.body.style.overflow = "";
    if (gate) {
      gate.classList.add("is-open");
      window.setTimeout(function () { if (gate) gate.remove(); }, 500);
    }
    wire();
  }

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (form.classList.contains("is-busy")) return;
      var value = (input && input.value ? input.value : "").trim().toLowerCase();
      if (!value) { if (input) input.focus(); return; }
      if (msg) msg.textContent = "";
      if (!(window.crypto && crypto.subtle && window.TextEncoder)) {
        if (msg) msg.textContent = "\u26A0";
        return;
      }
      busy(true);
      unlock(value)
        .then(function (html) { busy(false); open(html); })
        .catch(function () { busy(false); wrong(); });
    });
  }

  if (eye && input) {
    eye.addEventListener("click", function () {
      var show = input.type === "password";
      input.type = show ? "text" : "password";
      eye.setAttribute("aria-pressed", show ? "true" : "false");
      input.focus();
    });
  }

  function wire() {
    /* floating hearts */
    var hearts = document.getElementById("hearts");
    if (hearts && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      for (var i = 0; i < 14; i++) {
        var h = document.createElement("i");
        h.textContent = "\u2665";
        h.style.left = Math.random() * 100 + "%";
        h.style.fontSize = 10 + Math.random() * 18 + "px";
        h.style.animationDuration = 9 + Math.random() * 9 + "s";
        h.style.animationDelay = -Math.random() * 14 + "s";
        hearts.appendChild(h);
      }
    }

    /* reveal on scroll */
    var observer = null;
    var items = document.querySelectorAll(".chapter, .words li, .card, .art, .sec-lede");
    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            observer.unobserve(entry.target);
          }
        });
      }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
      Array.prototype.forEach.call(items, function (el, idx) {
        el.classList.add("reveal");
        el.style.transitionDelay = Math.min(idx % 4, 3) * 60 + "ms";
        observer.observe(el);
      });
    }

    /* nav highlight */
    var navLinks = Array.prototype.slice.call(document.querySelectorAll(".nav a"));
    function syncNav() {
      if (!navLinks.length) return;
      var pos = window.scrollY + 120;
      var current = navLinks[0];
      navLinks.forEach(function (link) {
        var id = link.getAttribute("href").slice(1);
        var sec = document.getElementById(id);
        if (sec && sec.offsetTop <= pos) current = link;
      });
      navLinks.forEach(function (link) {
        var on = link === current;
        link.style.background = on ? "rgba(255,107,139,.16)" : "";
        link.style.color = on ? "#fff" : "";
      });
    }
    window.addEventListener("scroll", syncNav, { passive: true });
    syncNav();

    /* player */
    var song = document.getElementById("song-audio");
    var songBtn = document.getElementById("song-btn");
    var songBar = document.getElementById("song-bar");
    var songFill = document.getElementById("song-fill");
    var songCur = document.getElementById("song-cur");
    var songDur = document.getElementById("song-dur");
    var player = songBtn ? songBtn.closest(".player") : null;

    function fmtTime(sec) {
      if (!isFinite(sec) || sec < 0) sec = 0;
      var m = Math.floor(sec / 60);
      var r = Math.floor(sec % 60);
      return m + ":" + (r < 10 ? "0" : "") + r;
    }

    function paintSong() {
      if (!song) return;
      var d = song.duration;
      var pct = d ? (song.currentTime / d) * 100 : 0;
      if (songFill) songFill.style.width = pct + "%";
      if (songCur) songCur.textContent = fmtTime(song.currentTime);
      if (songDur && d) songDur.textContent = fmtTime(d);
      if (songBar) songBar.setAttribute("aria-valuenow", String(Math.round(pct)));
    }

    if (song && songBtn) {
      var lp = songBtn.getAttribute("data-label-play");
      var lpause = songBtn.getAttribute("data-label-pause");
      songBtn.addEventListener("click", function () {
        if (song.paused) {
          var p = song.play();
          if (p && p.catch) p.catch(function () {});
        } else {
          song.pause();
        }
      });
      song.addEventListener("play", function () {
        if (player) player.classList.add("is-playing");
        songBtn.setAttribute("aria-pressed", "true");
        if (lpause) songBtn.setAttribute("aria-label", lpause);
      });
      song.addEventListener("pause", function () {
        if (player) player.classList.remove("is-playing");
        songBtn.setAttribute("aria-pressed", "false");
        if (lp) songBtn.setAttribute("aria-label", lp);
      });
      song.addEventListener("timeupdate", paintSong);
      song.addEventListener("loadedmetadata", paintSong);
      song.addEventListener("ended", function () { song.currentTime = 0; paintSong(); });
      if (songBar) {
        songBar.addEventListener("click", function (e) {
          var d = song.duration;
          if (!d) return;
          var box = songBar.getBoundingClientRect();
          var ratio = (box.right - e.clientX) / box.width;
          ratio = Math.min(1, Math.max(0, ratio));
          song.currentTime = ratio * d;
          paintSong();
        });
      }
    }
    /* hearts from the finger, on tap and on scroll */
    function heartsAllowed() {
      return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    }
    var live = 0;
    function spawnHearts(x, y, n) {
      if (!heartsAllowed() || live > 40) return;
      for (var i = 0; i < n; i++) {
        var el = document.createElement("span");
        var startY = Math.max(0, y + (Math.random() - 0.5) * 16);
        el.className = "tap-heart";
        el.textContent = "♥";
        el.style.left = (x + (Math.random() - 0.5) * 26) + "px";
        el.style.top = startY.toFixed(1) + "px";
        el.style.fontSize = (10 + Math.random() * 13).toFixed(1) + "px";
        el.style.setProperty("--dx", ((Math.random() - 0.5) * 80).toFixed(1) + "px");
        el.style.setProperty("--dy", (-startY).toFixed(1) + "px");
        el.style.setProperty("--rot", ((Math.random() - 0.5) * 50).toFixed(1) + "deg");
        el.style.animationDuration = Math.max(0.15, startY / 80).toFixed(2) + "s";
        el.style.animationTimingFunction = "linear";
        el.style.animationDelay = (i * 45) + "ms";
        live++;
        (function (node) {
          node.addEventListener("animationend", function () {
            live--;
            if (node.parentNode) node.parentNode.removeChild(node);
          });
        })(el);
        document.body.appendChild(el);
      }
    }

    document.addEventListener("pointerdown", function (e) {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      spawnHearts(e.clientX, e.clientY, 3);
    }, { passive: true });

    var lastScrollHeart = 0;
    window.addEventListener("scroll", function () {
      var now = Date.now();
      if (now - lastScrollHeart < 260) return;
      lastScrollHeart = now;
      spawnHearts(
        window.innerWidth * (0.15 + Math.random() * 0.7),
        window.innerHeight * (0.72 + Math.random() * 0.2),
        2
      );
    }, { passive: true });

    /* the password click is the gesture, so the song starts on its own */
    if (song) {
      window.setTimeout(function () {
        var p = song.play();
        if (p && p.catch) p.catch(function () {});
      }, 90);
    }
  }

  document.body.style.overflow = "hidden";
  if (input) window.setTimeout(function () { input.focus(); }, 500);
})();
