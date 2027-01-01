// Part 2 of 2 — Topics p5-t1 through p8-t1 (9 unique 16:9 images, zero hallucination, verbatim syncKeywords)

const imgBattleRaccoon = new URL("../assets/images/studio_battle_raccoon_signs_1798609987887.jpg", import.meta.url).href;
const imgHalo = new URL("../assets/images/studio_csf_halo_bedside_1798609561730.jpg", import.meta.url).href;
const imgCtAxial = new URL("../assets/images/studio_craniofacial_ct_1798609125747.jpg", import.meta.url).href;
const imgCtCoronal = new URL("../assets/images/studio_coronal_ct_orbit_1798609564263.jpg", import.meta.url).href;
const imgForceps = new URL("../assets/images/studio_forceps_mobilization_1798609563562.jpg", import.meta.url).href;
const imgMmf = new URL("../assets/images/topic_p6t1_mmf_and_4point_orif_1798674995322.jpg", import.meta.url).href;
const imgOrif = new URL("../assets/images/studio_surgical_orif_1798609126049.jpg", import.meta.url).href;
const imgLf2Fix = new URL("../assets/images/topic_p6t2_lf2_surgical_fixation_1798619041954.jpg", import.meta.url).href;
const img2mm = new URL("../assets/images/topic_p7t1_2mm_incisor_show_1798619043340.jpg", import.meta.url).href;
const imgDonorSkeleton = new URL("../assets/images/topic_p7t2_lf3_graft_sequence_1798674996480.jpg", import.meta.url).href;
const imgPalatePlate = new URL("../assets/images/studio_palate_transmucosal_1798609990348.jpg", import.meta.url).href;
const imgSplint = new URL("../assets/images/studio_dental_models_splint_1798609563271.jpg", import.meta.url).href;

