/** Parcerias BR — efeitos visuais leves (prévia local) */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  var isMobile = function () { return window.innerWidth < 800; };

  /* ---- Typewriter no título existente ---- */
  function typeTitle() {
    var target = document.querySelector(".type-target");
    var caret = document.querySelector(".type-caret");
    if (!target) return;
    var full = target.textContent;
    if (!full) return;
    if (reduceMotion) {
      if (caret) caret.classList.add("is-done");
      return;
    }
    target.textContent = "";
    var i = 0;
    var tick = function () {
      i += 1;
      target.textContent = full.slice(0, i);
      if (i < full.length) {
        var ch = full.charAt(i - 1);
        var wait = ch === "?" || ch === "." ? 180 : ch === " " ? 40 : 28;
        setTimeout(tick, wait);
      } else if (caret) {
        caret.classList.add("is-done");
      }
    };
    setTimeout(tick, 280);
  }

  /* ---- Contadores: só números já publicados no site ---- */
  function formatBR(n) {
    return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  }

  function animateCount(el, to, opts) {
    opts = opts || {};
    var start = performance.now();
    var dur = opts.duration || 1100;
    var from = 0;
    function frame(now) {
      var t = Math.min(1, (now - start) / dur);
      var eased = 1 - Math.pow(1 - t, 3);
      var val = from + (to - from) * eased;
      var text = opts.format === "br" ? formatBR(val) : String(Math.round(val));
      if (opts.suffix) text += opts.suffix;
      el.textContent = text;
      if (t < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  function initCounters() {
    var nodes = document.querySelectorAll("[data-count]");
    if (!nodes.length) return;
    var play = function (el) {
      if (el.getAttribute("data-done") === "1") return;
      el.setAttribute("data-done", "1");
      var to = parseFloat(el.getAttribute("data-count"));
      if (isNaN(to)) return;
      if (reduceMotion) {
        var final = el.getAttribute("data-format") === "br" ? formatBR(to) : String(Math.round(to));
        if (el.getAttribute("data-suffix")) final += el.getAttribute("data-suffix");
        el.textContent = final;
        return;
      }
      animateCount(el, to, {
        format: el.getAttribute("data-format") || "",
        suffix: el.getAttribute("data-suffix") || "",
        duration: 1200
      });
    };
    if (!("IntersectionObserver" in window)) {
      nodes.forEach(play);
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) play(entry.target);
      });
    }, { threshold: 0.4 });
    nodes.forEach(function (el) { io.observe(el); });
  }

  /* ---- Cursor glow (desktop only) ---- */
  function initCursorGlow() {
    var glow = document.querySelector(".cursor-glow");
    if (!glow || reduceMotion || !finePointer || isMobile()) {
      if (glow) glow.style.display = "none";
      return;
    }
    var x = window.innerWidth / 2;
    var y = window.innerHeight / 2;
    var tx = x;
    var ty = y;
    var ticking = false;
    window.addEventListener("pointermove", function (e) {
      tx = e.clientX;
      ty = e.clientY;
      glow.classList.add("is-on");
    }, { passive: true });
    function loop() {
      x += (tx - x) * 0.16;
      y += (ty - y) * 0.16;
      glow.style.left = x + "px";
      glow.style.top = y + "px";
      ticking = true;
      requestAnimationFrame(loop);
    }
    loop();
  }

  /* ---- Particle network (desktop). Mobile: CSS grid only. ---- */
  function initNetwork() {
    var canvas = document.getElementById("fx-net");
    if (!canvas || reduceMotion || isMobile()) {
      if (canvas && (reduceMotion || isMobile())) canvas.style.display = "none";
      return;
    }
    var ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;
    var parent = canvas.parentElement;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var points = [];
    var mouse = { x: -9999, y: -9999 };
    var running = true;
    var last = 0;

    function resize() {
      var w = parent.clientWidth;
      var h = parent.clientHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = w + "px";
      canvas.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var count = Math.round(Math.min(70, Math.max(36, (w * h) / 18000)));
      points = [];
      for (var i = 0; i < count; i++) {
        points.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.28,
          vy: (Math.random() - 0.5) * 0.28
        });
      }
    }

    parent.addEventListener("pointermove", function (e) {
      var r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    }, { passive: true });
    parent.addEventListener("pointerleave", function () {
      mouse.x = -9999;
      mouse.y = -9999;
    }, { passive: true });

    document.addEventListener("visibilitychange", function () {
      running = !document.hidden;
      if (running) requestAnimationFrame(draw);
    });

    window.addEventListener("resize", function () {
      if (!isMobile()) resize();
    }, { passive: true });

    function draw(ts) {
      if (!running) return;
      if (ts - last < 28) {
        requestAnimationFrame(draw);
        return;
      }
      last = ts;
      var w = parent.clientWidth;
      var h = parent.clientHeight;
      ctx.clearRect(0, 0, w, h);
      var i, j, p, q, dx, dy, dist, max = 130;
      for (i = 0; i < points.length; i++) {
        p = points[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        dx = mouse.x - p.x;
        dy = mouse.y - p.y;
        dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120 && dist > 0.1) {
          p.vx += dx * 0.00008;
          p.vy += dy * 0.00008;
        }
      }
      ctx.lineWidth = 1;
      for (i = 0; i < points.length; i++) {
        p = points[i];
        for (j = i + 1; j < points.length; j++) {
          q = points[j];
          dx = p.x - q.x;
          dy = p.y - q.y;
          dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < max) {
            ctx.strokeStyle = "rgba(62, 224, 197," + ((1 - dist / max) * 0.22) + ")";
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }
        dx = mouse.x - p.x;
        dy = mouse.y - p.y;
        dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 160) {
          ctx.strokeStyle = "rgba(123, 140, 255," + ((1 - dist / 160) * 0.28) + ")";
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }
      }
      for (i = 0; i < points.length; i++) {
        p = points[i];
        ctx.fillStyle = "rgba(62, 224, 197, 0.55)";
        ctx.beginPath();
        ctx.arc(p.x, p.y, 1.3, 0, Math.PI * 2);
        ctx.fill();
      }
      requestAnimationFrame(draw);
    }

    resize();
    requestAnimationFrame(draw);
  }

  /* ---- Card 3D tilt (desktop) ---- */
  function initTilt() {
    if (reduceMotion || !finePointer || isMobile()) return;
    var cards = document.querySelectorAll(".tilt-card");
    cards.forEach(function (card) {
      card.addEventListener("pointermove", function (e) {
        var r = card.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width - 0.5;
        var py = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform =
          "perspective(800px) rotateY(" + (px * 8) + "deg) rotateX(" + (-py * 7) + "deg) translateY(-3px)";
      });
      card.addEventListener("pointerleave", function () {
        card.style.transform = "";
      });
    });
  }

  typeTitle();
  initCounters();
  initCursorGlow();
  initNetwork();
  initTilt();
})();
