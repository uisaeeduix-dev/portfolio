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
              if (win.slot.off === 0) { animating = false; pump(); }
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

    /* تحجيم المسرح ليناسب عرض الشاشة دون كسر التناسق */
    function fit() {
      const w = viewport.clientWidth;
      const sc = Math.min(1, Math.max(w / 1440, 0.3));
      stage.style.transform = "scale(" + sc + ")";
      viewport.style.height = 483 * sc + "px";
    }
    window.addEventListener("resize", fit);
    fit();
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

  /* ---------- الظهور عند التمرير (GSAP) ---------- */
  if (hasGsap && !prefersReduced && typeof ScrollTrigger !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
    gsap.utils.toArray(".reveal").forEach(function (el) {
      gsap.fromTo(el,
        { y: 36, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%" } });
    });
  } else {
    document.querySelectorAll(".reveal").forEach(function (el) { el.style.opacity = "1"; });
  }
})();