export const VISUAL_STUDIO_PART_2 = {
  /* ==================== p5-t1 ==================== */
  "p5-t1": {
    titleEn: "Skull Base Fracture Signs & CSF Leakage Detection",
    titleAr: "علامات كسر قاعدة الجمجمة وكشف تسرب الـ CSF",
    image: imgBattleRaccoon,
    imageAlt: "منظر جانبي للرأس يوضح raccoon eyes حول العين وBattle sign فوك الـ mastoid process",
    extraImages: [
      { src: imgHalo, toggleLabel: "فحص halo test بجانب السرير" }
    ],
    varLabel: "وضوح دلالة تسرب الـ CSF",
    scaleMm: 185,
    pins: [
      {
        id: "raccoon-p", x: 0.47, y: 0.34,
        nameEn: "Raccoon eyes", nameAr: "كدمة حول العينين",
        desc: "علامة سريرية تشير إلى كسور skull base بجانب Battle sign.",
        syncKeywords: ["raccoon eyes", "skull base fractures"]
      },
      {
        id: "battle-p", x: 0.61, y: 0.56,
        nameEn: "Battle sign", nameAr: "كدمة فوك الـ mastoid process",
        desc: "تجمع كدمي (ecchymosis) فوك الـ mastoid process خلف الأذن يدل على كسر skull base.",
        syncKeywords: ["Battle sign", "mastoid process"]
      },
      {
        id: "csf-outlets", x: 0.38, y: 0.46,
        nameEn: "CSF rhinorrhea / otorrhea", nameAr: "تسرب الـ CSF من الأنف أو الأذن",
        desc: "أي سائل مشكوك بيه من الأنف (rhinorrhea) أو الأذن (otorrhea) لازم ينفحص بـ halo test وbeta-2 transferrin.",
        syncKeywords: ["rhinorrhea", "otorrhea", "halo test", "beta-2 transferrin"]
      }
    ],
    scenarios: [
      {
        labelAr: "raccoon eyes وBattle sign",
        stageBadge: "SKULL BASE FRACTURE SIGNS",
        duration: 6,
        activePinId: "battle-p",
        cam: { cx: 0.53, cy: 0.46, zoom: 1.12 },
        focus: { x: 0.55, y: 0.46, r: 0.28 },
        defaultVar: 70,
        statusLow: { level: "info", label: "فحص بصري أولي" },
        statusMid: { level: "warn", label: "وجود raccoon eyes أو Battle sign" },
        statusHigh: { level: "warn", label: "علامات تدل على كسر skull base" },
        pillText: (v) => `Skull base suspicion · ${Math.round(v)}%`,
        draws: [
          { type: "ShockRings", x: 0.47, y: 0.34, r: 0.055, color: "#D8896C" },
          { type: "ShockRings", x: 0.61, y: 0.56, r: 0.055, color: "#D8896C" }
        ],
        visualDesc: "كدمة حول العينين مع ecchymosis خلف الأذن فوك الـ mastoid process.",
        clinicalWhy: "تمثل هذه العلامتان إشارات سريرية مهمة تدل على احتمالية كسر skull base.",
        examAr: "Battle sign هي ecchymosis فوك الـ mastoid process ويا raccoon eyes.",
        examEn: "Battle sign, which is ecchymosis overlying the mastoid process"
      },
      {
        labelAr: "فحص halo وbeta-2 transferrin",
        stageBadge: "CSF DETECTION: BETA-2 TRANSFERRIN",
        duration: 6,
        activePinId: "csf-outlets",
        cam: { cx: 0.44, cy: 0.48, zoom: 1.2 },
        focus: { x: 0.39, y: 0.46, r: 0.22 },
        defaultVar: 88,
        statusLow: { level: "info", label: "glucose/protein غير حساسين وغير نوعيين" },
        statusMid: { level: "info", label: "halo test على white paper towel" },
        statusHigh: { level: "ok", label: "beta-2 transferrin أفضل فحص متاح" },
        pillText: (v) => `Diagnostic accuracy · ${Math.round(v)}%`,
        draws: [
          { type: "FlowTrack", pts: [[0.38, 0.46], [0.32, 0.62]], color: "#A8C5D8", width: 2.6 }
        ],
        visualDesc: "ملاحظة أي إفراز أنفي أو أذني (غالباً unilateral بالأنف) لإجراء halo test على منديل أبيض.",
        clinicalWhy: "وجود lacrimal fluid والدم وإفرازات الأنف يفسد فحوص glucose وprotein لذلك يُعتمد beta-2 transferrin كبروتين خاص بالدماغ.",
        examAr: "الدم اللزج يبقى بالنص وCSF ينتشر أوسع والأفضل هو فحص beta-2 transferrin.",
        examEn: "accepted as the best available diagnostic method"
      }
    ]
  },

  /* ==================== p5-t2 ==================== */
  "p5-t2": {
    titleEn: "Radiographic Examination (Thin-Cut CT)",
    titleAr: "الفحص الشعاعي بـ thin-cut CT",
    image: imgCtAxial,
    imageAlt: "مقطع أشعة مقطعية axial لمنتصف الوجه والـ pterygoid plates",
    supportsXray: true,
    extraImages: [
      { src: imgCtCoronal, toggleLabel: "مقطع coronal" }
    ],
    varLabel: "دقة سمك المقاطع (1.0 إلى 2.0 mm)",
    scaleMm: 180,
    pins: [
      {
        id: "ct-ptery", x: 0.44, y: 0.59,
        nameEn: "Pterygoid plates", nameAr: "صفائح pterygoid plates الخلفية",
        desc: "يجب التدقيق عليها بالأشعة لأنها تؤكد امتداد كسور Le Fort للخلف.",
        syncKeywords: ["pterygoid plates"]
      },
      {
        id: "ct-post-max", x: 0.56, y: 0.49,
        nameEn: "Posterior region of the maxilla", nameAr: "المنطقة الخلفية للـ maxilla",
        desc: "منطقة لا تُرى بالفحص المباشر ويجب فحصها بدقة في مقاطع axial وcoronal.",
        syncKeywords: ["posterior region of the maxilla", "axial and coronal sections"]
      },
      {
        id: "ct-buttress", x: 0.34, y: 0.42,
        nameEn: "Skeletal buttresses", nameAr: "الدعامات العظمية",
        desc: "الانتباه إلى تضرر وإزاحة skeletal buttresses عبر thin-cut (1.0 to 2.0 mm) CT.",
        syncKeywords: ["thin-cut (1.0 to 2.0 mm) CT", "skeletal buttresses"]
      }
    ],
    scenarios: [
      {
        labelAr: "مقاطع 1.0–2.0 mm و3D",
        stageBadge: "THIN-CUT CT: 1.0 TO 2.0 MM",
        duration: 6,
        activePinId: "ct-buttress",
        cam: { cx: 0.5, cy: 0.5, zoom: 1.06 },
        focus: { x: 0.5, y: 0.5, r: 0.33 },
        defaultVar: 50,
        statusLow: { level: "warn", label: "مقاطع سميكة قد تخفي خطوط الكسر" },
        statusMid: { level: "ok", label: "thin-cut 1.0–2.0 mm axial + coronal" },
        statusHigh: { level: "ok", label: "مع 3D CT reconstruction لتخطيط العلاج" },
        pillText: (v) => `Slice precision · ${(2.0 - (v / 100) * 1.0).toFixed(1)} mm`,
        draws: [
          { type: "FixedGuide", x1: 0.25, y1: 0.49, x2: 0.75, y2: 0.49, dashed: true, color: "#A8C5D8" }
        ],
        visualDesc: "مقطع axial عالي الدقة يوضح خطوط الجيوب والـ skeletal buttresses بسمك شرائح 1.0 إلى 2.0 mm.",
        clinicalWhy: "الحد الأدنى المطلوب هو axial وcoronal sections بينما 3D CT reconstruction قد يعطي معلومات إضافية لتخطيط العلاج.",
        examAr: "الأفضل هو thin-cut CT بسمك 1.0 to 2.0 mm كحد أدنى مقاطع axial وcoronal.",
        examEn: "minimum of axial and coronal sections"
      },
      {
        labelAr: "posterior maxilla وpterygoids",
        stageBadge: "FOCUS: PTERYGOID PLATES",
        duration: 6,
        activePinId: "ct-ptery",
        cam: { cx: 0.5, cy: 0.58, zoom: 1.3 },
        focus: { x: 0.5, y: 0.59, r: 0.2 },
        defaultVar: 80,
        statusLow: { level: "info", label: "تقييم أمامي فقط" },
        statusMid: { level: "warn", label: "تدقيق posterior maxilla" },
        statusHigh: { level: "warn", label: "تأكيد إصابة pterygoid plates" },
        pillText: (v) => `Posterior scan focus · ${Math.round(v)}%`,
        draws: [
          { type: "ShockRings", x: 0.44, y: 0.59, r: 0.045, color: "#D8896C" },
          { type: "ShockRings", x: 0.56, y: 0.59, r: 0.045, color: "#D8896C" }
        ],
        visualDesc: "تكبير على الجزء الخلفي العميق خلف الجيوب الفكية لملاحظة استمرارية الـ pterygoid plates.",
        clinicalWhy: "لا بد من التركيز على skeletal buttresses والـ posterior maxilla والـ pterygoid plates عند قراءة الأشعة.",
        examAr: "انتبه بالأشعة للـ skeletal buttresses والـ posterior maxilla والـ pterygoid plates.",
        examEn: "Attention should be paid to the skeletal buttresses and the posterior region of the maxilla"
      }
    ]
  },

  /* ==================== p5-t3 ==================== */
  "p5-t3": {
    titleEn: "General Treatment Timing & Le Fort I Exposure Start",
    titleAr: "توقيت العلاج العام وبداية كشف وتحريك Le Fort I",
    image: imgForceps,
    imageAlt: "ملقط جراحي لتحريك الـ maxilla بجانب نموذج عظم الفك العلوي",
    varLabel: "الأيام بعد الإصابة (نافذة 10–14 يوم)",
    scaleMm: 145,
    pins: [
      {
        id: "forceps-tip", x: 0.48, y: 0.50,
        nameEn: "Rowe / Hayton-Williams forceps", nameAr: "ملاقط التحريك وفك الانضغاط",
        desc: "تُستخدم لتحريك الفك العلوي عند الحاجة خصوصاً في حالات العلاج المتأخر.",
        syncKeywords: ["Rowe maxillary disimpaction forceps", "Hayton-Williams forceps"]
      },
      {
        id: "vest-inc", x: 0.30, y: 0.58,
        nameEn: "Maxillary vestibular incision", nameAr: "شق دهليز الفك العلوي",
        desc: "يبدأ علاج Le Fort I المعزول بكشف مناسب عبر maxillary vestibular incision وتشريح أجزاء الكسر.",
        syncKeywords: ["maxillary vestibular incision", "dissection of the fracture segments"]
      }
    ],
    scenarios: [
      {
        labelAr: "النافذة المثالية 10–14 يوم",
        stageBadge: "IDEAL WINDOW: 10 TO 14 DAYS",
        duration: 6,
        activePinId: "vest-inc",
        cam: { cx: 0.46, cy: 0.52, zoom: 1.06 },
        focus: { x: 0.36, y: 0.55, r: 0.28 },
        defaultVar: 48,
        statusLow: { level: "info", label: "استقرار المريض وخفة الورم الأولي أولاً" },
        statusMid: { level: "ok", label: "المدة المثالية: 10 إلى 14 يوم" },
        statusHigh: { level: "warn", label: "بعد 14 يوم: صعوبة فك الانضغاط وsoft tissue drape" },
        pillText: (v) => `Day ~${Math.max(1, Math.round((v / 100) * 28))} post-injury`,
        draws: [
          { type: "FixedGuide", x1: 0.22, y1: 0.72, x2: 0.78, y2: 0.72, dashed: false, color: "#7FB5A4" }
        ],
        visualDesc: "التحضير لكشف الفك عبر maxillary vestibular incision بعد استقرار المريض وزوال الورم الأولي.",
        clinicalWhy: "مع وجود إصابات دماغ وأعصاب ننتظر الاستقرار لكن بعد 14 يوم يصعب فك انضغاط الـ maxilla وتحقيق optimal soft tissue drape.",
        examAr: "الإدارة المثالية لكسور Le Fort تتم خلال 10 to 14 days.",
        examEn: "ideal management is best performed within 10 to 14 days"
      },
      {
        labelAr: "التحريك بملاقط Rowe وHayton-Williams",
        stageBadge: "MAXILLA MOBILIZATION FORCEPS",
        duration: 6,
        activePinId: "forceps-tip",
        cam: { cx: 0.52, cy: 0.5, zoom: 1.2 },
        focus: { x: 0.49, y: 0.5, r: 0.24 },
        defaultVar: 78,
        statusLow: { level: "ok", label: "تحريك لطيف في العلاج المبكر" },
        statusMid: { level: "info", label: "Rowe أو Hayton-Williams forceps" },
        statusHigh: { level: "warn", label: "حاجة أكبر للتحريك عند delayed treatment" },
        pillText: (v) => `Disimpaction need · ${Math.round(v)}%`,
        draws: [
          { type: "FlowTrack", pts: [[0.58, 0.50], [0.36, 0.56]], color: "#A8C5D8", width: 2.6 }
        ],
        visualDesc: "ملقط جراحي مخصص للإمساك بـ maxilla لتحريكها وفك انضغاطها.",
        clinicalWhy: "قد يكون تحريك الفك العلوي ضرورياً جداً خصوصاً عند تأخر العلاج بعد الإصابة.",
        examAr: "الأدوات المذكورة للتحريك هي Rowe maxillary disimpaction forceps أو Hayton-Williams forceps.",
        examEn: "Rowe maxillary disimpaction forceps or a Hayton-Williams forceps"
      }
    ]
  },

  /* ==================== p6-t1 ==================== */
  "p6-t1": {
    titleEn: "Le Fort I Reduction, MMF & Four-Point Fixation",
    titleAr: "تحذير الملاقط وMMF وتثبيت الأربع نقاط في Le Fort I",
    image: imgMmf,
    imageAlt: "جمجمة كاملة تطفو بخلفية داكنة توضح ربط الفكين بـ MMF وأربع صفائح miniplates للتثبيت الصلب وملاقط تحريك",
    extraImages: [
      { src: imgOrif, toggleLabel: "منظر مقرّب لصفائح miniplates" }
    ],
    varLabel: "ثبات إطباق ووضع الـ condyles",
    scaleMm: 155,
    pins: [
      {
        id: "condyle-p", x: 0.58, y: 0.53,
        nameEn: "Condyles in glenoid fossae", nameAr: "ثبات الـ condyles داخل glenoid fossae",
        desc: "شرط إلزامي قبل التثبيت: جلوس الـ condyles بمكانها مع صحة vertical dimension.",
        syncKeywords: ["condyles are seated in the glenoid fossae", "vertical dimension"]
      },
      {
        id: "mmf-bars", x: 0.36, y: 0.68,
        nameEn: "Maxillomandibular fixation (MMF)", nameAr: "ربط الفكين لإرجاع الإطباق",
        desc: "تُستخدم لاستعادة الإطباق قبل وضع four-point rigid internal fixation.",
        syncKeywords: ["maxillomandibular fixation", "four-point rigid internal fixation"]
      },
      {
        id: "plate-sites", x: 0.51, y: 0.52,
        nameEn: "ZM buttresses & pyriform rim", nameAr: "مواقع الـ miniplates بالجهتين",
        desc: "عادةً توضع miniplates على zygomaticomaxillary buttresses وعلى pyriform rim بالجهتين.",
        syncKeywords: ["zygomaticomaxillary buttresses", "pyriform rim bilaterally"]
      },
      {
        id: "forceps-p", x: 0.72, y: 0.85,
        nameEn: "Disimpaction forceps caution", nameAr: "حذر استعمال ملاقط التحريك",
        desc: "القوة المفرطة قد تكسر الفك أو قاعدة الجمجمة أو تمزق الغشاء المخاطي والبديل Tessier maxillary mobilizers أو towel clamp.",
        syncKeywords: ["Tessier maxillary mobilizers", "towel clamp"]
      }
    ],
    scenarios: [
      {
        labelAr: "شرط الـ condyles وMMF",
        stageBadge: "SEAT CONDYLES BEFORE FIXATION",
        duration: 6,
        activePinId: "condyle-p",
        cam: { cx: 0.48, cy: 0.60, zoom: 1.18 },
        focus: { x: 0.58, y: 0.53, r: 0.22 },
        defaultVar: 80,
        statusLow: { level: "warn", label: "خطر تثبيت condyle خارج glenoid fossa" },
        statusMid: { level: "info", label: "تحذير: قوة ملاقط زائدة تكسر الفك والجمجمة" },
        statusHigh: { level: "ok", label: "condyles مستقرة + vertical dimension صحيح" },
        pillText: (v) => `Condyle seating · ${Math.round(v)}%`,
        draws: [
          { type: "ShockRings", x: 0.58, y: 0.53, r: 0.05, color: "#7FB5A4" },
          { type: "FlowTrack", pts: [[0.36, 0.68], [0.57, 0.54]], color: "#A8C5D8", width: 2.2 }
        ],
        visualDesc: "الأسلاك تربط القوسين مع التأكد من استقرار رأس المفصل داخل الـ glenoid fossa وارتفاع الوجه الصحيح.",
        clinicalWhy: "القوة المفرطة بالملاقط قد تكسر الفك وقاعدة الجمجمة وتمزق الغشاء المخاطي والبدائل هي Tessier mobilizers أو towel clamp.",
        examAr: "بعد جلوس الـ condyles داخل glenoid fossae يُطبق four-point rigid internal fixation.",
        examEn: "ensure the condyles are seated in the glenoid fossae"
      },
      {
        labelAr: "تثبيت 4 نقاط وميزات ORIF",
        stageBadge: "4-POINT RIGID INTERNAL FIXATION",
        duration: 6,
        activePinId: "plate-sites",
        cam: { cx: 0.42, cy: 0.54, zoom: 1.24 },
        focus: { x: 0.42, y: 0.54, r: 0.25 },
        defaultVar: 90,
        statusLow: { level: "info", label: "closed reduction أقل راحة للمريض" },
        statusMid: { level: "ok", label: "يمنع الحركة translational وrotational" },
        statusHigh: { level: "ok", label: "وظيفة أبكر وتغذية أحسن وراحة أكثر" },
        pillText: (v) => `4-point stability · ${Math.round(v)}%`,
        draws: [
          { type: "ShockRings", x: 0.51, y: 0.52, r: 0.04, color: "#7FB5A4" },
          { type: "ShockRings", x: 0.43, y: 0.54, r: 0.036, color: "#A8C5D8" },
          { type: "ShockRings", x: 0.33, y: 0.54, r: 0.034, color: "#A8C5D8" }
        ],
        visualDesc: "الصفائح الأربع موزعة بالجهتين على zygomaticomaxillary buttresses وpyriform rim ثم يُفتح MMF ويُفحص الإطباق.",
        clinicalWhy: "التثبيت الداخلي الصلب يقاوم الحركة الانتقالية والدورانية بكل الأبعاد وينطي وظيفة أبكر وتغذية أحسن وراحة أكثر.",
        examAr: "ميزات rigid internal fixation: earlier function وimproved nutrition وmore comfort.",
        examEn: "earlier function, improved nutrition, and more comfort"
      }
    ]
  },

  /* ==================== p6-t2 ==================== */
  "p6-t2": {
    titleEn: "Le Fort II — Surgical Exposure & Fixation",
    titleAr: "المداخل الجراحية ونقاط تثبيت Le Fort II",
    image: imgLf2Fix,
    imageAlt: "جمجمة تُظهر شق coronal العلوي ومدخل الجفن مع أربع miniplates على infraorbital rims وZM buttresses",
    varLabel: "نطاق الكشف الجراحي المطلوب",
    scaleMm: 180,
    pins: [
      {
        id: "coronal-zone", x: 0.50, y: 0.16,
        nameEn: "Coronal incision", nameAr: "المدخل الجراحي الإكليلي",
        desc: "مناسب عند الحاجة لعدة مواقع تثبيت ويوفر ميزة كشف cranial vault لأخذ عظم للترقيع.",
        syncKeywords: ["coronal incision", "cranial vault for graft harvest"]
      },
      {
        id: "rim-plate", x: 0.53, y: 0.51,
        nameEn: "Infraorbital rim fixation", nameAr: "تثبيت حافة المحجر السفلية",
        desc: "الوصول عبر شقوق transconjunctival أو subciliary أو subtarsal (mid-lid) أو infraorbital.",
        syncKeywords: ["transconjunctival", "subciliary", "subtarsal", "infraorbital rims"]
      },
      {
        id: "zm-plate", x: 0.55, y: 0.62,
        nameEn: "Zygomaticomaxillary buttress fixation", nameAr: "تثبيت الدعامة الجانبية للفك",
        desc: "في Le Fort II النقي يصير التثبيت عند ZM buttresses وinfraorbital rims بالجهتين.",
        syncKeywords: ["zygomaticomaxillary buttresses", "pure Le Fort II fracture"]
      }
    ],
    scenarios: [
      {
        labelAr: "المداخل الإضافية (coronal والجفن)",
        stageBadge: "SURGICAL EXPOSURE APPROACHES",
        duration: 6,
        activePinId: "coronal-zone",
        cam: { cx: 0.52, cy: 0.4, zoom: 1.08 },
        focus: { x: 0.52, y: 0.34, r: 0.3 },
        defaultVar: 62,
        statusLow: { level: "info", label: "أحياناً يكفي intraoral vestibular incision فقط" },
        statusMid: { level: "ok", label: "coronal لكشف عدة مواقع وgraft harvest" },
        statusHigh: { level: "ok", label: "شقوق الجفن للوصول إلى infraorbital rim" },
        pillText: (v) => `Exposure scope · ${Math.round(v)}%`,
        draws: [
          { type: "FixedAngleArc", x: 0.50, y: 0.38, r: 0.25, startDeg: 205, endDeg: 335, color: "#7FB5A4" }
        ],
        visualDesc: "غشاء شفاف يوضح امتداد coronal incision بالأعلى ومنطقة الوصول عبر الجفن نحو الحافة السفلية للمحجر.",
        clinicalWhy: "أغلب كسور Le Fort II تنزاح عند infraorbital rim أو nasofrontal أو orbital walls فتحتاج شقوق إضافية.",
        examAr: "شقوق الوصول لحافة المحجر هي transconjunctival وsubciliary وsubtarsal/mid-lid وinfraorbital.",
        examEn: "transconjunctival, subciliary, subtarsal or “mid-lid,” and infraorbital incisions"
      },
      {
        labelAr: "نقاط التثبيت في Le Fort II النقي",
        stageBadge: "PURE LF II: RIM & ZM BUTTRESS",
        duration: 6,
        activePinId: "zm-plate",
        cam: { cx: 0.56, cy: 0.56, zoom: 1.28 },
        focus: { x: 0.55, y: 0.56, r: 0.2 },
        defaultVar: 88,
        statusLow: { level: "info", label: "تحريك الـ maxilla وتطبيق MMF" },
        statusMid: { level: "ok", label: "تثبيت infraorbital rims بالجهتين" },
        statusHigh: { level: "ok", label: "تثبيت zygomaticomaxillary buttresses بالجهتين" },
        pillText: (v) => `Rigid fixation · ${Math.round(v)}%`,
        draws: [
          { type: "ShockRings", x: 0.53, y: 0.51, r: 0.045, color: "#7FB5A4" },
          { type: "ShockRings", x: 0.55, y: 0.62, r: 0.045, color: "#A8C5D8" }
        ],
        visualDesc: "أربع صفائح titanium صغيرة تثبّت الحافتين السفليتين للمحجر والدعامتين الجانبيتين للفك.",
        clinicalWhy: "بعد الكشف الكافي يتم تحريك الفك وتطبيق MMF مشابه لطريقة Le Fort I قبل التثبيت.",
        examAr: "بـ pure Le Fort II يكون التثبيت عند zygomaticomaxillary buttresses وinfraorbital rims.",
        examEn: "rigid internal fixation is achieved at the zygomaticomaxillary buttresses and the infraorbital rims"
      }
    ]
  },

  /* ==================== p7-t1 ==================== */
  "p7-t1": {
    titleEn: "Le Fort II Comminution & 2 mm Incisor Show Rule",
    titleAr: "قاعدة 2 mm لظهور القواطع وارتفاع الوجه العمودي",
    image: img2mm,
    imageAlt: "لقطة قريبة شفافة جزئياً تُظهر الشفة العليا بحالة استرخاء وتكشف حافة القواطع العلوية فوق عظم مفتت",
    varLabel: "مقدار ظهور القواطع (هدف ~2 mm)",
    scaleMm: 90,
    pins: [
      {
        id: "incisor-edge", x: 0.43, y: 0.56,
        nameEn: "~2 mm incisor show at repose", nameAr: "ظهور ~2 mm من القواطع وقت الراحة",
        desc: "المعيار الذي يضبط به الجراح موضع الـ maxilla لاستعادة vertical facial height عند التفتت.",
        syncKeywords: ["approximately 2 mm of incisor show at repose"]
      },
      {
        id: "commin-max", x: 0.53, y: 0.36,
        nameEn: "Comminution above roots", nameAr: "تفتت العظم يمنع المطابقة التشريحية",
        desc: "عندما يمنع comminution استعادة ارتفاع الوجه بالمطابقة العظمية فقط يُعتمد ظهور القواطع.",
        syncKeywords: ["comminution", "vertical facial height"]
      }
    ],
    scenarios: [
      {
        labelAr: "عند ضياع الدليل العظمي",
        stageBadge: "COMMINUTION & VERTICAL HEIGHT",
        duration: 6,
        activePinId: "commin-max",
        cam: { cx: 0.5, cy: 0.42, zoom: 1.15 },
        focus: { x: 0.52, y: 0.37, r: 0.24 },
        defaultVar: 50,
        statusLow: { level: "warn", label: "قصور بارتفاع الوجه إذا صعدت الـ maxilla زيادة" },
        statusMid: { level: "ok", label: "اعتماد مرجع الشفة العليا الثابت" },
        statusHigh: { level: "warn", label: "طول زائد بالوجه إذا نزلت الـ maxilla زيادة" },
        pillText: (v) => `Incisor show ≈ ${(v / 25).toFixed(1)} mm`,
        draws: [
          { type: "ShockRings", x: 0.53, y: 0.36, r: 0.055, color: "#D8896C" }
        ],
        visualDesc: "قطع العظم المفتتة فوق جذور الأسنان تفقد الدليل الدقيق لإرجاع الارتفاع العمودي.",
        clinicalWhy: "تضاف نقاط تثبيت إضافية حسب نمط الكسر والتفتت وعند تعذر المطابقة العظمية نستخدم المرجع الجمالي.",
        examAr: "عندما يمنع comminution استعادة vertical facial height نثبت الفك على ~2 mm incisor show.",
        examEn: "limits the ability to reestablish vertical facial height"
      },
      {
        labelAr: "القاعدة الذهبية: ~2 mm",
        stageBadge: "RULE: APPROXIMATELY 2 MM AT REPOSE",
        duration: 6,
        activePinId: "incisor-edge",
        cam: { cx: 0.45, cy: 0.54, zoom: 1.32 },
        focus: { x: 0.43, y: 0.56, r: 0.18 },
        defaultVar: 50,
        statusLow: { level: "warn", label: "أقل من 2 mm يقصر الوجه" },
        statusMid: { level: "ok", label: "مثالي: حوالي 2 mm at repose" },
        statusHigh: { level: "warn", label: "أكثر من 2 mm يطول الوجه" },
        pillText: (v) => `Target ≈ ${(v / 25).toFixed(1)} mm at repose`,
        draws: [
          { type: "FixedGuide", x1: 0.35, y1: 0.53, x2: 0.52, y2: 0.53, dashed: false, color: "#A8C5D8" },
          { type: "FixedGuide", x1: 0.35, y1: 0.58, x2: 0.52, y2: 0.58, dashed: false, color: "#7FB5A4" }
        ],
        visualDesc: "حافة القاطعتين العلوية تظهر حوالي 2 mm تحت الشفة العليا المسترخية.",
        clinicalWhy: "هذا المرجع الثابت يضمن توازن ارتفاع الوجه العمودي عند تعذر الاعتماد على العظم المفتت.",
        examAr: "الرقم الامتحاني الثابت هو approximately 2 mm of incisor show at repose.",
        examEn: "allows approximately 2 mm of incisor show at repose"
      }
    ]
  },

  /* ==================== p7-t2 ==================== */
  "p7-t2": {
    titleEn: "Le Fort III Sequence & Autogenous Bone Grafts",
    titleAr: "تسلسل تثبيت Le Fort III ومواقع أخذ العظم الذاتي",
    image: imgDonorSkeleton,
    imageAlt: "جمجمة ثلاثية الأبعاد توضح تسلسل تثبيت Le Fort III من الأعلى للأسفل بجانب عينات الطعوم العظمية الذاتية الأربعة",
    varLabel: "تسلسل الإصلاح الجراحي من الأعلى للأسفل",
    scaleMm: 220,
    pins: [
      {
        id: "nf-seq-p", x: 0.40, y: 0.33,
        nameEn: "1. Nasofrontal fixation", nameAr: "الخطوة 1: تثبيت nasofrontal",
        desc: "تُثبت منطقة nasofrontal أولاً كأساس علوي ثابت لبقية إعادة البناء.",
        syncKeywords: ["nasofrontal area is fixated first"]
      },
      {
        id: "zyg-seq-p", x: 0.25, y: 0.44,
        nameEn: "2. Zygoma fixation", nameAr: "الخطوة 2: تثبيت zygoma",
        desc: "يليها تثبيت الـ zygoma عند ZF suture والقوس الوجنية.",
        syncKeywords: ["followed by zygoma fixation"]
      },
      {
        id: "calv-p", x: 0.75, y: 0.19,
        nameEn: "Calvarium (preferred with coronal flap)", nameAr: "الـ calvarium — الخيار الجاهز مباشرة",
        desc: "ممتاز لأنه يكون جاهزاً ومكشوفاً فور رفع الـ coronal flap بدون جرح بموقع بعيد.",
        syncKeywords: ["calvarium", "Calvarial bone grafts", "coronal flap"]
      },
      {
        id: "ribs-p", x: 0.75, y: 0.39,
        nameEn: "Ribs", nameAr: "الأضلاع كموقع مانح",
        desc: "أحد المصادر الأربعة لأخذ autogenous bone grafts لإعادة بناء الدعامات.",
        syncKeywords: ["ribs", "Autogenous bone grafts"]
      },
      {
        id: "ilium-p", x: 0.75, y: 0.61,
        nameEn: "Ilium", nameAr: "عظم الحوض كموقع مانح",
        desc: "يُستخدم أحياناً عند الحاجة لحجم أكبر من العظم الذاتي في الكسور الشديدة.",
        syncKeywords: ["ilium"]
      },
      {
        id: "mand-p", x: 0.75, y: 0.83,
        nameEn: "Mandible (intraoral)", nameAr: "الفك السفلي من داخل الفم",
        desc: "المصدر الرابع لأخذ autogenous bone grafts داخل الفم.",
        syncKeywords: ["intraorally from the mandible"]
      }
    ],
    scenarios: [
      {
        labelAr: "تسلسل التثبيت: فوق لجوة",
        stageBadge: "SEQUENCE: NASOFRONTAL → ZYGOMA → MAXILLA",
        duration: 6,
        activePinId: "nf-seq-p",
        cam: { cx: 0.34, cy: 0.48, zoom: 1.24 },
        focus: { x: 0.33, y: 0.46, r: 0.28 },
        defaultVar: 55,
        statusLow: { level: "info", label: "الخطوة 1: nasofrontal area أولاً" },
        statusMid: { level: "ok", label: "الخطوة 2: zygoma fixation" },
        statusHigh: { level: "ok", label: "الخطوة 3: maxillary buttress fixation" },
        pillText: (v) => v < 34 ? "Step 1: Nasofrontal" : v < 67 ? "Step 2: Zygoma" : "Step 3: Maxillary buttress",
        draws: [
          { type: "FlowTrack", pts: [[0.40, 0.33], [0.25, 0.44], [0.35, 0.59]], color: "#7FB5A4", width: 2.8 },
          { type: "ShockRings", x: 0.40, y: 0.33, r: 0.045, color: "#7FB5A4" }
        ],
        visualDesc: "مقاربة coronal مع intraoral مع صفائح مرتبة تدريجياً من الأعلى عند nasofrontal ثم zygoma ثم maxillary buttress.",
        clinicalWhy: "يمكن فهم Le Fort III كمزيج من bilateral Le Fort I/II وzygomatic وNOE fractures.",
        examAr: "التسلسل الإلزامي: nasofrontal first ثم zygoma ثم maxillary buttress.",
        examEn: "The nasofrontal area is fixated first, followed by zygoma fixation"
      },
      {
        labelAr: "المواقع الأربعة لـ autogenous grafts",
        stageBadge: "4 DONOR SITES FOR BONE GRAFTS",
        duration: 6,
        activePinId: "calv-p",
        cam: { cx: 0.68, cy: 0.50, zoom: 1.12 },
        focus: { x: 0.75, y: 0.46, r: 0.32 },
        defaultVar: 85,
        statusLow: { level: "info", label: "Mandible (intraoral)" },
        statusMid: { level: "info", label: "Ribs وIlium" },
        statusHigh: { level: "ok", label: "Calvarium جاهز فوراً مع coronal flap" },
        pillText: (v) => `Autogenous graft readiness · ${Math.round(v)}%`,
        draws: [
          { type: "ShockRings", x: 0.75, y: 0.19, r: 0.055, color: "#7FB5A4" },
          { type: "ShockRings", x: 0.75, y: 0.39, r: 0.04, color: "#A8C5D8" },
          { type: "ShockRings", x: 0.75, y: 0.61, r: 0.04, color: "#A8C5D8" },
          { type: "ShockRings", x: 0.75, y: 0.83, r: 0.036, color: "#A8C5D8" }
        ],
        visualDesc: "العينات العظمية الأربع المرتبة على اليمين تمثل calvarium وribs وilium وintraorally from the mandible.",
        clinicalWhy: "autogenous bone grafts تبقى أفضل خيار لإعادة بناء الدعامات بالكسور الشديدة والتفتت.",
        examAr: "خيار calvarial bone grafts ممتاز لأنه يكون جاهزاً بمجرد رفع الـ coronal flap.",
        examEn: "usually immediately available when a coronal flap has been elevated"
      }
    ]
  },

  /* ==================== p7-t3 ==================== */
  "p7-t3": {
    titleEn: "Palatal Fractures — Incidence & Flap Drawbacks",
    titleAr: "نسبة كسور الـ palate ومخاطر palatal flap الروتيني",
    image: imgPalatePlate,
    imageAlt: "منظر سفلي للـ hard palate مع كسر خط وسطي مثبت بـ titanium miniplate",
    varLabel: "خطر نقص التروية وoral-nasal fistula",
    scaleMm: 80,
    pins: [
      {
        id: "pal-fx-line", x: 0.50, y: 0.34,
        nameEn: "Sagittal palatal fracture (8–13%)", nameAr: "كسر الحنك المرافق لـ Le Fort",
        desc: "نادراً ما يأتي معزولاً وغالباً يدل على وجود Le Fort ويحدث في 8 إلى 13% من حالاتها.",
        syncKeywords: ["Eight to 13%", "Isolated palatal fractures are rare", "sagittal palatal fracture"]
      },
      {
        id: "pal-miniplate", x: 0.50, y: 0.54,
        nameEn: "Routine miniplate NOT indicated", nameAr: "ليش التثبيت الروتيني بعد palatal flap غير مستطب؟",
        desc: "بسبب خطر bony necrosis من mucosal stripping وزيادة خطر oral-nasal fistula.",
        syncKeywords: ["bony necrosis", "mucosal stripping", "oral-nasal fistula"]
      }
    ],
    scenarios: [
      {
        labelAr: "النسبة 8%–13% والتوسع",
        stageBadge: "INCIDENCE: 8% TO 13% OF LE FORT",
        duration: 6,
        activePinId: "pal-fx-line",
        cam: { cx: 0.5, cy: 0.45, zoom: 1.08 },
        focus: { x: 0.5, y: 0.36, r: 0.28 },
        defaultVar: 45,
        statusLow: { level: "info", label: "كسر الحنك المعزول نادر" },
        statusMid: { level: "warn", label: "8 إلى 13% من كسور Le Fort" },
        statusHigh: { level: "warn", label: "يساهم بـ malocclusion وlower midface widening" },
        pillText: (v) => `Widening severity · ${Math.round(v)}%`,
        draws: [
          { type: "FlowTrack", pts: [[0.46, 0.48], [0.30, 0.48]], color: "#D8896C", width: 2.5 },
          { type: "FlowTrack", pts: [[0.54, 0.48], [0.70, 0.48]], color: "#D8896C", width: 2.5 }
        ],
        visualDesc: "خط الكسر في سقف الحنك يسهم في سوء الإطباق وتوسع عرض أسفل منتصف الوجه.",
        clinicalWhy: "وجود sagittal palatal fracture عادة مؤشر مباشر لوجود كسر Le Fort مرافق.",
        examAr: "النسبة هي 8% to 13% من كسور Le Fort وتؤدي لـ malocclusion وlower midface widening.",
        examEn: "Eight to 13% of Le Fort fractures are complicated by concomitant palatal fractures"
      },
      {
        labelAr: "مخاطر رفع palatal flap",
        stageBadge: "NOT ROUTINELY INDICATED",
        duration: 6,
        activePinId: "pal-miniplate",
        cam: { cx: 0.5, cy: 0.54, zoom: 1.24 },
        focus: { x: 0.5, y: 0.54, r: 0.22 },
        defaultVar: 86,
        statusLow: { level: "info", label: "حفاظ على الغشاء المخاطي" },
        statusMid: { level: "warn", label: "خطر bony necrosis مع vestibular incision" },
        statusHigh: { level: "warn", label: "زيادة كبيرة بخطر oral-nasal fistula" },
        pillText: (v) => `Vascular / fistula risk · ${Math.round(v)}%`,
        draws: [
          { type: "ShockRings", x: 0.50, y: 0.54, r: 0.06, color: "#D8896C" }
        ],
        visualDesc: "صفيحة titanium موضوعة بعد كشف مباشر فوق خط الكسر بالحنك الصلب.",
        clinicalWhy: "الـ mucosal stripping يضعف الدم مسبباً bony necrosis (خاصة مع maxillary vestibular incision) ويرفع احتمال oral-nasal fistula.",
        examAr: "السببان لمنع الاستخدام الروتيني هما: bony necrosis وoral-nasal fistula.",
        examEn: "substantial increase in the likelihood of an oral-nasal fistula"
      }
    ]
  },

  /* ==================== p8-t1 ==================== */
  "p8-t1": {
    titleEn: "Occlusal Splints & Transmucosal Miniplate Fixation",
    titleAr: "الجبائر الإطباقية والتثبيت عبر الغشاء المخاطي",
    image: imgSplint,
    imageAlt: "قالب جبسي للفك العلوي مع occlusal splint شفافة لإرجاع عرض الحنك والإطباق",
    varLabel: "خطوات تجهيز الـ occlusal splint",
    scaleMm: 85,
    pins: [
      {
        id: "model-cast", x: 0.50, y: 0.63,
        nameEn: "Preoperative impressions & dental models", nameAr: "الطبعات والقوالب الجبسية",
        desc: "تؤخذ طبعات قبل العملية وتُصب dental models تمهيداً لإجراء model surgery.",
        syncKeywords: ["Preoperative impressions", "dental models", "model surgery"]
      },
      {
        id: "clear-splint", x: 0.50, y: 0.25,
        nameEn: "Clear occlusal splint", nameAr: "الجبيرة الإطباقية الشفافة",
        desc: "تُصنع بعد model surgery لإعادة ضبط الإطباق وتقليل كسور الـ palate بأمان.",
        syncKeywords: ["Occlusal splints", "reestablish the occlusion"]
      },
      {
        id: "transmuc-p", x: 0.50, y: 0.44,
        nameEn: "Transmucosal fixation by miniplates", nameAr: "تثبيت مباشرة عبر الغشاء المخاطي",
        desc: "طريقة لكسور palatal vault تقلل خطر vascular compromise بدون رفع شريحة واسعة.",
        syncKeywords: ["transmucosal fixation by miniplates", "vascular compromise"]
      }
    ],
    scenarios: [
      {
        labelAr: "الخطوات الأربع لصنع الجبيرة",
        stageBadge: "4-STEP SPLINT FABRICATION",
        duration: 6,
        activePinId: "model-cast",
        cam: { cx: 0.5, cy: 0.48, zoom: 1.08 },
        focus: { x: 0.5, y: 0.44, r: 0.3 },
        defaultVar: 50,
        statusLow: { level: "info", label: "1. Preoperative impressions" },
        statusMid: { level: "info", label: "2. Dental models · 3. Model surgery" },
        statusHigh: { level: "ok", label: "4. Splint fabricated لإرجاع الإطباق" },
        pillText: (v) => v < 26 ? "1. Impressions" : v < 52 ? "2. Dental models" : v < 78 ? "3. Model surgery" : "4. Splint fabricated",
        draws: [
          { type: "FlowTrack", pts: [[0.50, 0.63], [0.50, 0.26]], color: "#7FB5A4", width: 2.6 }
        ],
        visualDesc: "القالب الجبسي بالأسفل والجبيرة الإطباقية الشفافة الجاهزة فوقه لإرجاع القوس السليمة.",
        clinicalWhy: "الـ occlusal splints مفيدة جداً بإرجاع كسور الـ palate مع الحفاظ على تروية الغشاء المخاطي.",
        examAr: "الترتيب: impressions → dental models → model surgery → splint fabricated.",
        examEn: "Preoperative impressions are taken and dental models are fabricated"
      },
      {
        labelAr: "transmucosal fixation الآمنة",
        stageBadge: "TRANSMUCOSAL: PRESERVE BLOOD SUPPLY",
        duration: 6,
        activePinId: "transmuc-p",
        cam: { cx: 0.5, cy: 0.38, zoom: 1.18 },
        focus: { x: 0.5, y: 0.34, r: 0.24 },
        defaultVar: 90,
        statusLow: { level: "warn", label: "تسليخ الغشاء يضعف التروية" },
        statusMid: { level: "ok", label: "تثبيت مباشرة عبر الغشاء المخاطي" },
        statusHigh: { level: "ok", label: "تقليل خطر vascular compromise" },
        pillText: (v) => `Vascular preservation · ${Math.round(v)}%`,
        draws: [
          { type: "ShockRings", x: 0.50, y: 0.44, r: 0.055, color: "#7FB5A4" }
        ],
        visualDesc: "الجبيرة تحفظ عرض القوس بينما تُثبّت الصفائح عبر الغشاء لكسور palatal vault.",
        clinicalWhy: "transmucosal fixation by miniplates لكسور قبة الحنك تقلل خطر vascular compromise.",
        examAr: "الهدف الأساسي من transmucosal fixation هو تقليل خطر vascular compromise.",
        examEn: "thus decreasing the risk of vascular compromise"
      }
    ]
  }
};
