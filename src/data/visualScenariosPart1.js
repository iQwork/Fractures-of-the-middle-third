// Deeply audited 6-7 scene scientific storyboards for pages 1-4.
// Every single scene matches its EXACT image from 18 museum studio photos (or bespoke SVG plate).
// Every scene includes targetSeg (and optional targetPair) to jump straight back to the lecture text.

export const VISUAL_SCENARIOS_1_TO_4 = {
  "p1-t1": {
    studioTitle: "هيكل منتصف الوجه ونظام الدعامات العظمية",
    scenes: [
      {
        photo: "buttresses",
        targetSeg: 0,
        targetPair: 1,
        title: "المشهد 1: منتصف الوجه عظام مرتبطة بـ sutures",
        text: "منتصف الوجه مو عظمة وحدة. هو مجموعة عظام هواي وأغلبها تجي زوج يمين ويسار ومرتبطة ببعض عن طريق sutures.",
        source: "multiple, mostly paired, bones intimately linked by sutures",
        lamp: { x: 46, y: 44 },
        zoom: { s: 1.0, ox: 46, oy: 44 },
        overlay: "midface-zone"
      },
      {
        photo: "lefort",
        targetSeg: 0,
        targetPair: 2,
        title: "المشهد 2: الإسناد من الجمجمة ومن الفك السفلي",
        text: "من فوك وورا مرتبط ومسنود بعظام الـ neurocranium اللي هي frontal bone وsphenoid bone وtemporal bone. ومن جوة إذا المريض عنده أسنان الـ mandible يسنده وقت تتطبق الأسنان.",
        source: "frontal bone, sphenoid bone, temporal bone + mandible via contact of the dental arches",
        lamp: { x: 50, y: 38 },
        zoom: { s: 1.02, ox: 50, oy: 42 },
        overlay: "neurocranium-support"
      },
      {
        photo: "ct_coronal",
        targetSeg: 1,
        targetPair: 1,
        title: "المشهد 3: تجاويف بيها هوا وصفائح رقيقة",
        text: "منتصف الوجه يشبه متاهة تجاويف بيها هوا ما عدا الـ orbits. هاي التجاويف محاطة بـ thin bony lamellae ذات حواف سميكة.",
        source: "labyrinth of air containing cavities, apart from the orbits",
        lamp: { x: 50, y: 50 },
        zoom: { s: 1.0, ox: 50, oy: 50 },
        overlay: "air-cavities"
      },
      {
        photo: "plate",
        targetSeg: 1,
        targetPair: 2,
        title: "المشهد 4: هيكل الأعمدة والدعامات الثلاثية",
        text: "الحواف السميكة تسوي نظام pillars وstays يشبه هيكل بناية. ويتكون من ثلاث مكونات: vertical وhorizontal وsagittal.",
        source: "pillars and stays resembling framework of a building; vertical, horizontal, and sagittal",
        lamp: { x: 50, y: 48 },
        zoom: { s: 1.0, ox: 50, oy: 50 },
        overlay: "plate-buttress-3d"
      },
      {
        photo: "buttresses",
        targetSeg: 2,
        targetPair: 1,
        title: "المشهد 5: الدعامات العمودية الثلاث المزدوجة",
        text: "الأول nasomaxillary من frontal process of maxilla. الثاني zygomatico-maxillary من zygomatico-alveolar crest وجسم وfrontal process مال zygoma. الثالث pterygo-maxillary ورا من junction والـ pterygoid process مال sphenoid.",
        source: "nasomaxillary, zygomatico-maxillary, pterygo-maxillary",
        lamp: { x: 48, y: 52 },
        zoom: { s: 1.06, ox: 48, oy: 52 },
        overlay: "vertical-buttresses"
      },
      {
        photo: "open_bite",
        targetSeg: 2,
        targetPair: 2,
        title: "المشهد 6: انتقال ضغط المضغ إلى قاعدة الجمجمة",
        text: "الدعامات العمودية تطورت حتى تتكيف ويا masticatory forces وتنقل ضغط المضغ من الأسنان لفوك لقاعدة الجمجمة.",
        source: "adaptation to masticatory forces transmitted to the skull base",
        lamp: { x: 42, y: 50 },
        zoom: { s: 1.04, ox: 44, oy: 50 },
        overlay: "masticatory-flow"
      },
      {
        photo: "ct_axial",
        targetSeg: 2,
        targetPair: 3,
        title: "المشهد 7: ضعف المكون الـ sagittal بنص الوجه",
        text: "الدعامات الأفقية تشمل orbital rims وmaxillary alveolus والـ palate وgreater wings of sphenoid وzygomatic arches. أما الـ sagittal فهي zygomatic arches بس بينما مركز منتصف الوجه ما بيه sagittal buttress قوي.",
        source: "horizontal buttresses + sagittal buttresses weakest centrally",
        lamp: { x: 50, y: 46 },
        zoom: { s: 1.0, ox: 50, oy: 48 },
        overlay: "horizontal-sagittal"
      }
    ]
  },

  "p1-t2": {
    studioTitle: "إعادة بناء الدعامات وتروية منتصف الوجه",
    scenes: [
      {
        photo: "orif",
        targetSeg: 0,
        targetPair: 1,
        title: "المشهد 1: الهدف الرئيسي هو إعادة بناء الدعامات",
        text: "الهدف الأول بإصلاح كسور منتصف الوجه هو نرجع نبني الـ buttresses المكسورة باستخدام osteo-synthetic devices مثل الصفائح والبراغي.",
        source: "reconstruction of these buttresses using osteo-synthetic devices",
        lamp: { x: 52, y: 48 },
        zoom: { s: 1.02, ox: 52, oy: 48 },
        overlay: "orif-objective"
      },
      {
        photo: "buttresses",
        targetSeg: 0,
        targetPair: 2,
        title: "المشهد 2: ليش البراغي تنشد بالدعامات فقط؟",
        text: "لأن هاي الـ buttresses تراكيب عظمية قوية وسميكة كفاية حتى تسمح بدخول البراغي وثباتها بأمان.",
        source: "robust-enough bony structures to allow the secure insertion of screws",
        lamp: { x: 50, y: 52 },
        zoom: { s: 1.06, ox: 50, oy: 52 },
        overlay: "screw-grip"
      },
      {
        photo: "ct_axial",
        targetSeg: 0,
        targetPair: 3,
        title: "المشهد 3: الدعامتان المستثناتان من التثبيت الجراحي",
        text: "الاستثناءات هي pterygo-maxillary buttresses والـ sphenoid greater wings لأن مكانهن عميق وما نكدر نوصل إلهم جراحياً.",
        source: "exceptions are pterygo-maxillary buttresses and sphenoid greater wings",
        lamp: { x: 50, y: 58 },
        zoom: { s: 1.04, ox: 50, oy: 56 },
        overlay: "inaccessible-posterior"
      },
      {
        photo: "blood",
        targetSeg: 1,
        targetPair: 1,
        title: "المشهد 4: تروية دموية ممتازة رغم غياب شريان كبير",
        text: "النسبة بين حجم العظم الصغير ومساحة سطحه الكبيرة تنطي منتصف الوجه تروية دموية ممتازة حتى بدون شريان مغذي واحد كبير.",
        source: "small bone volume to large surface area provides excellent blood supply",
        lamp: { x: 52, y: 48 },
        zoom: { s: 1.04, ox: 52, oy: 48 },
        overlay: "blood-supply-ratio"
      },
      {
        photo: "plate",
        targetSeg: 1,
        targetPair: 2,
        title: "المشهد 5: سرعة الالتئام ومقاومة الـ infection",
        text: "نتيجة الدم الغزير كسور منتصف الوجه تلتئم وتتجدد بسرعة وبشكل زين وتقاوم الالتهاب.",
        source: "heal and remodel fast and well and are resistant to infection",
        lamp: { x: 50, y: 50 },
        zoom: { s: 1.0, ox: 50, oy: 50 },
        overlay: "plate-healing-ratio"
      },
      {
        photo: "orif",
        targetSeg: 0,
        targetPair: 1,
        title: "المشهد 6: القاعدة العملية الجراحية",
        text: "نثبت الصفائح بالدعامات السميكة اللي نوصلها ونعوف العميقة ورا والدم الممتاز يساعد الالتئام السريع.",
        source: "Summary of p1-t2 objective and blood supply",
        lamp: { x: 52, y: 48 },
        zoom: { s: 1.0, ox: 52, oy: 48 },
        overlay: "p1t2-summary"
      }
    ]
  },

  "p2-t1": {
    studioTitle: "تأثير التأخير وقائمة عظام منتصف الوجه",
    scenes: [
      {
        photo: "blood",
        targetSeg: 0,
        targetPair: 1,
        title: "المشهد 1: الوجه الآخر للالتئام السريع",
        text: "نفس القدرة الفريدة على الالتئام السريع ممكن تصعّب علاج الكسر وتعقّده إذا تأخرنا بالعلاج.",
        source: "unique healing capacity can also complicate management if there is a delay",
        lamp: { x: 52, y: 50 },
        zoom: { s: 1.02, ox: 52, oy: 50 },
        overlay: "healing-delay"
      },
      {
        photo: "plate",
        targetSeg: 1,
        targetPair: 1,
        title: "المشهد 2: تقسيم العظام العشرة (زوجية ومفردة)",
        text: "هيكل منتصف الوجه يضم 10 بنود مذكورة بالمحاضرة أغلبها مزدوجة يمين ويسار وبس vomer وethmoid مفردات بنص الوجه.",
        source: "The various bones that make up the midfacial skeleton",
        lamp: { x: 50, y: 50 },
        zoom: { s: 1.0, ox: 50, oy: 50 },
        overlay: "plate-bones-10"
      },
      {
        photo: "buttresses",
        targetSeg: 1,
        targetPair: 2,
        title: "المشهد 3: الفك العلوي والخد والقوس الجانبي",
        text: "two maxillae وtwo zygomatic bones وtwo zygomatic processes of temporal bones.",
        source: "Two maxillae, Two zygomatic bones, Two zygomatic processes of temporal bones",
        lamp: { x: 52, y: 52 },
        zoom: { s: 1.04, ox: 52, oy: 52 },
        overlay: "bones-group-a"
      },
      {
        photo: "orbit",
        targetSeg: 1,
        targetPair: 3,
        title: "المشهد 4: عظام الأنف وجدار المحجر الداخلي",
        text: "two nasal bones بجسر الأنف وtwo lacrimal bones بالجهة الداخلية للـ orbit.",
        source: "Two nasal bones, Two lacrimal bones",
        lamp: { x: 40, y: 44 },
        zoom: { s: 1.02, ox: 42, oy: 44 },
        overlay: "bones-group-b"
      },
      {
        photo: "palate",
        targetSeg: 1,
        targetPair: 3,
        title: "المشهد 5: عظام الحنك الخلفية",
        text: "two palatine bones اللي تشكل الجزء الخلفي من قبة الحنك الصلب.",
        source: "Two palatine bones",
        lamp: { x: 50, y: 66 },
        zoom: { s: 1.06, ox: 50, oy: 66 },
        overlay: "bones-palatine"
      },
      {
        photo: "ct_coronal",
        targetSeg: 1,
        targetPair: 4,
        title: "المشهد 6: العظام المفردة والـ inferior conchae",
        text: "بالوسط عدنا vomer وethmoid ويا الـ attached conchae مالته وعلى الجانبين two inferior conchae.",
        source: "The vomer, The ethmoid and its attached conchae, Two inferior conchae",
        lamp: { x: 50, y: 52 },
        zoom: { s: 1.06, ox: 50, oy: 52 },
        overlay: "bones-midline"
      },
      {
        photo: "ct_axial",
        targetSeg: 1,
        targetPair: 5,
        title: "المشهد 7: الصفائح العميقة ورا الفك",
        text: "آخر بند بالقائمة هو pterygoid plates of the sphenoid الواقعة خلف الفك العلوي.",
        source: "The pterygoid plates of the sphenoid",
        lamp: { x: 50, y: 60 },
        zoom: { s: 1.12, ox: 50, oy: 60 },
        overlay: "bones-group-c"
      }
    ]
  },

  "p2-t2": {
    studioTitle: "تاريخ تصنيف Le Fort وكسر Le Fort I وبداية II",
    scenes: [
      {
        photo: "plate",
        targetSeg: 0,
        targetPair: 1,
        title: "المشهد 1: تجارب Rene Le Fort سنة 1901",
        text: "سنة 1901 درس Rene Le Fort جماجم موتى عرضها لضربات أمامية خارجية ووصف ثلاث خطوط أقل مقاومة.",
        source: "first published in 1901, Rene Le Fort, cadaver skulls, external frontal forces",
        lamp: { x: 50, y: 50 },
        zoom: { s: 1.0, ox: 50, oy: 50 },
        overlay: "plate-lefort-1901"
      },
      {
        photo: "lefort",
        targetSeg: 0,
        targetPair: 2,
        title: "المشهد 2: الخطوط الثلاثة Le Fort I وII وIII",
        text: "هاي الخطوط الثلاثة اعتمدت كطريقة بسيطة ومنظمة للتشخيص والعلاج.",
        source: "adopted as Le Fort I, Le Fort II, and Le Fort III",
        lamp: { x: 54, y: 48 },
        zoom: { s: 1.02, ox: 52, oy: 48 },
        overlay: "lefort-all-three"
      },
      {
        photo: "plate",
        targetSeg: 0,
        targetPair: 3,
        title: "المشهد 3: ضربات 1901 مقابل حوادث اليوم",
        text: "Le Fort استخدم ضربات غير حادة مثل wooden clubs وlarge vises بينما gunshots وحوادث السير السريعة اليوم تسوي أنماط مختلفة كلش.",
        source: "wooden clubs, large vises vs gunshots, high-velocity road traffic accidents",
        lamp: { x: 50, y: 50 },
        zoom: { s: 1.0, ox: 50, oy: 50 },
        overlay: "plate-energy-compare"
      },
      {
        photo: "buttresses",
        targetSeg: 1,
        targetPair: 1,
        title: "المشهد 4: كسر Le Fort I الأفقي فوك الجذور",
        text: "كسر Le Fort I هو كسر أفقي يصير من قوة تجي فوك قمم جذور الأسنان العلوية.",
        source: "horizontal fracture caused by a force delivered above the apices of maxillary teeth",
        lamp: { x: 48, y: 66 },
        zoom: { s: 1.08, ox: 48, oy: 66 },
        overlay: "lefort-1-front"
      },
      {
        photo: "ct_axial",
        targetSeg: 1,
        targetPair: 2,
        title: "المشهد 5: مسار Le Fort I من كدام لورا",
        text: "يعبر من pyriform aperture كدام إلى pterygoid plates ورا ويشمل lateral nasal wall وجدران الـ maxillary sinus.",
        source: "pyriform aperture anteriorly to pterygoid plates posteriorly",
        lamp: { x: 50, y: 50 },
        zoom: { s: 1.04, ox: 50, oy: 50 },
        overlay: "lefort-1-axial"
      },
      {
        photo: "lefort",
        targetSeg: 1,
        targetPair: 3,
        title: "المشهد 6: انفصال الـ palate عن باقي الـ maxilla",
        text: "بأبسط عبارة كسر Le Fort I هو انفصال سقف الحنك والأسنان عن باقي الفك العلوي.",
        source: "separation of the palate from the rest of the maxilla",
        lamp: { x: 56, y: 58 },
        zoom: { s: 1.08, ox: 54, oy: 58 },
        overlay: "lefort-1-separation"
      },
      {
        photo: "buttresses",
        targetSeg: 2,
        targetPair: 1,
        title: "المشهد 7: بداية كسر Le Fort II الهرمي",
        text: "Le Fort II كسر هرمي يفصل وسط منتصف الوجه عن cranial base ويبدي من pterygoid plates.",
        source: "pyramidal fracture separating central midface from cranial base",
        lamp: { x: 48, y: 46 },
        zoom: { s: 1.04, ox: 48, oy: 46 },
        overlay: "lefort-2-pyramid-front"
      }
    ]
  },

  "p3-t1": {
    studioTitle: "تتمة كسر Le Fort II وكسر Le Fort III الكامل",
    scenes: [
      {
        photo: "lefort",
        targetSeg: 0,
        targetPair: 1,
        title: "المشهد 1: مسار كسر Le Fort II الهرمي الكامل",
        text: "يكمل من zygomaticomaxillary suture ويعبر من infraorbital rims وينتهي عند nasofrontal suture.",
        source: "zygomaticomaxillary suture through infraorbital rims to nasofrontal suture",
        lamp: { x: 56, y: 42 },
        zoom: { s: 1.06, ox: 54, oy: 44 },
        overlay: "lefort-2-full"
      },
      {
        photo: "buttresses",
        targetSeg: 0,
        targetPair: 2,
        title: "المشهد 2: شنو يبقى سليم بـ Le Fort II؟",
        text: "تبقى الـ zygomas والجهات الجانبية من الـ orbits سليمة بدون انفصال.",
        source: "zygomas and lateral aspects of the orbits are intact",
        lamp: { x: 60, y: 46 },
        zoom: { s: 1.04, ox: 56, oy: 46 },
        overlay: "lefort-2-intact-front"
      },
      {
        photo: "ct_coronal",
        targetSeg: 0,
        targetPair: 3,
        title: "المشهد 3: خطورة Le Fort II وقربه من الدماغ",
        text: "يدل على إصابة أشد ومرتبط بإصابات داخل الدماغ وزيادة نسبة الوفاة.",
        source: "significantly associated with intracranial injuries and increased mortality",
        lamp: { x: 50, y: 26 },
        zoom: { s: 1.0, ox: 50, oy: 30 },
        overlay: "lefort-2-risk"
      },
      {
        photo: "lefort",
        targetSeg: 1,
        targetPair: 1,
        title: "المشهد 4: Le Fort III — انفصال الوجه عن الجمجمة",
        text: "يوصف بـ full craniofacial disjunction يعني منتصف الوجه كله ينفصل عن cranial base.",
        source: "full craniofacial disjunction, entire midface separated from cranial base",
        lamp: { x: 50, y: 38 },
        zoom: { s: 1.0, ox: 50, oy: 40 },
        overlay: "lefort-3-full"
      },
      {
        photo: "orbit",
        targetSeg: 1,
        targetPair: 2,
        title: "المشهد 5: حدود Le Fort III العلوية والجانبية والخلفية",
        text: "من فوك يعبر nasofrontal suture وجدران المحجر والـ zygomaticofrontal sutures. ومن ورا pterygoid plates ومن الجانب zygomatic arches.",
        source: "nasofrontal + orbital walls + ZF sutures + pterygoid plates + zygomatic arches",
        lamp: { x: 50, y: 42 },
        zoom: { s: 1.0, ox: 50, oy: 42 },
        overlay: "lefort-3-orbit-paths"
      },
      {
        photo: "plate",
        targetSeg: 1,
        targetPair: 3,
        title: "المشهد 6: نسبة 9% للنوع النقي وواقع الحوادث",
        text: "الكسر النقي Le Fort III شكل حوالي 9% بس بسلسلة وحدة والغالبية تجي مزيج من Le Fort I وII وZMC وNOE.",
        source: "pure Le Fort III approximately 9%; majority are a combination",
        lamp: { x: 50, y: 50 },
        zoom: { s: 1.0, ox: 50, oy: 50 },
        overlay: "plate-lf3-ratio"
      },
      {
        photo: "ct_axial",
        targetSeg: 1,
        targetPair: 4,
        title: "المشهد 7: ارتباط Le Fort III بإصابات خطيرة بالدماغ",
        text: "ترتبط كسور Le Fort III بإصابات خطيرة داخل الجمجمة.",
        source: "associated with serious intracranial injuries",
        lamp: { x: 50, y: 54 },
        zoom: { s: 1.02, ox: 50, oy: 54 },
        overlay: "lefort-3-cranial-risk"
      }
    ]
  },

  "p3-t2": {
    studioTitle: "تصنيف Hendrickson لكسور الـ palate الستة",
    scenes: [
      {
        photo: "plate",
        targetSeg: 0,
        targetPair: 1,
        title: "المشهد 1: خريطة Hendrickson للأنواع الستة",
        text: "ويا أي كسر Le Fort ممكن ينكسر nasal septum والـ palate وصنف Hendrickson كسور الـ palate لست أنواع.",
        source: "nasal septum and palate; Hendrickson six types",
        lamp: { x: 50, y: 50 },
        zoom: { s: 1.0, ox: 50, oy: 50 },
        overlay: "plate-hendrickson-6"
      },
      {
        photo: "palate",
        targetSeg: 0,
        targetPair: 2,
        title: "المشهد 2: Type I — alveolar",
        text: "النوع الأول يصير بالعظم اللي شايل الأسنان على حافة القوس.",
        source: "Type I: alveolar",
        lamp: { x: 50, y: 24 },
        zoom: { s: 1.04, ox: 50, oy: 32 },
        overlay: "palate-type-1"
      },
      {
        photo: "palate",
        targetSeg: 0,
        targetPair: 2,
        title: "المشهد 3: Type II — sagittal",
        text: "النوع الثاني يمشي بالخط الوسطي مال سقف الحنك.",
        source: "Type II: sagittal",
        lamp: { x: 50, y: 50 },
        zoom: { s: 1.04, ox: 50, oy: 50 },
        overlay: "palate-type-2"
      },
      {
        photo: "ct_coronal",
        targetSeg: 0,
        targetPair: 3,
        title: "المشهد 4: Type III — parasagittal (الأكثر بالبالغين)",
        text: "يمشي بصف الخط الوسطي وهو الأكثر شيوعاً بالبالغين لأن عظم الحنك بصف الوسط أرق من midsagittal buttress.",
        source: "Type III: parasagittal most encountered in adults",
        lamp: { x: 50, y: 78 },
        zoom: { s: 1.12, ox: 50, oy: 78 },
        overlay: "palate-type-3-ct"
      },
      {
        photo: "palate",
        targetSeg: 0,
        targetPair: 2,
        title: "المشهد 5: Type IV — para-alveolar",
        text: "يمشي موازي لحافة الأسنان بس للداخل باتجاه سقف الحنك.",
        source: "Type IV: para-alveolar",
        lamp: { x: 48, y: 44 },
        zoom: { s: 1.04, ox: 48, oy: 48 },
        overlay: "palate-type-4"
      },
      {
        photo: "palate",
        targetSeg: 0,
        targetPair: 2,
        title: "المشهد 6: Type V — comminuted / complex",
        text: "عظم الحنك متفتت لقطع هواي وبخطوط كسر متشابكة.",
        source: "Type V: comminuted/complex",
        lamp: { x: 50, y: 52 },
        zoom: { s: 1.06, ox: 50, oy: 52 },
        overlay: "palate-type-5"
      },
      {
        photo: "palate",
        targetSeg: 0,
        targetPair: 2,
        title: "المشهد 7: Type VI — transverse",
        text: "يقطع سقف الحنك بالعرض من اليمين لليسار.",
        source: "Type VI: transverse",
        lamp: { x: 50, y: 64 },
        zoom: { s: 1.04, ox: 50, oy: 56 },
        overlay: "palate-type-6"
      }
    ]
  },

  "p3-t3": {
    studioTitle: "التشخيص المنهجي والفحص السريري الأولي",
    scenes: [
      {
        photo: "plate",
        targetSeg: 0,
        targetPair: 1,
        title: "المشهد 1: ركيزتان أساسيتان للتشخيص",
        text: "أي إصابة صدمية بالوجه تحتاج فحص سريري كامل وفحص شعاعي كامل.",
        source: "thorough clinical and radiographic examination",
        lamp: { x: 50, y: 50 },
        zoom: { s: 1.0, ox: 50, oy: 50 },
        overlay: "plate-diag-flow"
      },
      {
        photo: "battle_raccoon",
        targetSeg: 0,
        targetPair: 2,
        title: "المشهد 2: الفحص بالنظر (inspection) وباللمس (palpation)",
        text: "نسوي تقييم منهجي لكل أجزاء الوجه بالنظر والجس لهيكل الوجه والتراكيب الداعمة.",
        source: "systematic inspection and palpation of facial skeleton",
        lamp: { x: 46, y: 46 },
        zoom: { s: 1.0, ox: 46, oy: 46 },
        overlay: "diag-inspection-palpation"
      },
      {
        photo: "plate",
        targetSeg: 0,
        targetPair: 3,
        title: "المشهد 3: الأربع علامات بالأنسجة الرخوة",
        text: "لازم نسجل edema وecchymosis وabrasions وlacerations.",
        source: "Edema, ecchymosis, abrasions, and lacerations",
        lamp: { x: 50, y: 50 },
        zoom: { s: 1.0, ox: 50, oy: 50 },
        overlay: "plate-soft-4"
      },
      {
        photo: "orbit",
        targetSeg: 0,
        targetPair: 4,
        title: "المشهد 4: جس الحواف والمفاصل العظمية",
        text: "نجس كل الحواف والنتوءات العظمية والمفاصل حول الوجه والمحجر.",
        source: "All bony projections and articulations should be palpated",
        lamp: { x: 52, y: 50 },
        zoom: { s: 1.04, ox: 52, oy: 50 },
        overlay: "diag-bony-rims"
      },
      {
        photo: "plate",
        targetSeg: 0,
        targetPair: 4,
        title: "المشهد 5: العلامات الثلاث بالجس",
        text: "ندور على steps (درجة بالعظم) وmobility (حركة غير طبيعية) وcrepitus (صوت احتكاك العظم).",
        source: "steps, mobility, or crepitus may indicate a fracture",
        lamp: { x: 50, y: 50 },
        zoom: { s: 1.0, ox: 50, oy: 50 },
        overlay: "plate-palpation-3"
      },
      {
        photo: "globe",
        targetSeg: 0,
        targetPair: 5,
        title: "المشهد 6: الانتقال المباشر لفحص العين",
        text: "لازم بعد هذا نبدأ ocular examination لتقييم النظر وحجم الـ pupil وحركة عضلات العين.",
        source: "An ocular examination should assess...",
        lamp: { x: 48, y: 50 },
        zoom: { s: 1.0, ox: 48, oy: 50 },
        overlay: "diag-eye-lead"
      }
    ]
  },

  "p4-t1": {
    studioTitle: "فحص العين والفرق بين orbital fracture وglobe injury",
    scenes: [
      {
        photo: "globe",
        targetSeg: 0,
        targetPair: 1,
        title: "المشهد 1: الثلاث فحوص الأساسية للعين",
        text: "نقيم visual acuity وpupil size واستجابته للضوء وحركة extraocular muscles.",
        source: "visual acuity, pupil size and reactivity, extraocular muscle movement",
        lamp: { x: 48, y: 50 },
        zoom: { s: 1.02, ox: 48, oy: 50 },
        overlay: "eye-three-checks"
      },
      {
        photo: "ct_coronal",
        targetSeg: 0,
        targetPair: 2,
        title: "المشهد 2: علامات تدل على orbital fracture",
        text: "محدودية حركة extraocular muscles مع binocular diplopia (رؤية مزدوجة بالعينين سوا) تدل على orbital fracture.",
        source: "Extraocular muscle limitation and binocular diplopia -> orbital fracture",
        lamp: { x: 50, y: 44 },
        zoom: { s: 1.06, ox: 50, oy: 42 },
        overlay: "eye-orbital-fx"
      },
      {
        photo: "orbit",
        targetSeg: 0,
        targetPair: 3,
        title: "المشهد 3: البحث عن إصابات مرافقة بالعين نفسها",
        text: "لازم ندور على إصابات عين مرافقة لأن الكسر العظمي ممكن يصاحبه أذى بمقلة العين.",
        source: "Additional concomitant ocular injuries should be sought for",
        lamp: { x: 52, y: 48 },
        zoom: { s: 1.02, ox: 52, oy: 48 },
        overlay: "eye-concomitant"
      },
      {
        photo: "eye_compare",
        targetSeg: 0,
        targetPair: 4,
        title: "المشهد 4: anisocoria وhyphema وmonocular diplopia",
        text: "صورة مباشرة تقارن عين طبيعية بعين بيها anisocoria (فرق بحجم الـ pupil) وhyphema (دم بأسفل الغرفة الأمامية). ويا monocular diplopia تثير الشك بـ globe injury.",
        source: "monocular diplopia, hyphema, or anisocoria -> globe injury",
        lamp: { x: 50, y: 50 },
        zoom: { s: 1.0, ox: 50, oy: 50 },
        overlay: "eye-pupil-compare-ov"
      },
      {
        photo: "plate",
        targetSeg: 0,
        targetPair: 4,
        title: "المشهد 5: مقارنة سريعة بين الاثنين",
        text: "رؤية مزدوجة بالعينين وقيد العضلات = orbital fracture. أما بعين وحدة أو hyphema أو anisocoria = globe injury.",
        source: "orbital fracture vs globe injury summary",
        lamp: { x: 50, y: 50 },
        zoom: { s: 1.0, ox: 50, oy: 50 },
        overlay: "plate-eye-compare"
      },
      {
        photo: "orbit",
        targetSeg: 0,
        targetPair: 6,
        title: "المشهد 6: تقييم طبيب العيون",
        text: "أغلب المختصين يتفقون إن أي مريض عنده orbital trauma لازم يشوفه طبيب عيون متى ما أمكن.",
        source: "ophthalmologic evaluation when possible",
        lamp: { x: 52, y: 48 },
        zoom: { s: 1.0, ox: 52, oy: 48 },
        overlay: "eye-referral"
      }
    ]
  },

  "p4-t2": {
    studioTitle: "الملاحظات السريرية لكسور Le Fort I وLe Fort II",
    scenes: [
      {
        photo: "open_bite",
        targetSeg: 0,
        targetPair: 1,
        title: "المشهد 1: علامات Le Fort I — malocclusion وmobility",
        text: "علامات Le Fort I غالباً خفيفة بس أكثر شغلتين ثابتات هم malocclusion وmaxillary mobility.",
        source: "Malocclusion and maxillary mobility are the most consistent findings",
        lamp: { x: 34, y: 58 },
        zoom: { s: 1.04, ox: 36, oy: 56 },
        overlay: "open-bite-main"
      },
      {
        photo: "open_bite",
        targetSeg: 0,
        targetPair: 2,
        title: "المشهد 2: ليش تصير anterior open bite؟",
        text: "سحب lateral وmedial pterygoid muscles يجر الـ maxilla لورا وجوة فتطبق الأضراس ورا وتظل الأسنان الأمامية مفتوحة (anterior open bite).",
        source: "pterygoid muscles pull maxilla backward and downward -> anterior open bite",
        lamp: { x: 40, y: 56 },
        zoom: { s: 1.14, ox: 40, oy: 56 },
        overlay: "open-bite-mechanism"
      },
      {
        photo: "plate",
        targetSeg: 0,
        targetPair: 3,
        title: "المشهد 3: فحص الحركة باليد (ثلاث أبعاد)",
        text: "نحط السبابة والإبهام ورا على قوس الفك العلوي أو نمسك anterior palate ونحرك بثلاث أبعاد. الألم وقت الجس والإطباق هم علامة ثابتة.",
        source: "thumb & index posteriorly / anterior palate, 3D mobility, pain",
        lamp: { x: 50, y: 50 },
        zoom: { s: 1.0, ox: 50, oy: 50 },
        overlay: "plate-manual-test"
      },
      {
        photo: "palate",
        targetSeg: 0,
        targetPair: 4,
        title: "المشهد 4: كشف كسر الـ palate بالفحص",
        text: "نحاول باليد نوسع أو نضغط القوس بالعرض وندور على palatal ecchymosis اللي تدل على sagittal أو parasagittal fracture.",
        source: "transversely widen/collapse arch + palatal ecchymosis",
        lamp: { x: 50, y: 52 },
        zoom: { s: 1.02, ox: 50, oy: 52 },
        overlay: "lf1-palate-check"
      },
      {
        photo: "buttresses",
        targetSeg: 1,
        targetPair: 1,
        title: "المشهد 5: مناطق التركيز في Le Fort II",
        text: "ورم أكبر بالأنسجة الرخوة ونركز على nasal bridge وorbital rims والـ maxilla مع نفس علامات الفم.",
        source: "extensive soft tissue edema; nasal bridge, orbital rims, maxilla",
        lamp: { x: 50, y: 44 },
        zoom: { s: 1.04, ox: 50, oy: 46 },
        overlay: "lf2-clinical-zones"
      },
      {
        photo: "battle_raccoon",
        targetSeg: 1,
        targetPair: 2,
        title: "المشهد 6: raccoon eye sign وحركة nasofrontal",
        text: "ورم وكدمات حول العينين بالجهتين تسمى raccoon eye sign وتخوفنا من orbital fractures مع mobility وstep-offs بالحافة السفلية وجسر الأنف.",
        source: "raccoon eye sign + mobility/step-offs at infraorbital rims and nasal bridge",
        lamp: { x: 42, y: 36 },
        zoom: { s: 1.12, ox: 42, oy: 36 },
        overlay: "lf2-raccoon-real"
      },
      {
        photo: "orbit",
        targetSeg: 1,
        targetPair: 3,
        title: "المشهد 7: epistaxis وCSF rhinorrhea والخدر",
        text: "الـ epistaxis شائع كلش وممكن CSF rhinorrhea إذا صار dural tear وhypoesthesia of infraorbital nerve شائعة بسبب الورم والضربة على العصب.",
        source: "Epistaxis, CSF rhinorrhea, infraorbital nerve hypoesthesia",
        lamp: { x: 48, y: 66 },
        zoom: { s: 1.06, ox: 48, oy: 66 },
        overlay: "lf2-nerve-foramen"
      }
    ]
  },

  "p4-t3": {
    studioTitle: "الملاحظات السريرية لكسر Le Fort III",
    scenes: [
      {
        photo: "lefort",
        targetSeg: 0,
        targetPair: 1,
        title: "المشهد 1: ليش Le Fort III يحتاج قوة أكبر؟",
        text: "يحتاج قوة أكبر فلهذا يجي ويا إصابات إضافية بالجمجمة والـ orbit والوجه.",
        source: "greater amount of force -> additional cranial, orbital, facial injuries",
        lamp: { x: 48, y: 42 },
        zoom: { s: 1.0, ox: 50, oy: 42 },
        overlay: "lf3-force"
      },
      {
        photo: "battle_raccoon",
        targetSeg: 0,
        targetPair: 2,
        title: "المشهد 2: نفس علامات Le Fort II موجودة",
        text: "كل العلامات اللي تنشاف في Le Fort II موجودة هم في كسر Le Fort III.",
        source: "In addition to findings described for Le Fort II fractures",
        lamp: { x: 44, y: 40 },
        zoom: { s: 1.04, ox: 44, oy: 40 },
        overlay: "lf3-plus-lf2"
      },
      {
        photo: "orbit",
        targetSeg: 0,
        targetPair: 2,
        title: "المشهد 3: حركة zygomaticofrontal وnasofrontal",
        text: "وقت نحرك الـ maxilla باليد نكدر نحس mobility عند zygomaticofrontal sutures وnasofrontal suture.",
        source: "mobility at zygomaticofrontal and nasofrontal sutures",
        lamp: { x: 48, y: 34 },
        zoom: { s: 1.04, ox: 48, oy: 36 },
        overlay: "lf3-mobility-points"
      },
      {
        photo: "plate",
        targetSeg: 0,
        targetPair: 2,
        title: "المشهد 4: الفرق الحاسم عن Le Fort II بالفحص",
        text: "بـ Le Fort II تبقى الـ zygomaticofrontal suture ثابتة. أما بـ Le Fort III فتتحرك ويا الفك.",
        source: "Contrast ZF suture mobility in Le Fort III vs II",
        lamp: { x: 50, y: 50 },
        zoom: { s: 1.0, ox: 50, oy: 50 },
        overlay: "plate-lf2-vs-lf3"
      },
      {
        photo: "ct_axial",
        targetSeg: 0,
        targetPair: 3,
        title: "المشهد 5: ليش مرات ما نحس هاي الحركة؟",
        text: "بسبب frequent comminution ووجود خطوط كسور إضافية ممكن القوة ما تنقل لفوك فما نحس الحركة.",
        source: "frequent comminution and additional fracture patterns",
        lamp: { x: 50, y: 50 },
        zoom: { s: 1.02, ox: 50, oy: 50 },
        overlay: "lf3-comminution"
      },
      {
        photo: "lefort",
        targetSeg: 0,
        targetPair: 3,
        title: "المشهد 6: القاعدة الحذرة بالطوارئ",
        text: "عدم وجود حركة ملموسة عند الـ ZF suture ما ينفي أبداً وجود كسر Le Fort III.",
        source: "Direct continuation into p5-t1",
        lamp: { x: 48, y: 40 },
        zoom: { s: 1.02, ox: 48, oy: 42 },
        overlay: "lf3-takeaway"
      }
    ]
  }
};
