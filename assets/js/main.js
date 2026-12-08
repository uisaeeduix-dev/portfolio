/* ============================================================
   main.js — منطق مشترك للموقع كله + منطق الصفحة الرئيسية
   ============================================================ */
(function () {
  "use strict";
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasGsap = typeof window.gsap !== "undefined";

  /* ---------- المظهر (فاتح/داكن) ---------- */
  const root = document.documentElement;
  try {
    const saved = localStorage.getItem("saeed-theme");
    if (saved) root.setAttribute("data-theme", saved);
  } catch (e) {}
  const themeBtn = document.getElementById("themeToggle");
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("saeed-theme", next); } catch (e) {}
    });
  }

  /* ---------- قائمة الموبايل ---------- */
  const burger = document.getElementById("navBurger");
  const navLinks = document.getElementById("navLinks");
  if (burger && navLinks) {
    burger.addEventListener("click", () => {
      const open = navLinks.classList.toggle("open");
      burger.setAttribute("aria-expanded", open ? "true" : "false");
    });
    navLinks.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => navLinks.classList.remove("open"))
    );
  }

  /* ---------- سنة الفوتر ---------- */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- الظهور عند التمرير (GSAP) ---------- */
  if (hasGsap && !prefersReduced && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
    gsap.utils.toArray(".reveal").forEach((el) => {
      gsap.fromTo(
        el,
        { y: 36, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.9, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%" },
        }
      );
    });
  }

  /* ==========================================================
     الصفحة الرئيسية فقط
     ========================================================== */

  /* ---------- شبكة المشاريع ---------- */
  const grid = document.getElementById("projectsGrid");
  if (grid && typeof PROJECTS !== "undefined") {
    grid.innerHTML = PROJECTS.map(
      (p) => `
      <a class="card reveal" href="${projectUrl(p)}">
        <span class="card__visual">${renderMockup(p)}</span>
        <span class="card__info">
          <span class="card__top">
            <b>${p.nameAr}</b>
            <em>${p.name}</em>
          </span>
          <span class="card__tag">${p.tagline}</span>
          <span class="card__meta">${p.type} · ${p.platforms}</span>
        </span>
      </a>`
    ).join("");

    // إعادة ربط الظهور عند التمرير للكروت المولّدة
    if (hasGsap && !prefersReduced && window.ScrollTrigger) {
      gsap.utils.toArray("#projectsGrid .reveal").forEach((el, i) => {
        gsap.fromTo(
          el,
          { y: 40, opacity: 0 },
          {
            y: 0, opacity: 1, duration: 0.85, delay: (i % 2) * 0.12, ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 90%" },
          }
        );
      });
    }
  }

  /* ---------- كاروسيل الهيرو ---------- */
  const stage = document.getElementById("carouselStage");
  if (stage && typeof PROJECTS !== "undefined") {
    const dotsWrap = document.getElementById("carouselDots");
    const caption = document.getElementById("carouselCaption");
    const N = PROJECTS.length;
    let current = 4; // يبدأ بـ «مقاني» — آخر الأعمال
    let timer = null;

    stage.innerHTML = PROJECTS.map(
      (p, i) => `
      <article class="car-card" data-index="${i}" role="button" tabindex="0"
               aria-label="مشروع ${p.nameAr}">
        ${renderMockup(p)}
        <span class="car-card__label"><b>${p.nameAr}</b><em>${p.type}</em></span>
      </article>`
    ).join("");

    dotsWrap.innerHTML = PROJECTS.map(
      (p, i) => `<button type="button" class="dot" data-index="${i}" aria-label="الذهاب لمشروع ${p.nameAr}"></button>`
    ).join("");

    const cards = Array.from(stage.querySelectorAll(".car-card"));
    const dots = Array.from(dotsWrap.querySelectorAll(".dot"));

    function offsetOf(i) {
      let d = i - current;
      if (d > N / 2) d -= N;
      if (d < -N / 2) d += N;
      return d;
    }

    function layout(animate) {
      cards.forEach((card, i) => {
        const d = offsetOf(i);
        const ad = Math.abs(d);
        const props = {
          xPercent: -50,
          yPercent: -50,
          x: d * 240,
          y: ad * 30,
          scale: Math.max(0.55, 1 - ad * 0.18),
          opacity: ad > 2 ? 0 : 1 - ad * 0.25,
          zIndex: 10 - ad,
          rotate: d * 3,
        };
        card.classList.toggle("is-center", d === 0);
        card.style.pointerEvents = ad > 2 ? "none" : "auto";
        if (hasGsap && animate && !prefersReduced) {
          gsap.to(card, { ...props, duration: 0.72, ease: "power3.inOut" });
        } else if (hasGsap) {
          gsap.set(card, props);
        } else {
          card.style.transform = `translate(-50%,-50%) translate(${props.x}px,${props.y}px) scale(${props.scale}) rotate(${props.rotate}deg)`;
          card.style.opacity = props.opacity;
          card.style.zIndex = props.zIndex;
        }
      });
      dots.forEach((dot, i) => dot.classList.toggle("active", i === current));
      const p = PROJECTS[current];
      caption.innerHTML = `<b>${p.nameAr}</b> — ${p.tagline} · <a href="${projectUrl(p)}">شوف دراسة الحالة</a>`;
    }

    function go(next) {
      current = ((next % N) + N) % N;
      layout(true);
    }
    function startAuto() {
      stopAuto();
      if (prefersReduced) return;
      timer = setInterval(() => go(current + 1), 3200);
    }
    function stopAuto() {
      if (timer) clearInterval(timer);
      timer = null;
    }

    cards.forEach((card, i) => {
      const activate = () => {
        if (offsetOf(i) === 0) window.location.href = projectUrl(PROJECTS[i]);
        else { go(i); startAuto(); }
      };
      card.addEventListener("click", activate);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); activate(); }
      });
    });
    dots.forEach((dot, i) => dot.addEventListener("click", () => { go(i); startAuto(); }));
    document.getElementById("carNext").addEventListener("click", () => { go(current + 1); startAuto(); });
    document.getElementById("carPrev").addEventListener("click", () => { go(current - 1); startAuto(); });

    // إيقاف مؤقت عند المرور على الكاروسيل + عند إخفاء التبويب
    const carousel = document.getElementById("carousel");
    carousel.addEventListener("mouseenter", stopAuto);
    carousel.addEventListener("mouseleave", startAuto);
    carousel.addEventListener("touchstart", stopAuto, { passive: true });
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) stopAuto(); else startAuto();
    });

    layout(false);
    startAuto();
  }

  /* ---------- نموذج التواصل -> واتساب ---------- */
  const form = document.getElementById("contactForm");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const data = new FormData(form);
      const name = (data.get("name") || "").toString().trim();
      const email = (data.get("email") || "").toString().trim();
      const company = (data.get("company") || "").toString().trim();
      const brief = (data.get("brief") || "").toString().trim();
      const error = document.getElementById("formError");
      if (!name || !email || !brief) {
        if (error) error.hidden = false;
        return;
      }
      if (error) error.hidden = true;
      const lines = [
        "مرحبًا سعيد، أنا " + name,
        company ? "الشركة/الموقع: " + company : null,
        "الإيميل: " + email,
        "",
        "نبذة المشروع:",
        brief,
      ].filter((l) => l !== null);
      const url = "https://wa.me/201556336376?text=" + encodeURIComponent(lines.join("\n"));
      window.open(url, "_blank", "noopener");
    });
  }
})();
