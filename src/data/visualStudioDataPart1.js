// Part 1 of 2 — Topics p1-t1 through p4-t3 (10 unique 16:9 images, zero hallucination, verbatim syncKeywords)

const imgButtresses = new URL("../assets/images/topic_p1t1_buttress_system_1798674992398.jpg", import.meta.url).href;
const imgBlood = new URL("../assets/images/studio_blood_supply_midface_1798609561490.jpg", import.meta.url).href;
const imgMidfaceBones = new URL("../assets/images/topic_p2t1_midface_bones_1798619038633.jpg", import.meta.url).href;
const imgLefort = new URL("../assets/images/topic_p2t2_lefort1_and_2_1798674993186.jpg", import.meta.url).href;
const imgLf2Lf3 = new URL("../assets/images/topic_p3t1_lf2_lf3_disjunction_1798619039526.jpg", import.meta.url).href;
const imgPalate = new URL("../assets/images/topic_p3t2_hendrickson_palate_1798674993961.jpg", import.meta.url).href;
const imgClinExam = new URL("../assets/images/topic_p3t3_clinical_exam_palpation_1798619040369.jpg", import.meta.url).href;
const imgEyeCompare = new URL("../assets/images/studio_eye_pupil_compare_1798609991297.jpg", import.meta.url).href;
const imgGlobe = new URL("../assets/images/studio_eye_globe_signs_1798609561395.jpg", import.meta.url).href;
const imgOpenBite = new URL("../assets/images/topic_p4t2_lf1_lf2_clinical_1798674994860.jpg", import.meta.url).href;
const imgLf3Clin = new URL("../assets/images/topic_p4t3_lf3_clinical_mobility_1798619041647.jpg", import.meta.url).href;

