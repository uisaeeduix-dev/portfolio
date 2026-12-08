/* ============================================================
   بيانات المشاريع — مصدر واحد لكل المشاريع في الموقع
   تُستخدم في: الكاروسيل، شبكة المشاريع، وصفحة تفاصيل المشروع
   ============================================================ */

const PROJECTS = [
  {
    slug: "binaat",
    image: "assets/images/project-binaat.jpg",
    cardCategory: "تطبيق جوّال",
    cardYear: "",
    cardDesc: "منصة تعليم وتأهيل تدعم الأمهات في تطوير حياتهن الشخصية والمهنية، عبر كورسات متخصصة ومسارات تعلّم مخصّصة لكل مستخدمة.",
    name: "Binnat",
    nameAr: "بناءات",
    tagline: "منصة تدعم الأمهات في تطوير حياتهن الشخصية والمهنية",
    type: "منصة تعليم وتطوير",
    platforms: "تطبيق موبايل",
    device: "phone",
    color: "#DB2777",
    colorSoft: "#FCE7F3",
    latest: false,
    overview:
      "«بناءات» منصة مبتكرة هدفها دعم الأمهات في تطوير حياتهن الشخصية والمهنية، من خلال كورسات متخصصة بيقدمها فريق من المستشارين ذوي الخبرة، ومسارات تعلم لكل منها طابعها ومحتواها الخاص.",
    challenge:
      "المستخدمة هنا وقتها محدود ومسؤولياتها كتير، فأي تعقيد في الوصول للمحتوى معناه إنها هتسيب المنصة. التحدي كان تقديم مسارات تعلم متعددة ومختلفة في تجربة بسيطة وسريعة الوصول، من غير ما تفقد إحساسها بالتخصيص.",
    role: [
      "تصميم تجربة وواجهات المنصة من البداية للنهاية",
      "تنظيم مسارات التعلم المختلفة في بنية واضحة وسهلة التصفح",
      "تصميم تجربة تعلم مخصصة تشجع على الاستمرار والمتابعة",
    ],
    deliverables: ["واجهات التطبيق", "مسارات تعلم", "تجربة تعلم مخصصة"],
    outcome:
      "النتيجة منصة بواجهة سهلة الاستخدام وتنقل سريع بين الموارد، بتخلي رحلة النمو الشخصي والمهني للأمهات تجربة ممتعة وفعّالة.",
  },
  {
    slug: "otlobny",
    image: "assets/images/project-atlobny.png",
    cardCategory: "منظومة طلب وتوصيل",
    cardYear: "",
    cardDesc: "تصميم منظومة للطلب والتوصيل، تشمل تجربة العميل والسائق ولوحة إدارة المتجر، وتوضّح مسار الطلب والمهام الخاصة بكل طرف.",
    name: "Atlobny",
    nameAr: "اطلبني",
    tagline: "منصة توصيل عند الطلب — ثلاثة تطبيقات لثلاثة أدوار",
    type: "منصة توصيل",
    platforms: "تطبيق عميل + تطبيق متجر + تطبيق سائق",
    device: "phone",
    color: "#EA580C",
    colorSoft: "#FFEDD5",
    latest: false,
    overview:
      "«اطلبني» منصة توصيل عند الطلب بتربط العملاء بالمتاجر وسائقي التوصيل. صممت التجربة كاملة عبر ثلاثة تطبيقات: العميل اللي بيطلب، والمتجر اللي بيجهز، والسائق اللي بيوصل.",
    challenge:
      "ثلاثة أدوار مختلفة تمامًا في المهام، لكنهم بيتقابلوا في طلب واحد: اكتشاف المتجر، تصفح المنتجات، إتمام الشراء، تتبع الطلب لحظة بلحظة، المحفظة والمكافآت. التحدي كان إدارة التعقيد ده من غير ما أي دور يحس إن التجربة مش معمولة عشانه.",
    role: [
      "قيادة بحث تجربة المستخدم والبنية المعلوماتية والتدفقات",
      "تصميم رحلات الأونبوردنج والاكتشاف والتصفح والدفع والتتبع",
      "بناء تجربة متسقة وقابلة للتوسع عبر الأدوار الثلاثة وسيناريوهات تشغيل معقدة",
    ],
    deliverables: ["تطبيق عميل", "تطبيق متجر", "تطبيق سائق", "تدفقات طلب وتتبع ومحفظة"],
    outcome:
      "النتيجة تجربة توصيل متكاملة ومتسقة عبر التطبيقات الثلاثة، بتغطي رحلة الطلب من أول اكتشاف المتجر لحد استلام الطلب والمكافآت.",
  },
  {
    slug: "maqani",
    image: "assets/images/project-maqani.png",
    cardCategory: "تطبيق جوّال",
    cardYear: "",
    cardDesc: "تطبيق سعودي لإدارة المراح، يجمع متابعة الحلال وسجلات الرؤوس وتنظيم الحظائر، مع مسار للاستشارات بين الطبيب وصاحب المراح.",
    name: "Maqani",
    nameAr: "مقاني",
    tagline: "إدارة المزارع والمواشي بالذكاء الاصطناعي",
    type: "تطبيق إدارة مزارع ومواشي",
    platforms: "تطبيق موبايل — عربي أولًا (RTL)",
    device: "phone",
    color: "#65A30D",
    colorSoft: "#ECFCCB",
    latest: true,
    overview:
      "«مقاني» تطبيق لإدارة المواشي والمزارع صُمم من الصفر لمربي الأغنام والماعز في السعودية. بيحول متابعة القطيع الورقية التقليدية إلى نظام ذكي بيغطي كل رأس، وكل حظيرة، وكل علاج، وكل عملية بيع وكل ريال.",
    challenge:
      "المربي في الحظيرة مش قاعد على مكتب: إيديه مشغولة والبيانات لازم تتسجل بسرعة وبدقة. في نفس الوقت، البيع في السوق السعودي مرتبط بضوابط البيع بالوزن، فالتقييم لازم يكون لحظي وموثوق. التحدي كان رقمنة عملية ورقية بالكامل من غير ما نفرض على المربي طريقة شغل غريبة عنه.",
    role: [
      "تصميم التجربة والواجهات من البداية للنهاية بتطبيق عربي أولًا (RTL) وجاهز للغتين",
      "تصميم إدخال البيانات بالصوت مدعومًا بالذكاء الاصطناعي لتسجيل أسرع في الميدان",
      "تصميم تقييم لحظي للسوق متوافق مع ضوابط البيع بالوزن في السعودية",
      "بناء نظام تصميم قابل للتوسع قائم على التوكنز (Design Tokens)",
    ],
    deliverables: ["تطبيق موبايل", "إدخال صوتي بالذكاء الاصطناعي", "نظام تصميم بالتوكنز"],
    outcome:
      "النتيجة نظام ذكي متكامل لإدارة القطيع والمزرعة، بيخلي المربي يتابع كل التفاصيل من موبايله بدل الدفاتر الورقية.",
  },
  {
    slug: "pharmakey",
    image: "assets/images/project-pharmakey.png",
    cardCategory: "موقع تعريفي",
    cardYear: "2026",
    cardDesc: "موقع تعريفي لنظام إدارة الصيدليات، يعرض وظائف المنتج ونموذجًا من لوحة البيانات، مع مسارات للاطلاع على الباقات أو طلب عرض توضيحي.",
    name: "Pharma Key",
    nameAr: "فارما كي",
    tagline: "نظام متكامل لإدارة الصيدليات",
    type: "نظام إدارة صيدليات",
    platforms: "نظام ويب",
    device: "laptop",
    color: "#0891B2",
    colorSoft: "#CFFAFE",
    latest: false,
    overview:
      "«فارما كي» نظام متكامل لإدارة الصيدليات، بيجمع عمليات الصيدلية اليومية في مكان واحد بدل ما تكون متفرقة بين أدوات وجداول منفصلة.",
    challenge:
      "شغل الصيدلية يوميًا مليان تفاصيل متشابكة وأخطاء صغيرة تكلفتها كبيرة. التحدي كان تقديم نظام شامل بقدرات كتير، لكن بواجهة واضحة تخلي المهام اليومية سريعة ومباشرة من غير منحنى تعلم حاد.",
    role: [
      "تصميم تجربة وواجهات نظام إدارة الصيدليات",
      "تنظيم العمليات اليومية في تدفقات واضحة ومباشرة",
      "تصميم واجهات عمل احترافية تناسب الاستخدام اليومي المكثف",
    ],
    deliverables: ["نظام إدارة ويب", "واجهات تشغيل يومية"],
    outcome:
      "النتيجة نظام متكامل بواجهة واضحة، بيخلي إدارة الصيدلية اليومية أسرع وأكثر تنظيمًا.",
  },
];

