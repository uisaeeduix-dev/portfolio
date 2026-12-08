/* ============================================================
   main.js — منطق مشترك + الصفحة الرئيسية
   الكاروسيل مطابق لمواصفات مكوّن Mirelle في Figma:
   تقدّم تلقائي كل 3.2 ثانية، انتقال 720ms، إيقاف عند تمرير المؤشر
   فوق البطاقة الكبيرة، والضغط على بطاقة جانبية يقدّم إليها.
   ============================================================ */
(function () {
  "use strict";
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasGsap = typeof window.gsap !== "undefined";
  if (!hasGsap) document.body.classList.add("no-gsap");
  if (!hasGsap || prefersReduced) document.documentElement.classList.remove("anim");
  /* شبكة أمان: لو تعطّل إعداد الظهور لأي سبب، اكشف كل المحتوى بدل ما يفضل مختفي */
  const revealWatchdog = setTimeout(function () {
    if (!window.__saeedRevealsReady) {
      document.documentElement.classList.remove("anim");
      document.querySelectorAll(".reveal").forEach(function (el) { el.style.opacity = "1"; });
    }
  }, 3500);

  /* ---------- المظهر (فاتح/داكن) ---------- */
  const root = document.documentElement;
  try {
    const saved = localStorage.getItem("saeed-theme");
    if (saved) root.setAttribute("data-theme", saved);
  } catch (e) {}
  const themeBtn = document.getElementById("themeToggle");
  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("saeed-theme", next); } catch (e) {}
    });
  }

  let heroCards = []; /* نوافذ الكاروسيل — تُملأ عند بنائه لاستخدامها في تايملاين دخول الهيرو */

  /* ---------- بطاقة مشروع بمقاس تصميم Figma ---------- */
  function buildCard(project) {
    const cat = project.cardYear
      ? `${project.cardCategory}<span class="sep"></span>${project.cardYear}`
      : project.cardCategory;
    return `
      <a class="card" href="${projectUrl(project)}" aria-label="مشروع ${project.nameAr}">
        <div class="card__media">
          ${renderProjectVisual(project)}
          <p class="card__desc">${project.cardDesc}</p>
        </div>
        <div class="card__meta">
          <h3 class="card__title">${project.nameAr}</h3>
          <span class="card__cat">${cat}</span>
        </div>
      </a>`;
  }

  /* ---------- شبكة المشاريع ---------- */
  const grid = document.getElementById("projectsGrid");
  if (grid && typeof PROJECTS !== "undefined") {
    grid.innerHTML = orderedProjects(GRID_ORDER).map(buildCard).join("");
  }

  /* ============================================================
     كاروسيل Mirelle — قوس نوافذ حول نافذة مركزية 380×380
     إحداثيات المسرح 2064×483 من التصميم، وتُصغّر بالتحجيم عند الحاجة
     ============================================================ */
  const stage = document.getElementById("carouselStage");
  const viewport = stage ? stage.parentElement : null;

  if (stage && typeof PROJECTS !== "undefined") {
    /* خانات القوس: إزاحة أفقية عن المركز، العرض، الارتفاع العلوي، الميل، الترتيب */
    const SLOTS = [
      { off: -3, dx: -970, w: 200, top: 272, rot: -16, z: 1 },
      { off: -2, dx: -695, w: 200, top: 216, rot: -12, z: 2 },
      { off: -1, dx: -385, w: 260, top: 116, rot: -6,  z: 4 },
      { off:  0, dx: 0,    w: 380, top: 0,   rot: 0,   z: 7 },
      { off:  1, dx: 385,  w: 260, top: 116, rot: 6,   z: 4 },
      { off:  2, dx: 695,  w: 200, top: 216, rot: 12,  z: 2 },
      { off:  3, dx: 970,  w: 200, top: 272, rot: 16,  z: 1 }
    ];
    const DUR = 0.72; /* مدة الانتقال بمواصفات Figma */
    const order = orderedProjects(CAROUSEL_ORDER);
    const N = order.length;
    let focusIdx = 0;
    let paused = false;
    let animating = false;
    let queuedSteps = 0;

    function slotGeom(slot) {
      return {
        left: 1032 + slot.dx - slot.w / 2,
        top: slot.top,
        width: slot.w,
        height: slot.w,
        rotation: slot.rot,
        zIndex: slot.z
      };
    }
    function paint(win) {
      const project = order[((win.proj % N) + N) % N];
      if (win.painted !== project.slug) {
        win.painted = project.slug;
        win.media.innerHTML = renderProjectVisual(project);
      }
      win.el.setAttribute("aria-label", "مشروع " + project.nameAr +
        (win.slot.off === 0 ? " — افتح التفاصيل" : " — انتقل إليه"));
    }

    /* كل نافذة تحتفظ بمشروعها وتنزلق فعليًا على القوس لخانة جارتها */
    const wins = SLOTS.map(function (slot, i) {
      const el = document.createElement("div");
      el.className = "car-card";
      el.setAttribute("role", "button");
      el.innerHTML = '<div class="car-card__media"></div>';
      const win = { el: el, media: el.firstElementChild, slot: slot, proj: i - 3 };
      const g = slotGeom(slot);
      el.style.left = g.left + "px";
      el.style.top = g.top + "px";
      el.style.width = g.width + "px";
      el.style.height = g.height + "px";
      el.style.zIndex = g.zIndex;
      el.style.transform = "rotate(" + g.rotation + "deg)";
      el.addEventListener("click", function () {
        const off = win.slot.off;
        if (off === 0) {
          const project = order[((win.proj % N) + N) % N];
          window.location.href = projectUrl(project);
        } else {
          queuedSteps += off;
          pump();
        }
      });
      el.addEventListener("mouseenter", function () { if (win.slot.off === 0) paused = true; });
      el.addEventListener("mouseleave", function () { if (win.slot.off === 0) paused = false; });
      stage.appendChild(el);
      paint(win);
      return win;
    });
    heroCards = wins.map(function (w) { return w.el; });
    if (hasGsap && !prefersReduced) gsap.set(heroCards, { y: 60, opacity: 0 });

    function step(dir) {
      animating = true;
      focusIdx = (((focusIdx + dir) % N) + N) % N;
      wins.forEach(function (win) {
        const idx = SLOTS.indexOf(win.slot);
        let nIdx = idx - dir;
        if (nIdx < 0 || nIdx >= SLOTS.length) {
          /* النافذة الطرفية تلف للطرف التاني: تختفي، تتبدل، وتظهر هناك */
          nIdx = dir > 0 ? SLOTS.length - 1 : 0;
          win.slot = SLOTS[nIdx];
          win.proj += dir * SLOTS.length;
          const g = slotGeom(win.slot);
          if (hasGsap && !prefersReduced) {
            gsap.timeline({ onComplete: function () { paint(win); } })
              .to(win.el, { opacity: 0, duration: 0.18, ease: "power1.out" })
              .set(win.el, { left: g.left, top: g.top, width: g.width, height: g.height,
                             rotation: g.rotation, zIndex: g.zIndex })
              .to(win.el, { opacity: 1, duration: 0.3, ease: "power1.in", delay: 0.1 });
          } else {
            win.el.style.left = g.left + "px";
            win.el.style.top = g.top + "px";
            win.el.style.width = g.width + "px";
            win.el.style.height = g.height + "px";
            win.el.style.zIndex = g.zIndex;
            win.el.style.transform = "rotate(" + g.rotation + "deg)";
            paint(win);
          }
          return;
        }
        win.slot = SLOTS[nIdx];
        const g = slotGeom(win.slot);
        if (hasGsap && !prefersReduced) {
          gsap.to(win.el, { left: g.left, top: g.top, width: g.width, height: g.height,
            rotation: g.rotation, duration: DUR, ease: "power3.inOut",
            onStart: function () { win.el.style.zIndex = g.zIndex; },
            onComplete: function () {
              paint(win);
              if (win.slot.off === 0) {
                /* استقرار خفيف لبطاقة المركز بعد وصولها */
                gsap.timeline()
                  .to(win.media, { scale: 1.015, duration: 0.18, ease: "power2.out" })
                  .to(win.media, { scale: 1, duration: 0.32, ease: "power2.inOut" });
                animating = false; pump();
              }
            } });
        } else {
          win.el.style.left = g.left + "px";
          win.el.style.top = g.top + "px";
          win.el.style.width = g.width + "px";
          win.el.style.height = g.height + "px";
          win.el.style.zIndex = g.zIndex;
          win.el.style.transform = "rotate(" + g.rotation + "deg)";
          paint(win);
        }
      });
      if (!hasGsap || prefersReduced) { animating = false; pump(); }
    }

    function pump() {
      if (animating || queuedSteps === 0) return;
      const dir = queuedSteps > 0 ? 1 : -1;
      queuedSteps -= dir;
      step(dir);
    }

    /* تقدّم تلقائي كل 3.2 ثانية بمواصفات Figma */
    if (!prefersReduced) {
      setInterval(function () {
        if (!paused && !document.hidden && !animating && queuedSteps === 0) step(1);
      }, 3200);
    }

    /* تحجيم المسرح: على الشاشات الصغيرة تُقصّ النوافذ الجانبية خارج الشاشة
       وتبقى بطاقة المركز (380) بحجم مقروء دائمًا */
    function fit() {
      const w = window.innerWidth;
      const sc = w >= 1024 ? Math.min(1, w / 2064) : w >= 768 ? w / 1400 : w / 900;
      stage.style.transform = "translateX(-50%) scale(" + sc + ")";
      viewport.style.height = 483 * sc + "px";
    }
    window.addEventListener("resize", fit);
    fit();
  }

  /* ---------- كروت «إزاي بشتغل»: تفعيل الكارت اللي في منتصف الشاشة ---------- */
  const stepCards = document.querySelectorAll(".step-card");
  const howCards = document.querySelector(".how__cards");
  if (stepCards.length && howCards) {
    /* خط التقدّم: يتملي بالأسود مع السكرول، ونقط كل كارت تسوّد لما تعدّيها */
    let ticking = false;
    function updateProgress() {
      ticking = false;
      const r = howCards.getBoundingClientRect();
      const line = window.innerHeight * 0.55;
      const total = Math.max(1, r.height - 16);
      const p = Math.min(1, Math.max(0, (line - (r.top + 8)) / total));
      howCards.style.setProperty("--howp", p.toFixed(4));
      stepCards.forEach(function (c) {
        const cr = c.getBoundingClientRect();
        c.classList.toggle("is-done", cr.top + 36 <= line);
        c.classList.toggle("is-active", cr.top <= line && cr.bottom >= line);
      });
    }
    window.addEventListener("scroll", function () {
      if (!ticking) { ticking = true; requestAnimationFrame(updateProgress); }
    }, { passive: true });
    window.addEventListener("resize", updateProgress);
    updateProgress();
  }

  /* ---------- نموذج التواصل -> واتساب ---------- */
  const form = document.getElementById("contactForm");
  if (form) {
    const error = document.getElementById("formError");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      const name = document.getElementById("fName").value.trim();
      const email = document.getElementById("fEmail").value.trim();
      const company = document.getElementById("fCompany").value.trim();
      const brief = document.getElementById("fBrief").value.trim();
      if (!name || !email || !brief) {
        if (error) error.hidden = false;
        return;
      }
      if (error) error.hidden = true;
      const lines = [
        "مرحبًا سعيد، أنا " + name + ".",
        "",
        "نبذة عن المشروع:",
        brief,
        "",
        "الإيميل: " + email
      ];
      if (company) lines.push("الشركة/الموقع: " + company);
      const url = "https://wa.me/201556336376?text=" + encodeURIComponent(lines.join("\n"));
      window.open(url, "_blank", "noopener");
    });
  }

  /* ---------- دخول الهيرو (GSAP تايملاين) ---------- */
  const heroAnimEls = document.querySelectorAll(".hero-anim");
  if (hasGsap && !prefersReduced && document.querySelector(".hero")) {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    tl.fromTo(".nav__row > *",
        { y: -16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, stagger: 0.08 })
      .fromTo(".badge",
        { scale: 0.9, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.6 }, "-=0.35")
      .fromTo(".hero__title",
        { opacity: 0 },
        { opacity: 1, duration: 0.3 }, "-=0.35")
      .fromTo(".hero__title .h-line",
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, stagger: 0.12 }, "-=0.3")
      .fromTo(".hero__sub",
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8 }, "-=0.6");
    if (heroCards.length) {
      tl.fromTo(heroCards,
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, stagger: 0.06 }, "-=0.5");
    }
  }

  /* ---------- الظهور عند التمرير (GSAP) ---------- */
  const canScroll = hasGsap && !prefersReduced && typeof ScrollTrigger !== "undefined";
  if (canScroll) {
    gsap.registerPlugin(ScrollTrigger);
    gsap.utils.toArray(".reveal:not(.hero-anim)").forEach(function (el) {
      gsap.fromTo(el,
        { y: 28, opacity: 0, scale: 0.985 },
        { y: 0, opacity: 1, scale: 1, duration: 1, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%" } });
    });
    /* تتابع ناعم لكروت شبكة المشاريع وكروت خطوات العمل */
    [".grid .card", ".step-card"].forEach(function (sel) {
      const items = gsap.utils.toArray(sel);
      if (!items.length) return;
      gsap.set(items, { opacity: 0 });
      ScrollTrigger.batch(items, {
        start: "top 90%",
        onEnter: function (els) {
          gsap.fromTo(els,
            { y: 28, opacity: 0, scale: 0.985 },
            { y: 0, opacity: 1, scale: 1, duration: 1, ease: "power3.out", stagger: 0.09, overwrite: true });
        }
      });
    });
  } else {
    /* بدون ScrollTrigger: أظهر عناصر الظهور العادية فورًا */
    document.querySelectorAll(".reveal:not(.hero-anim)").forEach(function (el) { el.style.opacity = "1"; });
    /* عناصر الهيرو يتولاها التايملاين — لو مش هيشتغل (مفيش GSAP أو حركة مخفضة) أظهرها */
    if (!hasGsap || prefersReduced) {
      heroAnimEls.forEach(function (el) { el.style.opacity = "1"; });
    }
  }

  /* نافبار ثابت: حالة مضغوطة بظل خفيف بعد أول سكرول */
  var navEl = document.querySelector(".nav");
  if (navEl) {
    var navTicking = false;
    var onNavScroll = function () {
      navEl.classList.toggle("is-scrolled", window.scrollY > 24);
      navTicking = false;
    };
    window.addEventListener("scroll", function () {
      if (!navTicking) { navTicking = true; window.requestAnimationFrame(onNavScroll); }
    }, { passive: true });
    onNavScroll();
  }

  /* وصلنا لآخر السكربت من غير أخطاء: نظام الظهور جاهز */
  window.__saeedRevealsReady = true;
  clearTimeout(revealWatchdog);
})();