export const VISUAL_STUDIO_PART_1 = {
  /* ==================== p1-t1 ==================== */
  "p1-t1": {
    titleEn: "Midfacial Architecture & Buttress System",
    titleAr: "هيكل منتصف الوجه ونظام الـ buttresses العظمية",
    image: imgButtresses,
    imageAlt: "جمجمة ثلاثية الأبعاد نصف شفافة توضح الدعامات العمودية والأفقية والتجاويف الهوائية والـ sutures في منتصف الوجه",
    varLabel: "شدة انتقال قوى المضغ والضغط",
    scaleMm: 165,
    pins: [
      {
        id: "nm-buttress", x: 0.58, y: 0.52,
        nameEn: "Nasomaxillary buttress", nameAr: "الدعامة الأنفية الفكية",
        desc: "تنطلق من frontal process of the maxilla للأعلى وتسند الجانب الإنسي من منتصف الوجه.",
        syncKeywords: ["nasomaxillary", "frontal process of the maxilla"]
      },
      {
        id: "zm-buttress", x: 0.47, y: 0.62,
        nameEn: "Zygomatico-maxillary buttress", nameAr: "الدعامة الجانبية للفك",
        desc: "تتشكل من zygomatico-alveolar crest وجسم وfrontal process الخاص بعظم zygoma.",
        syncKeywords: ["zygomatico-maxillary", "zygomatico-alveolar crest"]
      },
      {
        id: "pm-buttress", x: 0.41, y: 0.63,
        nameEn: "Pterygo-maxillary buttress", nameAr: "الدعامة الخلفية العميقة",
        desc: "تقع بالخلف من التقاء maxilla مع pterygoid process التابع لعظم sphenoid.",
        syncKeywords: ["pterygo-maxillary", "pterygoid process"]
      },
      {
        id: "zyg-arch", x: 0.37, y: 0.54,
        nameEn: "Zygomatic arch (sagittal)", nameAr: "القوس الجانبية الـ sagittal",
        desc: "تمثل المكون الـ sagittal الجانبي بينما مركز منتصف الوجه يفتقر إلى sagittal buttress قوية.",
        syncKeywords: ["zygomatic arches", "sagittal buttress"]
      },
      {
        id: "orbit-cav", x: 0.48, y: 0.43,
        nameEn: "Orbit cavity", nameAr: "تجويف المحجر",
        desc: "الـ orbits هي الاستثناء الوحيد بين تجاويف منتصف الوجه لأنها غير مملوءة بالهواء.",
        syncKeywords: ["orbits", "labyrinth of air containing cavities"]
      }
    ],
    scenarios: [
      {
        labelAr: "الـ sutures والإسناد",
        stageBadge: "SUTURES & SUPPORT",
        duration: 6,
        activePinId: "orbit-cav",
        cam: { cx: 0.52, cy: 0.48, zoom: 1.06 },
        focus: { x: 0.53, y: 0.48, r: 0.30 },
        defaultVar: 42,
        statusLow: { level: "info", label: "إسناد علوي هادئ من الجمجمة" },
        statusMid: { level: "ok", label: "ارتباط متماسك عبر sutures" },
        statusHigh: { level: "warn", label: "ضغط متزايد على thin bony lamellae" },
        pillText: (v) => `Sutures & bone lamellae · ${Math.round(v)}%`,
        draws: [
          { type: "FixedGuide", x1: 0.39, y1: 0.28, x2: 0.65, y2: 0.28, dashed: true, color: "#A8C5D8" },
          { type: "FlowTrack", pts: [[0.56, 0.72], [0.58, 0.36]], color: "#F2F2F0", width: 2.2 }
        ],
        visualDesc: "مجموعة عظام أغلبها مزدوجة يمين ويسار مرتبطة بـ sutures وتستند من فوق وورا بعظام frontal وsphenoid وtemporal.",
        clinicalWhy: "التجاويف المملوءة بالهواء ما عدا الـ orbits محاطة بـ thin bony lamellae حوافها سميكة تشكل pillars وstays.",
        examAr: "منتصف الوجه يشبه متاهة تجاويف هوائية ما عدا الـ orbits وتستند من الأسفل بالـ mandible عبر تلامس الأسنان.",
        examEn: "labyrinth of air containing cavities, apart from the orbits"
      },
      {
        labelAr: "الدعامات العمودية الثلاث",
        stageBadge: "VERTICAL BUTTRESSES",
        duration: 6,
        activePinId: "zm-buttress",
        cam: { cx: 0.50, cy: 0.56, zoom: 1.22 },
        focus: { x: 0.51, y: 0.57, r: 0.24 },
        defaultVar: 68,
        statusLow: { level: "info", label: "حمل مضغ منخفض" },
        statusMid: { level: "ok", label: "توزيع عمودي متوازن نحو قاعدة الجمجمة" },
        statusHigh: { level: "warn", label: "تركز قوى مضغ عالية على الأعمدة" },
        pillText: (v) => `Vertical load transfer · ${Math.round(v)}%`,
        draws: [
          { type: "FlowTrack", pts: [[0.60, 0.73], [0.59, 0.35]], color: "#F2F2F0", width: 2.5 },
          { type: "FlowTrack", pts: [[0.52, 0.73], [0.47, 0.50]], color: "#A8C5D8", width: 2.5 },
          { type: "FlowTrack", pts: [[0.44, 0.72], [0.41, 0.52]], color: "#D8896C", width: 2.2 }
        ],
        visualDesc: "المسارات الثلاثة الصاعدة على الجزء نصف الشفاف تمثل nasomaxillary وzygomatico-maxillary وpterygo-maxillary buttresses المزدوجة.",
        clinicalWhy: "تطورت الدعامات العمودية للتكيف مع masticatory forces ونقلها من الأسنان إلى skull base.",
        examAr: "الدعامات العمودية ثلاث أزواج تنقل قوى المضغ نحو قاعدة الجمجمة.",
        examEn: "adaptation to masticatory forces transmitted to the skull base"
      },
      {
        labelAr: "ضعف المحور الوسطي",
        stageBadge: "WEAK CENTRAL SAGITTAL",
        duration: 6,
        activePinId: "zyg-arch",
        cam: { cx: 0.50, cy: 0.50, zoom: 1.18 },
        focus: { x: 0.59, y: 0.42, r: 0.22 },
        defaultVar: 80,
        statusLow: { level: "ok", label: "قوة أمامية خلفية محدودة" },
        statusMid: { level: "info", label: "المساند الجانبية هي الأثبت" },
        statusHigh: { level: "warn", label: "المركز الوسطي يفتقر لدعامة sagittal قوية" },
        pillText: (v) => `Sagittal weakness · ${Math.round(v)}%`,
        draws: [
          { type: "ShockRings", x: 0.59, y: 0.35, r: 0.05, color: "#D8896C" },
          { type: "FixedGuide", x1: 0.36, y1: 0.54, x2: 0.64, y2: 0.54, dashed: false, color: "#A8C5D8" }
        ],
        visualDesc: "الجزء الوسطي الشفاف يُظهر غياب عمود عظمي أمامي خلفي صلب بينما الـ zygomatic arches بالجانبين تمثل الدعامة الـ sagittal.",
        clinicalWhy: "تقتصر الـ sagittal buttresses على zygomatic arches بالجانبين لذلك وسط منتصف الوجه أضعف اتجاهياً.",
        examAr: "مركز منتصف الوجه يفتقر إلى strong sagittal buttress والـ zygomatic arches تمثل الدعامة الـ sagittal.",
        examEn: "while the central part of the midface lacks a strong sagittal buttress"
      }
    ]
  },

  /* ==================== p1-t2 ==================== */
  "p1-t2": {
    titleEn: "Buttress Reconstruction & Midface Blood Supply",
    titleAr: "إعادة بناء الـ buttresses وتروية منتصف الوجه",
    image: imgBlood,
    imageAlt: "شبكة شعيرات دموية دقيقة على سطح عظم الـ maxilla",
    varLabel: "كثافة التروية الدموية السطحية",
    scaleMm: 110,
    pins: [
      {
        id: "capillary-net", x: 0.48, y: 0.56,
        nameEn: "Rich surface blood supply", nameAr: "تروية دموية سطحية ممتازة",
        desc: "نسبة حجم العظم الصغير إلى مساحة سطحه الكبيرة تنطي تروية ممتازة رغم غياب large nutritive vessels.",
        syncKeywords: ["small bone volume", "large surface area", "excellent blood supply"]
      },
      {
        id: "screw-zone", x: 0.34, y: 0.48,
        nameEn: "Robust buttress bone", nameAr: "عظم دعامة متين للبراغي",
        desc: "الـ buttresses قوية وسميكة كفاية لتسمح بدخول البراغي وثبات osteo-synthetic devices بأمان.",
        syncKeywords: ["robust-enough bony structures", "secure insertion of screws"]
      },
      {
        id: "post-exception", x: 0.69, y: 0.58,
        nameEn: "Deep posterior exceptions", nameAr: "الاستثناءات الخلفية غير القابلة للوصول",
        desc: "pterygo-maxillary buttresses وsphenoid greater wings غير ممكن الوصول إلهم جراحياً.",
        syncKeywords: ["pterygo-maxillary buttresses", "sphenoid greater wings", "not surgically accessible"]
      }
    ],
    scenarios: [
      {
        labelAr: "الهدف الجراحي وتثبيت البراغي",
        stageBadge: "OBJECTIVE: RECONSTRUCT BUTTRESSES",
        duration: 6,
        activePinId: "screw-zone",
        cam: { cx: 0.46, cy: 0.5, zoom: 1.08 },
        focus: { x: 0.36, y: 0.48, r: 0.24 },
        defaultVar: 55,
        statusLow: { level: "warn", label: "عظم رقيق غير مناسب للبرغي" },
        statusMid: { level: "ok", label: "عظم الدعامة يثبت البراغي بأمان" },
        statusHigh: { level: "ok", label: "ثبات عالي على الـ buttress" },
        pillText: (v) => `Screw stability · ${Math.round(v)}%`,
        draws: [
          { type: "ShockRings", x: 0.34, y: 0.48, r: 0.045, color: "#7FB5A4" },
          { type: "FixedGuide", x1: 0.28, y1: 0.62, x2: 0.41, y2: 0.36, dashed: false, color: "#A8C5D8" }
        ],
        visualDesc: "مناطق عظمية بارزة ومتينة تتحمل شد البراغي عند استخدام osteo-synthetic devices.",
        clinicalWhy: "الهدف الرئيسي هو إعادة بناء هذه الدعامات لأنها التراكيب الوحيدة المتينة لتثبيت البراغي بأمان.",
        examAr: "الاستثناءان غير القابلين للوصول جراحياً هما pterygo-maxillary buttresses وsphenoid greater wings.",
        examEn: "not surgically accessible"
      },
      {
        labelAr: "معادلة الدم والالتئام",
        stageBadge: "EXCELLENT BLOOD SUPPLY",
        duration: 6,
        activePinId: "capillary-net",
        cam: { cx: 0.5, cy: 0.54, zoom: 1.18 },
        focus: { x: 0.49, y: 0.56, r: 0.25 },
        defaultVar: 82,
        statusLow: { level: "warn", label: "نقص تروية يبطئ التجدد" },
        statusMid: { level: "info", label: "انتشار شعيري متوازن" },
        statusHigh: { level: "ok", label: "التئام سريع ومقاومة للـ infection" },
        pillText: (v) => `Surface perfusion · ${Math.round(v)}%`,
        draws: [
          { type: "FlowTrack", pts: [[0.38, 0.62], [0.49, 0.50], [0.60, 0.44]], color: "#D8896C", width: 2.2 },
          { type: "FlowTrack", pts: [[0.56, 0.66], [0.47, 0.54]], color: "#7FB5A4", width: 2.0 }
        ],
        visualDesc: "أوعية سطحية دقيقة متفرعة تغطي مساحة كبيرة من سطح عظم الـ maxilla الصغير.",
        clinicalWhy: "نسبة الحجم الصغير لمساحة السطح الكبيرة تنطي تروية ممتازة بدون large nutritive vessels فتسرّع الالتئام وتقاوم الالتهاب.",
        examAr: "كسور منتصف الوجه تلتئم وتتجدد بسرعة وبشكل جيد وتكون مقاومة للـ infection.",
        examEn: "heal and remodel fast and well and are resistant to infection"
      }
    ]
  },

  /* ==================== p2-t1 ==================== */
  "p2-t1": {
    titleEn: "Healing Delay & Bones of the Midfacial Skeleton",
    titleAr: "مضاعفات التأخير وقائمة عظام منتصف الوجه",
    image: imgMidfaceBones,
    imageAlt: "تشريح مفصل منفصل يوضح جميع عظام منتصف الوجه العشرة",
    varLabel: "التأخير الزمني عن موعد العلاج",
    scaleMm: 195,
    pins: [
      {
        id: "maxillae-p", x: 0.34, y: 0.68,
        nameEn: "Two maxillae", nameAr: "عظمتا الفك العلوي",
        desc: "زوج عظمي مركزي يحمل الأسنان العلوية ويشكل القاعدة الأساسية لمنتصف الوجه.",
        syncKeywords: ["Two maxillae"]
      },
      {
        id: "zygoma-p", x: 0.21, y: 0.38,
        nameEn: "Two zygomatic bones & temporal processes", nameAr: "عظمتا الخد وzygomatic processes",
        desc: "يشمل زوج zygomatic bones وزوج zygomatic processes of the temporal bones على الجانبين.",
        syncKeywords: ["Two zygomatic bones", "Two zygomatic processes of the temporal bones"]
      },
      {
        id: "nasal-lacrimal", x: 0.49, y: 0.24,
        nameEn: "Two nasal & two lacrimal bones", nameAr: "عظام الأنف وlacrimal bones",
        desc: "زوج nasal bones بالمنتصف العلوي وزوج lacrimal bones على الجدار الداخلي للمحجر.",
        syncKeywords: ["Two nasal bones", "Two lacrimal bones"]
      },
      {
        id: "vomer-ethmoid", x: 0.50, y: 0.44,
        nameEn: "The vomer & ethmoid (+ attached conchae)", nameAr: "الـ vomer والـ ethmoid المفردان",
        desc: "العظام المفردة المركزية بالمنتصف مع الـ attached conchae وtwo inferior conchae على الجانبين.",
        syncKeywords: ["The vomer", "The ethmoid and its attached conchae", "Two inferior conchae"]
      },
      {
        id: "palatine-pterygoid", x: 0.57, y: 0.72,
        nameEn: "Two palatine bones & pterygoid plates", nameAr: "عظمتا الـ palatine وpterygoid plates",
        desc: "زوج palatine bones خلف الحنك وصفائح pterygoid plates of the sphenoid بالخلف.",
        syncKeywords: ["Two palatine bones", "The pterygoid plates of the sphenoid"]
      }
    ],
    scenarios: [
      {
        labelAr: "الوجه الآخر للالتئام السريع",
        stageBadge: "HEALING DELAY EFFECT",
        duration: 6,
        activePinId: "maxillae-p",
        cam: { cx: 0.5, cy: 0.5, zoom: 1.04 },
        focus: { x: 0.5, y: 0.5, r: 0.36 },
        defaultVar: 74,
        statusLow: { level: "ok", label: "تدخل مبكر قبل تصلب الكسر" },
        statusMid: { level: "info", label: "بداية التحام عظمي سريع" },
        statusHigh: { level: "warn", label: "التأخير يعقّد إدارة وعلاج الكسر" },
        pillText: (v) => `Delay risk · ${Math.round(v)}%`,
        draws: [
          { type: "ShockRings", x: 0.34, y: 0.68, r: 0.05, color: "#D8896C" },
          { type: "ShockRings", x: 0.66, y: 0.68, r: 0.05, color: "#D8896C" }
        ],
        visualDesc: "نفس القدرة الفريدة على الالتئام السريع ممكن تصعّب إرجاع العظام إذا تأخر العلاج.",
        clinicalWhy: "التئام عظام منتصف الوجه السريع يخلي القطع تتماسك بسرعة بموضع خاطئ إذا ما تعالجت بالوقت المناسب.",
        examAr: "قدرة الالتئام الفريدة نفسها تعقّد إدارة الكسور إذا صار delay in treatment.",
        examEn: "complicate the management of fractures if there is a delay in treatment"
      },
      {
        labelAr: "الأزواج الجانبية والوسطية",
        stageBadge: "PAIRED MIDFACIAL BONES",
        duration: 6,
        activePinId: "zygoma-p",
        cam: { cx: 0.44, cy: 0.45, zoom: 1.08 },
        focus: { x: 0.25, y: 0.38, r: 0.24 },
        defaultVar: 50,
        statusLow: { level: "info", label: "العظام الخارجية فقط" },
        statusMid: { level: "ok", label: "مكونات منتصف الوجه المزدوجة" },
        statusHigh: { level: "ok", label: "تكامل الهيكل الجانبي" },
        pillText: (v) => `Paired architecture · ${Math.round(v)}%`,
        draws: [
          { type: "FixedGuide", x1: 0.20, y1: 0.38, x2: 0.80, y2: 0.38, dashed: true, color: "#A8C5D8" }
        ],
        visualDesc: "توزيع العظام الزوجية يمين ويسار: maxillae وzygomatic bones وtemporal processes وnasal وlacrimal وpalatine وinferior conchae.",
        clinicalWhy: "يتألف هيكل منتصف الوجه من 10 مجموعات عظمية أغلبها زوجية يمين ويسار.",
        examAr: "احفظ الـ 10 بنود بالمحاضرة كما وردت مع التمييز بين الزوجية والمفردة.",
        examEn: "The various bones that make up the midfacial skeleton"
      },
      {
        labelAr: "العظام المفردة وpterygoid plates",
        stageBadge: "MIDLINE UNPAIRED & POSTERIOR",
        duration: 6,
        activePinId: "vomer-ethmoid",
        cam: { cx: 0.5, cy: 0.5, zoom: 1.24 },
        focus: { x: 0.5, y: 0.48, r: 0.2 },
        defaultVar: 60,
        statusLow: { level: "info", label: "مستوى الـ vomer" },
        statusMid: { level: "ok", label: "vomer وethmoid مفردان بالمركز" },
        statusHigh: { level: "info", label: "خلفاً: pterygoid plates of sphenoid" },
        pillText: (v) => `Midline & posterior · ${Math.round(v)}%`,
        draws: [
          { type: "FixedGuide", x1: 0.50, y1: 0.16, x2: 0.50, y2: 0.78, dashed: true, color: "#D8896C" }
        ],
        visualDesc: "بالمركز الدقيق يتوضع ethmoid ويا الـ attached conchae وتحته vomer وبعمق الخلف pterygoid plates of the sphenoid.",
        clinicalWhy: "الـ vomer والـ ethmoid هما المكونان المفردان الأساسيان في محور منتصف الوجه.",
        examAr: "الـ vomer والـ ethmoid مع الـ attached conchae مفردان بالمركز.",
        examEn: "The vomer The ethmoid and its attached conchae"
      }
    ]
  },

  /* ==================== p2-t2 ==================== */
  "p2-t2": {
    titleEn: "Le Fort Classification (1901), Le Fort I & Start of II",
    titleAr: "تصنيف Le Fort سنة 1901 وكسر Le Fort I وبداية II",
    image: imgLefort,
    imageAlt: "جمجمة ثلاثية الأبعاد تطفو بخلفية داكنة توضح خط كسر Le Fort I الأفقي فوك جذور الأسنان وخط Le Fort II الهرمي الصاعد",
    varLabel: "طاقة الصدمة الأمامية المطبّقة",
    scaleMm: 185,
    pins: [
      {
        id: "lf1-line", x: 0.43, y: 0.59,
        nameEn: "Le Fort I horizontal line", nameAr: "خط Le Fort I الأفقي",
        desc: "يمر فوك apices of the maxillary teeth من pyriform aperture كدام إلى pterygoid plates ورا.",
        syncKeywords: ["horizontal fracture", "apices of the maxillary teeth", "pyriform aperture"]
      },
      {
        id: "lf-ptery", x: 0.55, y: 0.59,
        nameEn: "Pterygoid plates junction", nameAr: "الوصول الخلفي إلى pterygoid plates",
        desc: "تمتد كسور Le Fort I وII نحو الخلف لتصل إلى pterygoid plates.",
        syncKeywords: ["pterygoid plates posteriorly", "pterygoid plates"]
      },
      {
        id: "lf2-start", x: 0.43, y: 0.35,
        nameEn: "Le Fort II pyramidal start", nameAr: "بداية كسر Le Fort II الهرمي",
        desc: "يفصل منتصف الوجه المركزي عن cranial base مبتدئاً من pterygoid plates.",
        syncKeywords: ["pyramidal fracture", "central midface", "cranial base"]
      }
    ],
    scenarios: [
      {
        labelAr: "تجارب 1901 مقابل اليوم",
        stageBadge: "LE FORT 1901 VS HIGH-ENERGY",
        duration: 6,
        activePinId: "lf-ptery",
        cam: { cx: 0.46, cy: 0.46, zoom: 1.04 },
        focus: { x: 0.44, y: 0.48, r: 0.28 },
        defaultVar: 35,
        statusLow: { level: "ok", label: "صدمات غير حادة 1901 (wooden clubs / vises)" },
        statusMid: { level: "info", label: "خطوط أقل مقاومة كلاسيكية" },
        statusHigh: { level: "warn", label: "حوادث طاقة عالية (gunshots / RTA) تختلف" },
        pillText: (v) => `Impact energy · ${Math.round(v)}%`,
        draws: [
          { type: "FlowTrack", pts: [[0.18, 0.55], [0.36, 0.57]], color: "#D8896C", width: 2.8 }
        ],
        visualDesc: "القوة الأمامية الخارجية على جماجم الموتى سنة 1901 أنتجت ثلاث خطوط أقل مقاومة ظاهرة مباشرة على العظم.",
        clinicalWhy: "الأسلحة النارية وحوادث السير السريعة اليوم تسوي أنماط كسور تختلف هواي عن ضربات wooden clubs وlarge vises.",
        examAr: "تصنيف Le Fort نُشر سنة 1901 بناءً على blunt trauma لكن الإصابات الحديثة عالية الطاقة تختلف عنه.",
        examEn: "first published in 1901"
      },
      {
        labelAr: "كسر Le Fort I الأفقي",
        stageBadge: "LE FORT I: PALATE SEPARATION",
        duration: 6,
        activePinId: "lf1-line",
        cam: { cx: 0.42, cy: 0.60, zoom: 1.28 },
        focus: { x: 0.43, y: 0.59, r: 0.22 },
        defaultVar: 60,
        statusLow: { level: "info", label: "خط كسر فوك الجذور" },
        statusMid: { level: "warn", label: "انفصال الـ palate عن باقي الـ maxilla" },
        statusHigh: { level: "warn", label: "يمتد لجدران sinus وpterygoid plates" },
        pillText: (v) => `Le Fort I separation · ${Math.round(v)}%`,
        draws: [
          { type: "FlowTrack", pts: [[0.33, 0.58], [0.55, 0.59]], color: "#D8896C", width: 3.0 },
          { type: "FixedGuide", x1: 0.30, y1: 0.59, x2: 0.30, y2: 0.72, dashed: true, color: "#F2F2F0" }
        ],
        visualDesc: "الشق الأفقي الحاد يعبر pyriform aperture كدام فوك قمم الجذور وجدار الجيب وصولاً للـ pterygoid plates.",
        clinicalWhy: "بأبسط عبارة كسر Le Fort I هو انفصال الـ palate عن بقية الـ maxilla.",
        examAr: "الخط يقع فوك قمم جذور الأسنان العلوية ويفصل الحنك عن باقي الفك العلوي.",
        examEn: "separation of the palate from the rest of the maxilla"
      },
      {
        labelAr: "بداية Le Fort II الهرمي",
        stageBadge: "LE FORT II: PYRAMIDAL",
        duration: 6,
        activePinId: "lf2-start",
        cam: { cx: 0.45, cy: 0.40, zoom: 1.22 },
        focus: { x: 0.44, y: 0.38, r: 0.24 },
        defaultVar: 78,
        statusLow: { level: "info", label: "مستوى مركزي" },
        statusMid: { level: "warn", label: "فصل منتصف الوجه عن cranial base" },
        statusHigh: { level: "warn", label: "يمتد من pterygoid plates للأعلى" },
        pillText: (v) => `Pyramidal fracture · ${Math.round(v)}%`,
        draws: [
          { type: "FlowTrack", pts: [[0.55, 0.59], [0.46, 0.42], [0.39, 0.22]], color: "#A8C5D8", width: 2.8 }
        ],
        visualDesc: "المسار الهرمي المائل يصعد من الخلف عند pterygoid plates مروراً بالحافة السفلية للمحجر وحتى جسر الأنف.",
        clinicalWhy: "كسر هرمي يفصل الجزء المركزي من منتصف الوجه عن قاعدة الجمجمة.",
        examAr: "يبدأ مسار Le Fort II من pterygoid plates صعوداً نحو الوسط.",
        examEn: "pyramidal fracture that involves separation of the central midface"
      }
    ]
  },

  /* ==================== p3-t1 ==================== */
  "p3-t1": {
    titleEn: "Le Fort II Completion & Le Fort III Disjunction",
    titleAr: "تتمة كسر Le Fort II وكسر Le Fort III الكامل",
    image: imgLf2Lf3,
    imageAlt: "جمجمتان جنباً إلى جنب توضحان كسر Le Fort II الهرمي يساراً وكسر Le Fort III الكامل يميناً",
    varLabel: "نسبة الانتقال من II إلى III الكامل",
    scaleMm: 220,
    pins: [
      {
        id: "lf2-zyg-intact", x: 0.24, y: 0.46,
        nameEn: "Intact zygoma & lateral orbit (LF II)", nameAr: "بقاء الـ zygoma والمحجر الجانبي سليمين",
        desc: "في كسر Le Fort II تبقى عظمتا zygomas والجهات الجانبية للـ orbits سليمة تماماً.",
        syncKeywords: ["zygomas and lateral aspects of the orbits are intact"]
      },
      {
        id: "lf2-naso", x: 0.35, y: 0.34,
        nameEn: "Nasofrontal suture (LF II)", nameAr: "الوصول لـ nasofrontal suture",
        desc: "يكتمل مسار Le Fort II من zygomaticomaxillary suture عبر infraorbital rims إلى nasofrontal suture.",
        syncKeywords: ["zygomaticomaxillary suture", "infraorbital rims", "nasofrontal suture"]
      },
      {
        id: "lf3-zf", x: 0.72, y: 0.36,
        nameEn: "Zygomaticofrontal suture (LF III)", nameAr: "انفصال zygomaticofrontal suture",
        desc: "في Le Fort III يعبر الخط nasofrontal وجدران المحجر والـ zygomaticofrontal sutures.",
        syncKeywords: ["zygomaticofrontal sutures", "medial and lateral orbital walls"]
      },
      {
        id: "lf3-arch", x: 0.79, y: 0.42,
        nameEn: "Zygomatic arch & craniofacial disjunction", nameAr: "القوس الجانبية والانفصال الكامل",
        desc: "يمتد جانبياً عبر zygomatic arches وخلفياً عبر pterygoid plates مسبباً full craniofacial disjunction.",
        syncKeywords: ["full craniofacial disjunction", "zygomatic arches"]
      }
    ],
    scenarios: [
      {
        labelAr: "تتمة Le Fort II",
        stageBadge: "LE FORT II: INTACT ZYGOMAS",
        duration: 6,
        activePinId: "lf2-zyg-intact",
        cam: { cx: 0.3, cy: 0.48, zoom: 1.24 },
        focus: { x: 0.28, y: 0.44, r: 0.22 },
        defaultVar: 30,
        statusLow: { level: "ok", label: "الـ zygomas والجهات الجانبية سليمة" },
        statusMid: { level: "warn", label: "مرتبط بإصابات داخل الجمجمة" },
        statusHigh: { level: "warn", label: "زيادة نسبة الوفيات في Le Fort II" },
        pillText: (v) => `LF II severity · ${Math.round(v)}%`,
        draws: [
          { type: "FlowTrack", pts: [[0.28, 0.56], [0.31, 0.42], [0.35, 0.34]], color: "#D8896C", width: 2.6 },
          { type: "ShockRings", x: 0.24, y: 0.46, r: 0.045, color: "#7FB5A4" }
        ],
        visualDesc: "الجمجمة اليسرى تبرز الخط الأحمر الهرمي عبر الحافة السفلية وجسر الأنف بينما الـ zygoma الجانبية سليمة.",
        clinicalWhy: "كسور Le Fort II تشير لإصابة أشد وترتبط بشكل ملحوظ بإصابات داخل الدماغ وزيادة نسبة الوفاة.",
        examAr: "الـ zygoma والجهة الجانبية للـ orbit تبقى سليمة في Le Fort II.",
        examEn: "zygomas and lateral aspects of the orbits are intact"
      },
      {
        labelAr: "Le Fort III الكامل",
        stageBadge: "FULL CRANIOFACIAL DISJUNCTION",
        duration: 6,
        activePinId: "lf3-zf",
        cam: { cx: 0.72, cy: 0.46, zoom: 1.24 },
        focus: { x: 0.72, y: 0.4, r: 0.24 },
        defaultVar: 85,
        statusLow: { level: "info", label: "النوع النقي يمثل حوالي 9% فقط" },
        statusMid: { level: "warn", label: "الغالبية مزيج مع LF I وII وZMC وNOE" },
        statusHigh: { level: "warn", label: "انفصال كامل للوجه عن قاعدة الجمجمة" },
        pillText: (v) => `Pure LF III ≈ 9% · ${Math.round(v)}%`,
        draws: [
          { type: "FlowTrack", pts: [[0.62, 0.35], [0.71, 0.38], [0.80, 0.40]], color: "#D8896C", width: 2.8 },
          { type: "FixedGuide", x1: 0.62, y1: 0.48, x2: 0.80, y2: 0.48, dashed: true, color: "#F2F2F0" }
        ],
        visualDesc: "الجمجمة اليمنى تُظهر انفصالاً كاملاً للوجه عن قاعدة الجمجمة عبر جدران المحجر والـ ZF suture والقوس الجانبية.",
        clinicalWhy: "النقي Le Fort III شكل تقريباً 9% فقط بإحدى السلاسل والغالبية تجي مزيج من كسور I وII وZMC وNOE.",
        examAr: "نسبة الكسر النقي Le Fort III هي approximately 9% ويرتبط بإصابات خطيرة داخل الدماغ.",
        examEn: "pure Le Fort III fracture represented approximately 9%"
      }
    ]
  },

  /* ==================== p3-t2 ==================== */
  "p3-t2": {
    titleEn: "Hendrickson Classification of Palatal Fractures",
    titleAr: "تصنيف Hendrickson لكسور الـ palate الستة",
    image: imgPalate,
    imageAlt: "منظر سفلي دقيق لقبة الـ hard palate يوضح شق Type III parasagittal بجانب الخط الوسطي السميك وشقوق Hendrickson",
    varLabel: "إجهاد الانقسام على قبة الحنك",
    scaleMm: 80,
    pins: [
      {
        id: "pal-type1", x: 0.50, y: 0.20,
        nameEn: "Type I: alveolar", nameAr: "النوع الأول الحامل للأسنان",
        desc: "كسر ضمن العظم اللي شايل الأسنان على حافة القوس.",
        syncKeywords: ["Type I: alveolar"]
      },
      {
        id: "pal-type2", x: 0.50, y: 0.56,
        nameEn: "Type II: sagittal", nameAr: "النوع الثاني الوسطي",
        desc: "يمر بالخط الوسطي (midsagittal buttress) السميك.",
        syncKeywords: ["Type II: sagittal", "midsagittal buttress"]
      },
      {
        id: "pal-type3", x: 0.47, y: 0.54,
        nameEn: "Type III: parasagittal", nameAr: "النوع الثالث الأكثر شيوعاً بالبالغين",
        desc: "الأكثر بالبالغين لأن عظم الحنك بصف الوسط أرق من midsagittal buttress.",
        syncKeywords: ["Type III: parasagittal", "most encountered pattern in adults", "parasagittal bone"]
      },
      {
        id: "pal-type4-6", x: 0.61, y: 0.45,
        nameEn: "Types IV–VI: para-alveolar / complex / transverse", nameAr: "الأنواع الرابع والخامس والسادس",
        desc: "تشمل Type IV para-alveolar وType V comminuted/complex وType VI transverse.",
        syncKeywords: ["Type IV: para-alveolar", "Type V: comminuted/complex", "Type VI: transverse"]
      }
    ],
    scenarios: [
      {
        labelAr: "الأنواع الأمامية والوسطية",
        stageBadge: "TYPES I & II: ALVEOLAR / SAGITTAL",
        duration: 6,
        activePinId: "pal-type2",
        cam: { cx: 0.50, cy: 0.44, zoom: 1.08 },
        focus: { x: 0.50, y: 0.44, r: 0.29 },
        defaultVar: 45,
        statusLow: { level: "info", label: "Type I على حافة الأسنان" },
        statusMid: { level: "info", label: "Type II على midsagittal buttress السميك" },
        statusHigh: { level: "warn", label: "مرافق لأي كسر Le Fort مع nasal septum" },
        pillText: (v) => `Midline stress · ${Math.round(v)}%`,
        draws: [
          { type: "FixedGuide", x1: 0.50, y1: 0.22, x2: 0.50, y2: 0.78, dashed: false, color: "#7FB5A4" },
          { type: "FixedAngleArc", x: 0.50, y: 0.44, r: 0.22, startDeg: 205, endDeg: 335, color: "#A8C5D8" }
        ],
        visualDesc: "القبة العظمية للـ palate تُظهر الدرز الوسطي السميك السليم وحافة الأسنان الأمامية والخطوط الشعرية الجانبية.",
        clinicalWhy: "ويا أي كسر Le Fort ممكن ينكسر nasal septum والـ palate وصنّفهم Hendrickson لستة أنواع.",
        examAr: "تصنيف Hendrickson يقسم كسور الـ palate لست أنواع من I إلى VI.",
        examEn: "six types of fractures based on fracture pattern"
      },
      {
        labelAr: "ليش Type III هو الأكثر بالبالغين؟",
        stageBadge: "TYPE III: MOST COMMON IN ADULTS",
        duration: 6,
        activePinId: "pal-type3",
        cam: { cx: 0.48, cy: 0.54, zoom: 1.28 },
        focus: { x: 0.47, y: 0.54, r: 0.21 },
        defaultVar: 82,
        statusLow: { level: "ok", label: "مقاومة أعلى عند midsagittal" },
        statusMid: { level: "warn", label: "رقة العظم بـ parasagittal" },
        statusHigh: { level: "warn", label: "ينكسر غالباً عند Type III" },
        pillText: (v) => `Parasagittal weakness · ${Math.round(v)}%`,
        draws: [
          { type: "FlowTrack", pts: [[0.55, 0.16], [0.47, 0.54], [0.43, 0.78]], color: "#D8896C", width: 2.6 },
          { type: "ShockRings", x: 0.47, y: 0.54, r: 0.05, color: "#D8896C" }
        ],
        visualDesc: "الشق العميق الواضح يمر بجانب الدرز الوسطي مباشرة في أرق منطقة عظمية من قبة الحنك.",
        clinicalWhy: "عظم parasagittal أرق من midsagittal buttress لذلك Type III هو الأكثر شيوعاً بالبالغين.",
        examAr: "Type III parasagittal هو الأكثر بالبالغين بسبب رقة عظم parasagittal.",
        examEn: "thinner than the midsagittal buttress"
      }
    ]
  },

  /* ==================== p3-t3 ==================== */
  "p3-t3": {
    titleEn: "Systematic Clinical & Initial Ocular Assessment",
    titleAr: "التشخيص المنهجي والفحص السريري الأولي",
    image: imgClinExam,
    imageAlt: "رأس بشري شفاف جزئياً يُظهر علامات الأنسجة الرخوة وجس الحافة العظمية بالأصابع",
    varLabel: "عمق الفحص والجس السريري",
    scaleMm: 175,
    pins: [
      {
        id: "soft-signs", x: 0.48, y: 0.36,
        nameEn: "Edema, ecchymosis, abrasions & lacerations", nameAr: "العلامات الأربع بالأنسجة الرخوة",
        desc: "يجب توثيق edema وecchymosis وabrasions وlacerations أثناء الـ inspection.",
        syncKeywords: ["Edema, ecchymosis, abrasions, and lacerations"]
      },
      {
        id: "palp-step", x: 0.47, y: 0.54,
        nameEn: "Steps, mobility & crepitus", nameAr: "علامات الجس الثلاث",
        desc: "جس كل الحواف والمفاصل العظمية بحثاً عن steps أو mobility أو crepitus.",
        syncKeywords: ["steps, mobility, or crepitus", "bony projections and articulations"]
      },
      {
        id: "ocular-start", x: 0.36, y: 0.41,
        nameEn: "Ocular examination start", nameAr: "البدء بفحص العين",
        desc: "كل مريض صدمة وجه يحتاج فحص سريري وشعاعي كامل ويتبعه ocular examination.",
        syncKeywords: ["ocular examination", "clinical and radiographic examination"]
      }
    ],
    scenarios: [
      {
        labelAr: "النظر وعلامات الأنسجة الرخوة",
        stageBadge: "INSPECTION: 4 SOFT TISSUE SIGNS",
        duration: 6,
        activePinId: "soft-signs",
        cam: { cx: 0.46, cy: 0.42, zoom: 1.08 },
        focus: { x: 0.47, y: 0.36, r: 0.25 },
        defaultVar: 40,
        statusLow: { level: "info", label: "فحص سطحي هادئ" },
        statusMid: { level: "ok", label: "توثيق edema وecchymosis وabrasions وlacerations" },
        statusHigh: { level: "warn", label: "اشتباه كسر تحت الكدمات والجروح" },
        pillText: (v) => `Soft tissue survey · ${Math.round(v)}%`,
        draws: [
          { type: "ShockRings", x: 0.48, y: 0.36, r: 0.06, color: "#A8C5D8" }
        ],
        visualDesc: "ملاحظة منهجية لكل أجزاء الوجه تشمل الورم والكدمة حول العين والسحج السطحي والجرح القاطع.",
        clinicalWhy: "التقييم المنهجي للوجه بالنظر والجس هو الخطوة الأولى بعد إصابات الصدمة.",
        examAr: "سجّل الأربع علامات: edema وecchymosis وabrasions وlacerations.",
        examEn: "systematic clinical evaluation of all portions of the face"
      },
      {
        labelAr: "الجس واكتشاف الكسر",
        stageBadge: "PALPATION: STEPS · MOBILITY · CREPITUS",
        duration: 6,
        activePinId: "palp-step",
        cam: { cx: 0.46, cy: 0.56, zoom: 1.24 },
        focus: { x: 0.47, y: 0.54, r: 0.2 },
        defaultVar: 75,
        statusLow: { level: "info", label: "سطح عظمي منتظم" },
        statusMid: { level: "warn", label: "حافة متقطعة step محسوسة" },
        statusHigh: { level: "warn", label: "حركة غير طبيعية أو crepitus = اشتباه كسر" },
        pillText: (v) => `Palpation finding · ${Math.round(v)}%`,
        draws: [
          { type: "FixedGuide", x1: 0.40, y1: 0.53, x2: 0.56, y2: 0.56, dashed: false, color: "#D8896C" },
          { type: "FlowTrack", pts: [[0.43, 0.72], [0.47, 0.55]], color: "#F2F2F0", width: 2.2 }
        ],
        visualDesc: "الأصابع تفحص الحافة السفلية للمحجر مباشرة وتحس الدرجة العظمية أو الحركة.",
        clinicalWhy: "وجود steps أو mobility أو crepitus يدل على وجود كسر عظمي تحت الأنسجة.",
        examAr: "الثلاث علامات بالجس التي تشير للكسر هي steps وmobility وcrepitus.",
        examEn: "palpated for steps, mobility, or crepitus"
      }
    ]
  },

  /* ==================== p4-t1 ==================== */
  "p4-t1": {
    titleEn: "Ocular Examination & Globe Injury Indicators",
    titleAr: "فحص العين والفرق بين orbital fracture وglobe injury",
    image: imgEyeCompare,
    imageAlt: "مقارنة بين عين طبيعية يساراً وعين بيها anisocoria وhyphema يميناً",
    extraImages: [
      { src: imgGlobe, toggleLabel: "نموذج عضلات العين" }
    ],
    varLabel: "وضوح علامات إصابة مقلة العين",
    scaleMm: 95,
    pins: [
      {
        id: "normal-eye", x: 0.34, y: 0.50,
        nameEn: "Visual acuity & normal pupil", nameAr: "حدة النظر وpupil طبيعي",
        desc: "نقيم visual acuity وpupil size واستجابته للضوء وحركة extraocular muscles.",
        syncKeywords: ["visual acuity", "pupil size and reactivity", "extraocular muscle movement"]
      },
      {
        id: "anisocoria-p", x: 0.68, y: 0.50,
        nameEn: "Anisocoria", nameAr: "تفاوت حجم الـ pupils",
        desc: "تفاوت واضح بحجم الـ pupils يثير الشك بإصابة مقلة العين (globe injury).",
        syncKeywords: ["anisocoria", "globe injury"]
      },
      {
        id: "hyphema-p", x: 0.68, y: 0.64,
        nameEn: "Hyphema", nameAr: "دم داخل الغرفة الأمامية للعين",
        desc: "تجمع دم بالجزء السفلي أمام القزحية يدل مع monocular diplopia على globe injury.",
        syncKeywords: ["hyphema", "monocular diplopia"]
      }
    ],
    scenarios: [
      {
        labelAr: "الثلاث فحوص وorbital fracture",
        stageBadge: "EOM LIMITATION & BINOCULAR DIPLOPIA",
        duration: 6,
        activePinId: "normal-eye",
        cam: { cx: 0.38, cy: 0.5, zoom: 1.15 },
        focus: { x: 0.34, y: 0.5, r: 0.24 },
        defaultVar: 36,
        statusLow: { level: "ok", label: "حركة عضلات سليمة" },
        statusMid: { level: "warn", label: "قيد حركة عضلات + binocular diplopia" },
        statusHigh: { level: "warn", label: "يدل على orbital fracture ويحتاج طبيب عيون" },
        pillText: (v) => `Orbital fracture check · ${Math.round(v)}%`,
        draws: [
          { type: "FixedGuide", x1: 0.22, y1: 0.50, x2: 0.46, y2: 0.50, dashed: true, color: "#7FB5A4" }
        ],
        visualDesc: "المقارنة تبدأ من العين السليمة لتقييم حدة النظر وحجم الـ pupil واستجابته وحركة العضلات.",
        clinicalWhy: "قيد حركة extraocular muscles مع رؤية مزدوجة بالعينين (binocular diplopia) يدل على orbital fracture.",
        examAr: "رؤية مزدوجة بالعينين + قيد العضلات = orbital fracture.",
        examEn: "Extraocular muscle limitation and binocular diplopia"
      },
      {
        labelAr: "علامات الخطر بـ globe injury",
        stageBadge: "GLOBE INJURY: ANISOCORIA & HYPHEMA",
        duration: 6,
        activePinId: "hyphema-p",
        cam: { cx: 0.66, cy: 0.54, zoom: 1.24 },
        focus: { x: 0.68, y: 0.56, r: 0.22 },
        defaultVar: 86,
        statusLow: { level: "info", label: "مراقبة مستمرة" },
        statusMid: { level: "warn", label: "علامة globe injury محتملة" },
        statusHigh: { level: "warn", label: "إحالة فورية لطبيب عيون متى ما أمكن" },
        pillText: (v) => `Globe injury risk · ${Math.round(v)}%`,
        draws: [
          { type: "ShockRings", x: 0.68, y: 0.50, r: 0.06, color: "#D8896C" },
          { type: "FixedGuide", x1: 0.56, y1: 0.64, x2: 0.80, y2: 0.64, dashed: false, color: "#D8896C" }
        ],
        visualDesc: "توسع واضح بالـ pupil (anisocoria) مع تجمع دموي بأسفل العين (hyphema) مقارنة بالعين الطبيعية.",
        clinicalWhy: "الـ monocular diplopia والـ hyphema والـ anisocoria تثير الشك المباشر بـ globe injury.",
        examAr: "الثلاث علامات الخطيرة للـ globe injury هي monocular diplopia وhyphema وanisocoria.",
        examEn: "monocular diplopia, hyphema, or anisocoria"
      }
    ]
  },

  /* ==================== p4-t2 ==================== */
  "p4-t2": {
    titleEn: "Clinical Findings in Le Fort I & Le Fort II",
    titleAr: "الملاحظات السريرية لكسور Le Fort I وLe Fort II",
    image: imgOpenBite,
    imageAlt: "جمجمة ثلاثية الأبعاد توضح إزاحة الفك العلوي للخلف والأسفل بسحب عضلات pterygoid مع anterior open bite وكدمة حول المحجر في LF II",
    varLabel: "شدة سحب عضلات الـ pterygoid",
    scaleMm: 165,
    pins: [
      {
        id: "open-bite-gap", x: 0.34, y: 0.71,
        nameEn: "Anterior open bite", nameAr: "فراغ الإطباق الأمامي",
        desc: "تظهر كنتيجة سريرية لسحب الـ maxilla للخلف والأسفل.",
        syncKeywords: ["anterior open bite", "Malocclusion"]
      },
      {
        id: "molar-contact", x: 0.43, y: 0.73,
        nameEn: "Posterior contact", nameAr: "تلامس الأضراس الخلفية أولاً",
        desc: "عند نزول خلف الـ maxilla تطبق الأضراس الخلفية وتنفتح الأسنان الأمامية.",
        syncKeywords: ["backward and downward", "maxillary mobility"]
      },
      {
        id: "pterygoid-pull", x: 0.48, y: 0.64,
        nameEn: "Lateral & medial pterygoid muscles", nameAr: "سحب عضلات الـ pterygoid",
        desc: "تسحب الفك العلوي المكسور لورا وجوة فتنتج malocclusion وanterior open bite.",
        syncKeywords: ["lateral and medial pterygoid muscles"]
      },
      {
        id: "lf2-infra-bruise", x: 0.41, y: 0.49,
        nameEn: "Infraorbital ecchymosis & LF II", nameAr: "علامات Le Fort II حول المحجر والأنف",
        desc: "في Le Fort II تظهر كدمات raccoon eye وstep-off بالحافة السفلية للمحجر وhypoesthesia بعصب infraorbital.",
        syncKeywords: ["Hypoesthesia of the infraorbital nerve", "raccoon eye sign"]
      }
    ],
    scenarios: [
      {
        labelAr: "آلية anterior open bite",
        stageBadge: "LE FORT I: PTERYGOID MUSCLE PULL",
        duration: 6,
        activePinId: "pterygoid-pull",
        cam: { cx: 0.42, cy: 0.65, zoom: 1.24 },
        focus: { x: 0.42, y: 0.66, r: 0.25 },
        defaultVar: 72,
        statusLow: { level: "ok", label: "إطباق مستقر تقريباً" },
        statusMid: { level: "warn", label: "إزاحة خفيفة لورا وجوة" },
        statusHigh: { level: "warn", label: "anterior open bite واضحة" },
        pillText: (v) => `Posterior-inferior pull · ${Math.round(v)}%`,
        draws: [
          { type: "FlowTrack", pts: [[0.56, 0.57], [0.45, 0.65]], color: "#D8896C", width: 2.8 },
          { type: "FixedGuide", x1: 0.30, y1: 0.67, x2: 0.38, y2: 0.74, dashed: false, color: "#A8C5D8" }
        ],
        visualDesc: "عضلات pterygoid الحمراء تسحب الجزء المكسور من الـ maxilla للخلف والأسفل فتتلامس الأضراس بينما تبقى القواطع متباعدة.",
        clinicalWhy: "السحب العضلي من lateral وmedial pterygoid muscles هو سبب الإزاحة الخلفية السفلية.",
        examAr: "أكثر علامتين ثابتتين بـ Le Fort I هما malocclusion وmaxillary mobility مع فحص يدوي ثلاثي الأبعاد.",
        examEn: "Malocclusion and maxillary mobility are the most consistent findings"
      },
      {
        labelAr: "الفحص اليدوي وعلامات Le Fort II",
        stageBadge: "MANUAL TEST & LE FORT II SIGNS",
        duration: 6,
        activePinId: "lf2-infra-bruise",
        cam: { cx: 0.40, cy: 0.49, zoom: 1.22 },
        focus: { x: 0.40, y: 0.46, r: 0.24 },
        defaultVar: 58,
        statusLow: { level: "info", label: "palatal ecchymosis علامة كسر الحنك" },
        statusMid: { level: "warn", label: "ألم عند الجس والإطباق" },
        statusHigh: { level: "warn", label: "بـ LF II: raccoon eye + epistaxis + hypoesthesia" },
        pillText: (v) => `Manual test / LF II · ${Math.round(v)}%`,
        draws: [
          { type: "ShockRings", x: 0.41, y: 0.49, r: 0.055, color: "#D8896C" },
          { type: "FlowTrack", pts: [[0.37, 0.34], [0.41, 0.49]], color: "#A8C5D8", width: 2.2 }
        ],
        visualDesc: "أعلى الوجه يُبرز منطقة جسر الأنف والحافة السفلية للمحجر حيث تظهر الكدمات وstep-off مع تنمل عصب infraorbital.",
        clinicalWhy: "في Le Fort II يزيد التورم وتظهر raccoon eye sign وepistaxis وCSF rhinorrhea وinfraorbital nerve hypoesthesia.",
        examAr: "البنود الثابتة بـ LF II تشمل raccoon eye sign وepistaxis وinfraorbital nerve hypoesthesia.",
        examEn: "Hypoesthesia of the infraorbital nerve is also very common"
      }
    ]
  },

  /* ==================== p4-t3 ==================== */
  "p4-t3": {
    titleEn: "Clinical Findings in Le Fort III Fractures",
    titleAr: "الملاحظات السريرية لكسر Le Fort III",
    image: imgLf3Clin,
    imageAlt: "جمجمة تُظهر انفصال zygomaticofrontal وnasofrontal sutures مع تفتت عظمي كبير",
    varLabel: "مقدار التفتت العظمي (comminution)",
    scaleMm: 190,
    pins: [
      {
        id: "zf-mob", x: 0.55, y: 0.37,
        nameEn: "Zygomaticofrontal suture mobility", nameAr: "حركة الـ ZF suture",
        desc: "الميزة الفارقة عند تحريك الـ maxilla هي حركة zygomaticofrontal مع nasofrontal sutures.",
        syncKeywords: ["zygomaticofrontal and nasofrontal sutures", "manipulation of the maxilla"]
      },
      {
        id: "nf-mob", x: 0.42, y: 0.33,
        nameEn: "Nasofrontal suture", nameAr: "مفصل جسر الأنف العلوي",
        desc: "يتحرك أثناء فحص الفك العلوي في Le Fort III كما يتحرك في Le Fort II.",
        syncKeywords: ["nasofrontal sutures"]
      },
      {
        id: "commin-zone", x: 0.45, y: 0.54,
        nameEn: "Frequent comminution", nameAr: "التفتت العظمي المتكرر",
        desc: "التفتت والكسور الإضافية ممكن تمنع انتقال القوة فما نحس الحركة رغم وجود الكسر.",
        syncKeywords: ["frequent comminution", "additional fracture patterns"]
      }
    ],
    scenarios: [
      {
        labelAr: "حركة ZF وnasofrontal",
        stageBadge: "LF III: ZF SUTURE MOBILITY",
        duration: 6,
        activePinId: "zf-mob",
        cam: { cx: 0.5, cy: 0.38, zoom: 1.2 },
        focus: { x: 0.5, y: 0.36, r: 0.24 },
        defaultVar: 34,
        statusLow: { level: "warn", label: "حركة واضحة عند ZF وnasofrontal" },
        statusMid: { level: "info", label: "يتضمن كل علامات Le Fort II أيضاً" },
        statusHigh: { level: "warn", label: "التفتت الشديد قد يُخفي الحركة تماماً" },
        pillText: (v) => `Comminution masking · ${Math.round(v)}%`,
        draws: [
          { type: "ShockRings", x: 0.55, y: 0.37, r: 0.05, color: "#D8896C" },
          { type: "ShockRings", x: 0.42, y: 0.33, r: 0.045, color: "#A8C5D8" }
        ],
        visualDesc: "مواضع الانفصال عند الحافة العلوية للـ orbit وعند جسر الأنف مع إصابات جمجمة ووجه مرافقة.",
        clinicalWhy: "يتطلب Le Fort III قوة أكبر فيجتمع مع إصابات دماغية وعينية ووجهية إضافية.",
        examAr: "عدم إحساس حركة الـ ZF suture لا ينفي Le Fort III بسبب frequent comminution.",
        examEn: "because of the frequent comminution and additional fracture patterns"
      },
      {
        labelAr: "أثر التفتت على الفحص",
        stageBadge: "COMMINUTION & FALSE NEGATIVE",
        duration: 6,
        activePinId: "commin-zone",
        cam: { cx: 0.46, cy: 0.52, zoom: 1.22 },
        focus: { x: 0.45, y: 0.54, r: 0.22 },
        defaultVar: 86,
        statusLow: { level: "info", label: "انتقال مباشر للقوة" },
        statusMid: { level: "warn", label: "خطوط كسر متداخلة" },
        statusHigh: { level: "warn", label: "قد لا تُحس حركة باليد رغم خطورة الكسر" },
        pillText: (v) => `Force loss by comminution · ${Math.round(v)}%`,
        draws: [
          { type: "FlowTrack", pts: [[0.42, 0.72], [0.45, 0.54]], color: "#F2F2F0", width: 2.2 },
          { type: "FixedGuide", x1: 0.36, y1: 0.54, x2: 0.54, y2: 0.54, dashed: true, color: "#D8896C" }
        ],
        visualDesc: "القطع المتفتتة بمنتصف الوجه تمتص حركة يد الفاحص وتمنع وصولها لـ ZF suture.",
        clinicalWhy: "كلما زادت الكسور الإضافية والتفتت قلّ احتمال تحرك الجزء العلوي كقطعة واحدة.",
        examAr: "نفس علامات Le Fort II موجودة مضافاً لها حركة zygomaticofrontal suture إن لم يمنعها التفتت.",
        examEn: "greater amount of force"
      }
    ]
  }
};
