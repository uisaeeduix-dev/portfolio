# بورتفوليو سعيد أحمد — Saeed Ahmed Portfolio

موقع بورتفوليو شخصي عربي (RTL) لمصمم واجهات وتجارب المستخدم **سعيد أحمد**، مبني من تصميم Figma «Home-123».
موقع ثابت بالكامل (HTML/CSS/JS) من غير أي خطوة بناء (Build) — بيشتغل زي ما هو على أي استضافة ثابتة.

## بنية المشروع

```
site/                       ← جذر المشروع (هو نفسه جذر الريبو والاستضافة)
├── index.html              ← الصفحة الرئيسية
├── project.html            ← صفحة تفاصيل المشروع (تُملأ من ?id=slug)
├── README.md
├── vercel.json             ← إعدادات Vercel
└── assets/
    ├── css/
    │   └── style.css       ← ستايل الموقع كله
    ├── js/
    │   ├── projects-data.js ← بيانات المشاريع الستة + رسم الموك أب
    │   ├── main.js          ← التنقل، المظهر، الكاروسيل، شبكة المشاريع، نموذج التواصل
    │   └── project.js       ← تعبئة صفحة تفاصيل المشروع
    ├── fonts/               ← خط Thmanyah Sans (WOFF2: Regular/Medium/Bold/Black)
    ├── images/              ← صور المشاريع الحقيقية (تُضاف لاحقًا بدل موك أب CSS)
    └── cv.pdf               ← السيرة الذاتية
```

## المشاريع الستة

Nebras (نبراس) · خذها · بناءات · اطلبني · مقاني · فارما كي
لكل مشروع صفحة تفاصيل: `project.html?id=nebras` (والسلاجز: `khudha`, `binaat`, `otlobny`, `maqani`, `pharmakey`).

## التشغيل محليًا

```bash
cd site
python3 -m http.server 8000
# افتح http://localhost:8000
```

## النشر

- **GitHub Pages:** من إعدادات الريبو اختر الفرع الرئيسي والمجلد الجذر `/ (root)` — الموقع ثابت ولا يحتاج Build.
- **Vercel:** اربط الريبو وسيقرأ `vercel.json` تلقائيًا (Framework: Other، من غير Build Command).

## ملاحظات

- صور المشاريع الحالية موك أب مرسوم بـ CSS داخل `projects-data.js` (دالة `renderMockup`) — هتستبدل بصور حقيقية من Figma لاحقًا.
- نموذج التواصل بيبعت الرسالة عبر واتساب (بيفتح `wa.me` بالرسالة جاهزة).
- الأنيميشن بـ GSAP + ScrollTrigger من CDN، وبيحترم `prefers-reduced-motion`.
