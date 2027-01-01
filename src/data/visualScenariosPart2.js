// Deeply audited 6-7 scene scientific storyboards for pages 5-8.
// Every single scene matches its EXACT image from 18 museum studio photos (or bespoke SVG plate).
// Every scene includes targetSeg (and optional targetPair) to jump straight back to the lecture text.

export const VISUAL_SCENARIOS_5_TO_8 = {
  "p5-t1": {
    studioTitle: "علامات كسر قاعدة الجمجمة وفحص CSF",
    scenes: [
      {
        photo: "battle_raccoon",
        targetSeg: 0,
        targetPair: 1,
        title: "المشهد 1: تسرب الـ CSF من الأنف أو الأذن",
        text: "إصابة cranial base ممكن تسوي تسرب للـ CSF من الأنف (rhinorrhea) أو من الأذن (otorrhea) وأي سائل مشكوك بيه لازم ينفحص.",
        source: "CSF leakage from nose (rhinorrhea) or ears (otorrhea)",
        lamp: { x: 48, y: 54 },
        zoom: { s: 1.0, ox: 48, oy: 52 },
        overlay: "csf-outlets-real"
      },
      {
        photo: "halo",
        targetSeg: 0,
        targetPair: 2,
        title: "المشهد 2: طريقة عمل halo test بجانب السرير",
        text: "نقطر نقطة من السائل المشكوك بيه على white paper towel ونشوف شلون ينتشر على الورقة.",
        source: "simple halo test at bedside using a white paper towel",
        lamp: { x: 50, y: 54 },
        zoom: { s: 1.0, ox: 50, oy: 52 },
        overlay: "csf-halo-test"
      },
      {
        photo: "halo",
        targetSeg: 0,
        targetPair: 3,
        title: "المشهد 3: Blood بالنص وCSF يسوي حلقة فاتحة",
        text: "الدم أكثر لزوجة فيبقى بالنص. والـ CSF ينتشر أوسع لبرا ويسوي حلقة فاتحة تسمى positive halo sign.",
        source: "more viscous blood remains in center, CSF spreads wider -> positive halo sign",
        lamp: { x: 50, y: 54 },
        zoom: { s: 1.24, ox: 50, oy: 54 },
        overlay: "csf-halo-ring"
      },
      {
        photo: "battle_raccoon",
        targetSeg: 0,
        targetPair: 4,
        title: "المشهد 4: raccoon eyes وBattle sign",
        text: "علامتان تدلان على كسر skull base: كدمة حول العينين (raccoon eyes) وBattle sign فوك الـ mastoid process ورا الأذن.",
        source: "raccoon eyes and Battle sign (ecchymosis overlying mastoid process)",
        lamp: { x: 52, y: 46 },
        zoom: { s: 1.08, ox: 52, oy: 48 },
        overlay: "battle-raccoon-ov"
      },
      {
        photo: "plate",
        targetSeg: 1,
        targetPair: 1,
        title: "المشهد 5: ليش glucose وprotein مو دقيقات؟",
        text: "وجود lacrimal fluid والدم وإفرازات الأنف يخرب الفحص. لهالسبب فحوص glucose وprotein التقليدية لا حساسة ولا نوعية.",
        source: "glucose or protein neither sensitive nor specific",
        lamp: { x: 50, y: 50 },
        zoom: { s: 1.0, ox: 50, oy: 50 },
        overlay: "plate-csf-tests"
      },
      {
        photo: "plate",
        targetSeg: 1,
        targetPair: 2,
        title: "المشهد 6: الفحص الأدق — beta-2 transferrin",
        text: "فحص السائل للبحث عن beta-2 transferrin (بروتين خاص بالدماغ) هو أفضل طريقة تشخيصية متاحة. والتسرب غالباً يكون unilateral.",
        source: "beta-2 transferrin accepted as best available diagnostic method; often unilateral",
        lamp: { x: 50, y: 50 },
        zoom: { s: 1.0, ox: 50, oy: 50 },
        overlay: "plate-beta2"
      }
    ]
  },

  "p5-t2": {
    studioTitle: "الفحص الشعاعي بـ thin-cut CT",
    scenes: [
      {
        photo: "ct_axial",
        targetSeg: 0,
        targetPair: 1,
        title: "المشهد 1: سمك المقاطع المطلوب 1.0 إلى 2.0 mm",
        text: "أفضل فحص أشعة لكسور منتصف الوجه هو thin-cut CT بسمك 1.0 إلى 2.0 mm.",
        source: "thin-cut (1.0 to 2.0 mm) CT",
        lamp: { x: 50, y: 48 },
        zoom: { s: 1.0, ox: 50, oy: 48 },
        overlay: "ct-thincut"
      },
      {
        photo: "ct_coronal",
        targetSeg: 0,
        targetPair: 2,
        title: "المشهد 2: حد أدنى axial وcoronal sections",
        text: "نحتاج كحد أدنى مقاطع axial ومقاطع coronal حتى نكشف خطوط الكسر من اتجاهين متعامدين.",
        source: "minimum of axial and coronal sections",
        lamp: { x: 50, y: 50 },
        zoom: { s: 1.0, ox: 50, oy: 50 },
        overlay: "ct-planes"
      },
      {
        photo: "buttresses",
        targetSeg: 0,
        targetPair: 3,
        title: "المشهد 3: فائدة الـ 3D CT reconstruction",
        text: "مرات نحصل معلومات إضافية من 3D CT reconstruction تساعد بتخطيط العلاج قبل العملية.",
        source: "3D CT reconstruction may aid in treatment planning",
        lamp: { x: 50, y: 48 },
        zoom: { s: 1.02, ox: 50, oy: 48 },
        overlay: "ct-3d"
      },
      {
        photo: "ct_coronal",
        targetSeg: 0,
        targetPair: 4,
        title: "المشهد 4: التدقيق على skeletal buttresses",
        text: "ننتبه بالأشعة على أماكن انكسار وإزاحة الدعامات العظمية.",
        source: "Attention to skeletal buttresses",
        lamp: { x: 50, y: 56 },
        zoom: { s: 1.06, ox: 50, oy: 56 },
        overlay: "ct-buttresses"
      },
      {
        photo: "ct_axial",
        targetSeg: 0,
        targetPair: 4,
        title: "المشهد 5: الجزء الخلفي من الـ maxilla",
        text: "التركيز لازم يشمل posterior region of the maxilla اللي ما تنشاف بالعين.",
        source: "posterior region of the maxilla",
        lamp: { x: 50, y: 50 },
        zoom: { s: 1.12, ox: 50, oy: 50 },
        overlay: "ct-posterior-maxilla"
      },
      {
        photo: "ct_axial",
        targetSeg: 0,
        targetPair: 4,
        title: "المشهد 6: التركيز على pterygoid plates",
        text: "ونركز خاصة على الـ pterygoid plates ورا حتى نتأكد من وجود كسر Le Fort وامتداده.",
        source: "and pterygoid plates",
        lamp: { x: 50, y: 60 },
        zoom: { s: 1.24, ox: 50, oy: 60 },
        overlay: "ct-pterygoids"
      }
    ]
  },

  "p5-t3": {
    studioTitle: "توقيت العلاج العام وبداية جراحة Le Fort I",
    scenes: [
      {
        photo: "plate",
        targetSeg: 0,
        targetPair: 1,
        title: "المشهد 1: خلاف على التوقيت الفوري مقابل المؤجل",
        text: "توقيت إصلاح كسور Le Fort بيه خلاف بسيط وقبل بعض الجراحين كانوا يفضلون العلاج الفوري.",
        source: "Timing of repair is somewhat controversial",
        lamp: { x: 50, y: 50 },
        zoom: { s: 1.0, ox: 50, oy: 50 },
        overlay: "plate-timing-line"
      },
      {
        photo: "ct_coronal",
        targetSeg: 0,
        targetPair: 2,
        title: "المشهد 2: استقرار المريض وزوال الورم الأولي",
        text: "بوجود إصابات دماغ وأعصاب وإصابات ثانية ينصح بالعلاج بعد استقرار المريض وخفة الورم الأولي.",
        source: "once patient stabilized and edema subsided",
        lamp: { x: 50, y: 30 },
        zoom: { s: 1.0, ox: 50, oy: 34 },
        overlay: "timing-wait"
      },
      {
        photo: "plate",
        targetSeg: 0,
        targetPair: 3,
        title: "المشهد 3: النافذة المثالية — 10 إلى 14 يوم",
        text: "العلاج المثالي يفضل ينجز خلال 10 إلى 14 يوم من وقت الإصابة.",
        source: "ideal management within 10 to 14 days",
        lamp: { x: 50, y: 50 },
        zoom: { s: 1.0, ox: 50, oy: 50 },
        overlay: "plate-10-14-window"
      },
      {
        photo: "blood",
        targetSeg: 0,
        targetPair: 4,
        title: "المشهد 4: صعوبة فك انضغاط العظم بعد 14 يوم",
        text: "بعد 14 يوم يصير أصعب بهواي نفك انضغاط الـ maxilla ونحصل توزيع مثالي للأنسجة الرخوة (soft tissue drape).",
        source: "more difficult to disimpact maxilla and achieve optimal soft tissue drape",
        lamp: { x: 52, y: 50 },
        zoom: { s: 1.04, ox: 52, oy: 50 },
        overlay: "timing-late"
      },
      {
        photo: "orif",
        targetSeg: 1,
        targetPair: 1,
        title: "المشهد 5: الكشف عبر maxillary vestibular incision",
        text: "علاج Le Fort I المعزول يبدي بكشف مناسب عبر maxillary vestibular incision وتشريح أجزاء الكسر.",
        source: "adequate exposure via maxillary vestibular incision",
        lamp: { x: 52, y: 60 },
        zoom: { s: 1.04, ox: 52, oy: 60 },
        overlay: "lf1-incision"
      },
      {
        photo: "forceps",
        targetSeg: 1,
        targetPair: 2,
        title: "المشهد 6: ملاقط التحريك (Rowe وHayton-Williams)",
        text: "ممكن نحتاج تحريك الفك العلوي خصوصاً بالتأخير ونستخدم Rowe disimpaction forceps أو Hayton-Williams forceps.",
        source: "Rowe maxillary disimpaction forceps or Hayton-Williams forceps",
        lamp: { x: 54, y: 50 },
        zoom: { s: 1.02, ox: 54, oy: 50 },
        overlay: "lf1-forceps"
      }
    ]
  },

  "p6-t1": {
    studioTitle: "تحذير الملاقط وتثبيت الأربع نقاط في Le Fort I",
    scenes: [
      {
        photo: "forceps",
        targetSeg: 0,
        targetPair: 1,
        title: "المشهد 1: تحذير من القوة الزايدة بالملاقط",
        text: "القوة الزايدة وغير المحسوبة ممكن تكسر الـ maxilla أكثر أو تكسر skull base وتشق غشاء الحنك والأنف.",
        source: "injudicious force -> maxilla/skull base fracture + mucosal tearing",
        lamp: { x: 46, y: 50 },
        zoom: { s: 1.06, ox: 46, oy: 50 },
        overlay: "lf1-caution"
      },
      {
        photo: "plate",
        targetSeg: 0,
        targetPair: 2,
        title: "المشهد 2: البدائل الآمنة للملاقط",
        text: "البدائل تشمل Tessier maxillary mobilizers أو towel clamp بمنطقة anterior nasal spine.",
        source: "Tessier maxillary mobilizers or towel clamp at anterior nasal spine",
        lamp: { x: 50, y: 50 },
        zoom: { s: 1.0, ox: 50, oy: 50 },
        overlay: "plate-forceps-alts"
      },
      {
        photo: "mmf",
        targetSeg: 1,
        targetPair: 1,
        title: "المشهد 3: ضبط الإطباق عبر MMF arch bars",
        text: "نرجع نضبط إطباق المريض بربط الفك العلوي بالسفلي عن طريق maxillomandibular fixation (MMF).",
        source: "occlusion reestablished by maxillomandibular fixation",
        lamp: { x: 62, y: 56 },
        zoom: { s: 1.04, ox: 60, oy: 56 },
        overlay: "mmf-bars-ov"
      },
      {
        photo: "mmf",
        targetSeg: 1,
        targetPair: 2,
        title: "المشهد 4: شرط حرج — condyles inside glenoid fossae",
        text: "لازم نتأكد إن الـ condyles قاعدة بمكانها الصح داخل glenoid fossae وإن ارتفاع الوجه العمودي صحيح قبل ما نثبت الصفائح.",
        source: "condyles seated in glenoid fossae and correct vertical dimension",
        lamp: { x: 44, y: 44 },
        zoom: { s: 1.12, ox: 44, oy: 46 },
        overlay: "mmf-condyle-ov"
      },
      {
        photo: "buttresses",
        targetSeg: 1,
        targetPair: 3,
        title: "المشهد 5: تثبيت أربع نقاط يقاوم الحركة بكل الأبعاد",
        text: "نستخدم four-point rigid internal fixation حتى يمنع الحركة الانتقالية والدورانية (translational وrotational).",
        source: "four-point rigid internal fixation resists translational & rotational movement",
        lamp: { x: 48, y: 60 },
        zoom: { s: 1.08, ox: 48, oy: 60 },
        overlay: "lf1-4point"
      },
      {
        photo: "orif",
        targetSeg: 2,
        targetPair: 1,
        title: "المشهد 6: مواقع الـ miniplates وإعادة فحص الإطباق",
        text: "نثبت miniplates بالجهتين على zygomaticomaxillary buttresses وعلى pyriform rim وبعدها نفتح MMF ونشيك الإطباق.",
        source: "miniplates on ZM buttresses and pyriform rim bilaterally; recheck occlusion",
        lamp: { x: 52, y: 48 },
        zoom: { s: 1.08, ox: 52, oy: 48 },
        overlay: "lf1-plate-sites"
      },
      {
        photo: "plate",
        targetSeg: 2,
        targetPair: 3,
        title: "المشهد 7: أفضلية التثبيت الداخلي على closed reduction",
        text: "التثبيت الداخلي الصلب ينطي وظيفة أبكر وتغذية أحسن وراحة أكثر للمريض مقارنة بربط الفك.",
        source: "earlier function, improved nutrition, and more comfort",
        lamp: { x: 50, y: 50 },
        zoom: { s: 1.0, ox: 50, oy: 50 },
        overlay: "plate-orif-vs-closed"
      }
    ]
  },

  "p6-t2": {
    studioTitle: "المداخل الجراحية ونقاط تثبيت Le Fort II",
    scenes: [
      {
        photo: "orif",
        targetSeg: 0,
        targetPair: 1,
        title: "المشهد 1: أفضل علاج — ORIF",
        text: "أفضل علاج لـ Le Fort II هو open reduction and internal fixation ومرات يكفي intraoral vestibular incision فقط.",
        source: "open reduction and internal fixation; occasionally intraoral incision only",
        lamp: { x: 52, y: 50 },
        zoom: { s: 1.02, ox: 52, oy: 50 },
        overlay: "lf2-orif-intro"
      },
      {
        photo: "buttresses",
        targetSeg: 0,
        targetPair: 3,
        title: "المشهد 2: ليش نحتاج شقوق إضافية؟",
        text: "لأن الإزاحة تصير عند infraorbital rim أو nasofrontal region أو orbital walls فتحتاج كشف إضافي.",
        source: "displacement at infraorbital rim, nasofrontal region, or orbital walls",
        lamp: { x: 48, y: 44 },
        zoom: { s: 1.06, ox: 48, oy: 44 },
        overlay: "lf2-extra-zones"
      },
      {
        photo: "lefort",
        targetSeg: 0,
        targetPair: 4,
        title: "المشهد 3: ميزة coronal incision المزدوجة",
        text: "شق coronal خيار مناسب لمواقع التثبيت المتعددة وبنفس الوقت يكشف cranial vault لأخذ عظم للترقيع.",
        source: "coronal incision provides exposure of cranial vault for graft harvest",
        lamp: { x: 46, y: 24 },
        zoom: { s: 1.0, ox: 46, oy: 30 },
        overlay: "lf2-coronal"
      },
      {
        photo: "orbit",
        targetSeg: 0,
        targetPair: 6,
        title: "المشهد 4: شقوق الوصول لحافة المحجر السفلية",
        text: "الوصول لـ infraorbital rim يصير بوحدة من الشقوق: transconjunctival وsubciliary وsubtarsal (mid-lid) وinfraorbital.",
        source: "transconjunctival, subciliary, subtarsal/mid-lid, infraorbital",
        lamp: { x: 52, y: 60 },
        zoom: { s: 1.06, ox: 52, oy: 58 },
        overlay: "lf2-eyelid-incisions"
      },
      {
        photo: "mmf",
        targetSeg: 1,
        targetPair: 1,
        title: "المشهد 5: التحريك وتطبيق MMF",
        text: "بعد كشف خطوط الكسر نحرك الفك العلوي ونطبق maxillomandibular fixation مثل طريقة Le Fort I.",
        source: "maxilla mobilized and MMF applied similar to Le Fort I",
        lamp: { x: 58, y: 56 },
        zoom: { s: 1.02, ox: 56, oy: 56 },
        overlay: "mmf-bars-ov"
      },
      {
        photo: "buttresses",
        targetSeg: 1,
        targetPair: 1,
        title: "المشهد 6: مواقع التثبيت بـ Le Fort II النقي",
        text: "بـ Le Fort II النقي يصير التثبيت عند zygomaticomaxillary buttresses وعند infraorbital rims بالجهتين.",
        source: "zygomaticomaxillary buttresses and infraorbital rims",
        lamp: { x: 50, y: 52 },
        zoom: { s: 1.06, ox: 50, oy: 52 },
        overlay: "lf2-plate-sites"
      }
    ]
  },

  "p7-t1": {
    studioTitle: "قاعدة 2 mm لظهور القواطع وارتفاع الوجه",
    scenes: [
      {
        photo: "orif",
        targetSeg: 0,
        targetPair: 1,
        title: "المشهد 1: نقاط تثبيت إضافية حسب التفتت",
        text: "تنضاف نقاط تثبيت أكثر حسب شكل الكسر ومقدار التفتت (comminution).",
        source: "Additional points based on fracture pattern and comminution",
        lamp: { x: 52, y: 50 },
        zoom: { s: 1.04, ox: 52, oy: 50 },
        overlay: "h2mm-extra"
      },
      {
        photo: "ct_coronal",
        targetSeg: 0,
        targetPair: 2,
        title: "المشهد 2: المشكلة من يضيع الدليل التشريحي",
        text: "التفتت الشديد يحد من قدرتنا نرجع vertical facial height بالاعتماد على مطابقة العظام فقط.",
        source: "comminution limits reestablishing vertical facial height",
        lamp: { x: 50, y: 66 },
        zoom: { s: 1.06, ox: 50, oy: 66 },
        overlay: "h2mm-problem"
      },
      {
        photo: "buttresses",
        targetSeg: 0,
        targetPair: 2,
        title: "المشهد 3: اعتماد مرجع الشفة العليا الثابت",
        text: "الجراح يضبط مكان الـ maxilla باستخدام مرجع جمالي ثابت بدل التخمين بين قطع عظم مفتتة.",
        source: "surgeon fixates maxilla using incisor show landmark",
        lamp: { x: 46, y: 74 },
        zoom: { s: 1.12, ox: 46, oy: 72 },
        overlay: "h2mm-guide"
      },
      {
        photo: "plate",
        targetSeg: 0,
        targetPair: 2,
        title: "المشهد 4: قاعدة الـ 2 mm الذهبية",
        text: "تتثبت الـ maxilla بموقع يظهر حوالي 2 mm من incisor show والمريض مرتاح (at repose).",
        source: "approximately 2 mm of incisor show at repose",
        lamp: { x: 50, y: 50 },
        zoom: { s: 1.0, ox: 50, oy: 50 },
        overlay: "plate-2mm-ruler"
      },
      {
        photo: "plate",
        targetSeg: 0,
        targetPair: 2,
        title: "المشهد 5: مقارنة الارتفاع القصير والمثالي والطويل",
        text: "أقل من اللازم يقصر الوجه ويختفي السن. أكثر من اللازم يطول الوجه. الهدف المذكور هو حوالي 2 mm.",
        source: "vertical height comparison strictly illustrating 2 mm target",
        lamp: { x: 50, y: 50 },
        zoom: { s: 1.0, ox: 50, oy: 50 },
        overlay: "plate-2mm-compare"
      },
      {
        photo: "buttresses",
        targetSeg: 0,
        targetPair: 2,
        title: "المشهد 6: خلاصة السطر الامتحاني",
        text: "من يمنع التفتت الإرجاع التشريحي نثبت الفك العلوي على ظهور 2 mm تقريباً من القواطع وقت الراحة.",
        source: "Exact p7-t1 rule",
        lamp: { x: 46, y: 74 },
        zoom: { s: 1.1, ox: 46, oy: 72 },
        overlay: "h2mm-summary"
      }
    ]
  },

  "p7-t2": {
    studioTitle: "تسلسل تثبيت Le Fort III والطعوم العظمية الذاتية",
    scenes: [
      {
        photo: "lefort",
        targetSeg: 0,
        targetPair: 1,
        title: "المشهد 1: تعقيد علاج Le Fort III الجراحي",
        text: "كسور Le Fort III تحتاج علاج جراحي أعقد لأنها غالباً تجي ويا كسور وجه ثانية وتفتت.",
        source: "more complicated surgical treatment; coexist with other facial fractures",
        lamp: { x: 48, y: 44 },
        zoom: { s: 1.0, ox: 50, oy: 44 },
        overlay: "lf3tx-complex"
      },
      {
        photo: "plate",
        targetSeg: 0,
        targetPair: 2,
        title: "المشهد 2: مزيج الكسور داخل Le Fort III",
        text: "نكدر نفهمه كمزيج من bilateral Le Fort I وII مع zygomatic وnaso-orbital-ethmoid fractures.",
        source: "combination of bilateral Le Fort I/II, zygomatic, and NOE fractures",
        lamp: { x: 50, y: 50 },
        zoom: { s: 1.0, ox: 50, oy: 50 },
        overlay: "plate-lf3-mix"
      },
      {
        photo: "lefort",
        targetSeg: 0,
        targetPair: 3,
        title: "المشهد 3: كشف أوسع بمدخلين (coronal وintraoral)",
        text: "نحتاج كشف أوسع بمزيج من coronal approach من فوك وintraoral approach من داخل الفم.",
        source: "combination of a coronal and intraoral approach",
        lamp: { x: 48, y: 36 },
        zoom: { s: 1.02, ox: 48, oy: 38 },
        overlay: "lf3tx-approach"
      },
      {
        photo: "buttresses",
        targetSeg: 0,
        targetPair: 4,
        title: "المشهد 4: التسلسل الإلزامي (من فوك لجوه)",
        text: "أولاً nasofrontal area ثانياً zygoma fixation ثالثاً maxillary buttress مثل Le Fort I وII.",
        source: "nasofrontal first, followed by zygoma and maxillary buttress",
        lamp: { x: 50, y: 48 },
        zoom: { s: 1.06, ox: 50, oy: 48 },
        overlay: "lf3tx-sequence"
      },
      {
        photo: "orif",
        targetSeg: 1,
        targetPair: 1,
        title: "المشهد 5: متى نلجأ لـ autogenous bone grafts؟",
        text: "بالكسور الأشد وزيادة التفتت نحتاج bone grafting لإعادة بناء الدعامات وتبقى autogenous grafts هي الأفضل.",
        source: "Autogenous bone grafts remain the best option",
        lamp: { x: 52, y: 48 },
        zoom: { s: 1.02, ox: 52, oy: 48 },
        overlay: "lf3tx-graft-need"
      },
      {
        photo: "donor_skeleton",
        targetSeg: 1,
        targetPair: 3,
        title: "المشهد 6: الأربع مواقع لأخذ العظم الذاتي",
        text: "هاي الصورة التشريحية تبين مواقع أخذ العظم الأربعة: calvarium وribs وilium وintraorally من mandible.",
        source: "calvarium, ribs, ilium, and intraorally from mandible",
        lamp: { x: 50, y: 48 },
        zoom: { s: 1.0, ox: 50, oy: 48 },
        overlay: "donor-skeleton-ov"
      },
      {
        photo: "donor_skeleton",
        targetSeg: 1,
        targetPair: 4,
        title: "المشهد 7: ليش calvarial graft هو الخيار الممتاز؟",
        text: "لأنه يكون جاهز ومكشوف مباشرة بمجرد رفع الـ coronal flap فما نحتاج نفتح جرح بمكان بعيد.",
        source: "immediately available when a coronal flap has been elevated",
        lamp: { x: 50, y: 18 },
        zoom: { s: 1.38, ox: 50, oy: 18 },
        overlay: "donor-calvarium-zoom"
      }
    ]
  },

  "p7-t3": {
    studioTitle: "نسبة كسور الـ palate ومخاطر palatal flap",
    scenes: [
      {
        photo: "palate",
        targetSeg: 0,
        targetPair: 1,
        title: "المشهد 1: ندرة الكسر المعزول وعلاقته بـ Le Fort",
        text: "كسور الـ palate المعزولة نادرة ووجود sagittal palatal fracture عادة يدل على وجود Le Fort fracture.",
        source: "Isolated palatal fractures rare; sagittal indicates Le Fort",
        lamp: { x: 50, y: 50 },
        zoom: { s: 1.0, ox: 50, oy: 50 },
        overlay: "palfx-rare"
      },
      {
        photo: "plate",
        targetSeg: 0,
        targetPair: 3,
        title: "المشهد 2: النسبة الدقيقة — 8 إلى 13%",
        text: "8 إلى 13% من كسور Le Fort تتعقد بوجود palatal fractures مرافقة.",
        source: "Eight to 13% of Le Fort fractures",
        lamp: { x: 50, y: 50 },
        zoom: { s: 1.0, ox: 50, oy: 50 },
        overlay: "plate-8-13"
      },
      {
        photo: "ct_coronal",
        targetSeg: 0,
        targetPair: 4,
        title: "المشهد 3: malocclusion وتوسع أسفل منتصف الوجه",
        text: "تساهم كسور الحنك بسوء الإطباق (malocclusion) وبعرض وتوسع أسفل منتصف الوجه.",
        source: "malocclusion and lower midface widening",
        lamp: { x: 50, y: 78 },
        zoom: { s: 1.08, ox: 50, oy: 74 },
        overlay: "palfx-effects"
      },
      {
        photo: "palate_plate",
        targetSeg: 0,
        targetPair: 5,
        title: "المشهد 4: ليش استخدامها الروتيني غير مستطب؟",
        text: "صح نكدر نثبت miniplate بعد رفع palatal flap بس استخدامها الروتيني غير مستطب لسببين خطيرين.",
        source: "miniplate after palatal flap; routine use NOT indicated",
        lamp: { x: 50, y: 54 },
        zoom: { s: 1.0, ox: 50, oy: 52 },
        overlay: "palate-plate-warn"
      },
      {
        photo: "plate",
        targetSeg: 0,
        targetPair: 6,
        title: "المشهد 5: السبب 1 — ضعف الدم وbony necrosis",
        text: "تسليخ الغشاء المخاطي (mucosal stripping) يضعف الدم ويسبب bony necrosis خصوصاً ويا maxillary vestibular incision.",
        source: "mucosal stripping -> bony necrosis especially with vestibular incision",
        lamp: { x: 50, y: 50 },
        zoom: { s: 1.0, ox: 50, oy: 50 },
        overlay: "plate-necrosis"
      },
      {
        photo: "plate",
        targetSeg: 0,
        targetPair: 7,
        title: "المشهد 6: السبب 2 — oral-nasal fistula",
        text: "يزيد بشكل كبير خطر تكون oral-nasal fistula بين تجويف الفم والأنف.",
        source: "substantial increase in likelihood of oral-nasal fistula",
        lamp: { x: 50, y: 50 },
        zoom: { s: 1.0, ox: 50, oy: 50 },
        overlay: "plate-fistula"
      }
    ]
  },

  "p8-t1": {
    studioTitle: "الجبائر الإطباقية والتثبيت عبر الغشاء المخاطي",
    scenes: [
      {
        photo: "splint",
        targetSeg: 0,
        targetPair: 1,
        title: "المشهد 1: دور الـ occlusal splints الآمن",
        text: "الـ occlusal splints مفيدة كلش بإرجاع كسور الـ palate بدون قطع دم الغشاء المخاطي.",
        source: "Occlusal splints extremely useful in reduction of palatal fractures",
        lamp: { x: 50, y: 48 },
        zoom: { s: 1.0, ox: 50, oy: 48 },
        overlay: "splint-role"
      },
      {
        photo: "plate",
        targetSeg: 0,
        targetPair: 2,
        title: "المشهد 2: الخطوة 1 — preoperative impressions",
        text: "نبدي بأخذ طبعات قبل العملية للأسنان.",
        source: "Preoperative impressions are taken",
        lamp: { x: 50, y: 50 },
        zoom: { s: 1.0, ox: 50, oy: 50 },
        overlay: "plate-splint-4steps-1"
      },
      {
        photo: "splint",
        targetSeg: 0,
        targetPair: 3,
        title: "المشهد 3: الخطوة 2 — dental models",
        text: "نصب الطبعات حتى نصنع قوالب جبسية (dental models) تطابق قوس الأسنان.",
        source: "dental models are fabricated",
        lamp: { x: 50, y: 58 },
        zoom: { s: 1.04, ox: 50, oy: 56 },
        overlay: "splint-model-ov"
      },
      {
        photo: "plate",
        targetSeg: 0,
        targetPair: 4,
        title: "المشهد 4: الخطوة 3 — model surgery",
        text: "نسوي model surgery على القوالب حتى نرجع الإطباق الصحيح قبل ما نصنع الجبيرة.",
        source: "appropriate model surgery to reestablish occlusion",
        lamp: { x: 50, y: 50 },
        zoom: { s: 1.0, ox: 50, oy: 50 },
        overlay: "plate-splint-4steps-3"
      },
      {
        photo: "splint",
        targetSeg: 0,
        targetPair: 4,
        title: "المشهد 5: الخطوة 4 — تصنيع الـ splint الشفاف",
        text: "تتصنع الجبيرة الشفافة على القالب المعدّل حتى تثبّت عرض الحنك والإطباق بالعملية.",
        source: "splint fabricated after appropriate model surgery",
        lamp: { x: 50, y: 40 },
        zoom: { s: 1.14, ox: 50, oy: 42 },
        overlay: "splint-step4"
      },
      {
        photo: "palate_plate",
        targetSeg: 0,
        targetPair: 5,
        title: "المشهد 6: التثبيت عبر الغشاء (transmucosal fixation)",
        text: "ونكدر نثبت بـ miniplate مباشرة عبر الغشاء المخاطي على palatal vault حتى نقلل خطر vascular compromise.",
        source: "transmucosal fixation by miniplates decreases risk of vascular compromise",
        lamp: { x: 50, y: 54 },
        zoom: { s: 1.08, ox: 50, oy: 52 },
        overlay: "palate-transmucosal-ov"
      }
    ]
  }
};
