/* ============================================================
   project.js — تعبئة صفحة تفاصيل المشروع من projects-data.js
   الاستخدام: project.html?id=<slug>
   ============================================================ */
(function () {
  "use strict";
  if (typeof PROJECTS === "undefined") return;

  const params = new URLSearchParams(window.location.search);
  const slug = params.get("id");
  const project = PROJECTS.find(function (p) { return p.slug === slug; }) || PROJECTS[0];
  if (!project) return;

  document.title = project.nameAr + " — سعيد أحمد";
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute("content", project.tagline);

  const set = function (id, text) {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  };
  set("pType", project.type);
  set("pTitle", project.nameAr + " | " + project.name);
  set("pTagline", project.tagline);
  set("pOverview", project.overview);
  set("pChallenge", project.challenge);
  set("pOutcome", project.outcome);

  const meta = document.getElementById("pMeta");
  if (meta) {
    const items = [project.platforms, project.cardYear, project.latest ? "أحدث أعمالي" : ""].filter(Boolean);
    meta.innerHTML = items.map(function (t) { return "<li>" + t + "</li>"; }).join("");
  }

  const visual = document.getElementById("pVisual");
  if (visual) visual.innerHTML = renderProjectVisual(project);

  const role = document.getElementById("pRole");
  if (role) role.innerHTML = project.role.map(function (r) { return "<li>" + r + "</li>"; }).join("");

  const deliv = document.getElementById("pDeliverables");
  if (deliv) deliv.innerHTML = project.deliverables.map(function (d) { return "<li>" + d + "</li>"; }).join("");

  /* ---------- مشاريع أخرى: شريط أفقي بنفس بطاقات التصميم ---------- */
  const strip = document.getElementById("otherStrip");
  if (strip) {
    strip.innerHTML = PROJECTS.filter(function (p) { return p.slug !== project.slug; })
      .map(function (p) {
        const cat = p.cardYear
          ? p.cardCategory + '<span class="sep"></span>' + p.cardYear
          : p.cardCategory;
        return `
          <a class="card" href="${projectUrl(p)}" aria-label="مشروع ${p.nameAr}">
            <div class="card__media">
              ${renderProjectVisual(p)}
              <p class="card__desc">${p.cardDesc}</p>
            </div>
            <div class="card__meta">
              <h3 class="card__title">${p.nameAr}</h3>
              <span class="card__cat">${cat}</span>
            </div>
          </a>`;
      }).join("");
  }
})();
