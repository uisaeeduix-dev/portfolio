/* ============================================================
   project.js — تعبئة صفحة تفاصيل المشروع من projects-data.js
   الاستخدام: project.html?id=<slug>
   ============================================================ */
(function () {
  "use strict";
  if (typeof PROJECTS === "undefined") return;

  const params = new URLSearchParams(window.location.search);
  const slug = params.get("id");
  const project = PROJECTS.find((p) => p.slug === slug) || PROJECTS[0];

  document.title = project.nameAr + " — " + project.type + " | سعيد أحمد";

  document.getElementById("pType").textContent = project.type;
  document.getElementById("pTitle").textContent = project.nameAr;
  document.getElementById("pTagline").textContent = project.tagline;
  document.getElementById("pMeta").innerHTML =
    `<li>${project.platforms}</li><li>${project.name}</li>` +
    (project.latest ? "<li>أحدث الأعمال</li>" : "");

  document.getElementById("pVisual").innerHTML = renderMockup(project, "lg");
  document.getElementById("pVisual").style.setProperty("--p-color", project.color);
  document.getElementById("pVisual").style.setProperty("--p-soft", project.colorSoft);

  document.getElementById("pOverview").textContent = project.overview;
  document.getElementById("pChallenge").textContent = project.challenge;
  document.getElementById("pOutcome").textContent = project.outcome;

  document.getElementById("pRole").innerHTML = project.role
    .map((r) => `<li>${r}</li>`)
    .join("");
  document.getElementById("pDeliverables").innerHTML = project.deliverables
    .map((d) => `<li>${d}</li>`)
    .join("");

  /* ---------- مشاريع أخرى: شريط سكرول أفقي ---------- */
  const strip = document.getElementById("otherStrip");
  const others = PROJECTS.filter((p) => p.slug !== project.slug);
  strip.innerHTML = others
    .map(
      (p) => `
      <a class="card card--strip" href="${projectUrl(p)}">
        <span class="card__visual">${renderMockup(p)}</span>
        <span class="card__info">
          <span class="card__top"><b>${p.nameAr}</b><em>${p.name}</em></span>
          <span class="card__tag">${p.tagline}</span>
          <span class="card__meta">${p.type} · ${p.platforms}</span>
        </span>
      </a>`
    )
    .join("");
})();
