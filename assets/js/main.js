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
    /* 7 نوافذ و6 مشاريع: Nebras يظهر في نافذتين متقابلتين بالقوس */
    const order = orderedProjects(CAROUSEL_ORDER.concat("nebras"));
    const N = order.length;
    let focusIdx = 0;
    let paused = false;

    const windows = SLOTS.map(function (slot) {
      const el = document.createElement("div");
      el.className = "car-card";
      el.dataset.offset = slot.off;
      el.style.width = slot.w + "px";
      el.style.height = slot.w + "px";
      el.style.left = 1032 + slot.dx - slot.w / 2 + "px";
      el.style.top = slot.top + "px";
      el.style.zIndex = slot.z;
      el.style.transform = "rotate(" + slot.rot + "deg)";
      el.innerHTML = '<div class="car-card__media"></div>';
      el.setAttribute("role", "button");
      el.addEventListener("click", function () {
        const off = parseInt(el.dataset.offset, 10);
        const project = order[(focusIdx + off + N) % N];
        if (off === 0) {
          window.location.href = projectUrl(project);
        } else {
          goTo((focusIdx + off + N) % N);
        }
      });
      if (slot.off === 0) {
        el.addEventListener("mouseenter", function () { paused = true; });
        el.addEventListener("mouseleave", function () { paused = false; });
      }
      stage.appendChild(el);
      return el;
    });

    function render(animate) {
      windows.forEach(function (el) {
        const off = parseInt(el.dataset.offset, 10);
        const project = order[(focusIdx + off + N) % N];
        const media = el.firstElementChild;
        media.innerHTML = renderProjectVisual(project);
        el.setAttribute("aria-label", "مشروع " + project.nameAr + (off === 0 ? " — افتح التفاصيل" : " — انتقل إليه"));
        if (animate && hasGsap && !prefersReduced) {
          gsap.fromTo(media, { opacity: 0.2, scale: 1.07 }, { opacity: 1, scale: 1, duration: 0.72, ease: "power2.out" });
        }
      });
    }

    function goTo(idx) {
      focusIdx = idx;
      render(true);
      restart();
    }

    let timer = null;
    function restart() {
      if (timer) clearInterval(timer);
      if (prefersReduced) return;
      timer = setInterval(function () {
        if (!paused && !document.hidden) {
          focusIdx = (focusIdx + 1) % N;
          render(true);
        }
      }, 3200);
    }

    /* تحجيم المسرح ليناسب عرض الشاشة دون كسر التناسق */
    function fit() {
      const w = viewport.clientWidth;
      const s = Math.min(1, Math.max(w / 1440, 0.3));
      stage.style.transform = "scale(" + s + ")";
      viewport.style.height = 483 * s + "px";
    }
    window.addEventListener("resize", fit);
    fit();
    render(false);
    restart();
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