/* ---------- موك أب جهاز مرسوم بالكامل بـ CSS ---------- */
function renderMockup(project, size) {
  const cls = size ? "mockup mockup--" + size : "mockup";
  const style = `--p-color:${project.color};--p-soft:${project.colorSoft}`;
  if (project.device === "laptop") {
    return `
    <div class="${cls}" style="${style}" aria-hidden="true">
      <div class="laptop">
        <div class="laptop__screen">
          <div class="ui">
            <div class="ui__bar"><span></span><span></span><span></span></div>
            <div class="ui__body">
              <div class="ui__side">
                <i class="ui__dot"></i><i class="ui__line"></i><i class="ui__line"></i><i class="ui__line"></i>
              </div>
              <div class="ui__main">
                <b class="ui__title">${project.nameAr}</b>
                <div class="ui__cards"><i></i><i></i><i></i></div>
                <i class="ui__line ui__line--wide"></i>
                <i class="ui__line"></i>
                <div class="ui__chart"><em style="height:45%"></em><em style="height:70%"></em><em style="height:55%"></em><em style="height:88%"></em><em style="height:64%"></em></div>
              </div>
            </div>
          </div>
        </div>
        <div class="laptop__base"></div>
      </div>
    </div>`;
  }
  return `
  <div class="${cls}" style="${style}" aria-hidden="true">
    <div class="phone">
      <div class="phone__notch"></div>
      <div class="ui">
        <div class="ui__body ui__body--phone">
          <div class="ui__main">
            <b class="ui__title">${project.nameAr}</b>
            <i class="ui__line ui__line--wide"></i>
            <div class="ui__hero"></div>
            <div class="ui__cards ui__cards--2"><i></i><i></i></div>
            <i class="ui__line"></i>
            <i class="ui__line ui__line--wide"></i>
            <div class="ui__btn"></div>
          </div>
        </div>
      </div>
    </div>
  </div>`;
}


/* ---------- صورة المشروع الحقيقية أو موك أب CSS عند غيابها ---------- */
function renderProjectVisual(project, cls) {
  if (project.image) {
    return `<img class="${cls || ""}" src="${project.image}" alt="مشروع ${project.nameAr}" loading="lazy">`;
  }
  return renderMockup(project);
}

/* ترتيب العرض: الكاروسيل يبدأ من فارما كي (نافذة التركيز في التصميم)،
   والشبكة تبدأ من اطلبني كما في تصميم Figma */
const CAROUSEL_ORDER = ["pharmakey", "otlobny", "binaat", "maqani"];
const GRID_ORDER = ["otlobny", "pharmakey", "maqani", "binaat"];
function orderedProjects(order) {
  return order.map((slug) => PROJECTS.find((p) => p.slug === slug)).filter(Boolean);
}

function projectUrl(project) {
  return "project.html?id=" + project.slug;
}
