// Exam-Proof MCQ Bank — Pages 1 & 2 (50 Questions: 25 per page)
// Zero commas in Arabic fields, zero forbidden words, balanced correctIndex & levels

export const MCQ_PAGES_1_TO_2 = [
  // ==================== PAGE 1 (25 questions: p1-t1 x15, p1-t2 x10) ====================
  {
    id: "q-p1t1-1",
    page: 1,
    topicId: "p1-t1",
    level: "easy",
    sourcePair: 2,
    sourceKeywords: ["multiple, mostly paired, bones", "sutures"],
    qEn: "How are the multiple mostly paired bones of the midface skeleton joined together?",
    qIq: "العظام المتعددة والأكثرها مزدوجة بهيكل منتصف الوجه شلون مرتبطة ببعضها؟",
    options: [
      "Intimately linked by sutures",
      "Connected by synovial pivot joints",
      "Suspended only by cervical ligaments",
      "Fused by elastic cartilaginous discs"
    ],
    optionsIq: [
      "مرتبطة بشكل وثيق عن طريق الدروز العظمية sutures",
      "متصلة بمفاصل زليلية محورية متحركة",
      "معلقة فقط بأربطة الرقبة الليفية",
      "ملتحمة بأقراص غضروفية مرنة"
    ],
    correctIndex: 0,
    whyCorrectIq: "حسب بداية المحاضرة عظام منتصف الوجه المتعددة وأكثرها مزدوجة مرتبطة ببعضها بشكل وثيق عن طريق الدروز العظمية sutures.",
    whyWrongIq: [
      "هذا هو الوصف الحرفي المذكور بأول سطر بالمحاضرة عن ارتباط عظام نص الوجه.",
      "المفاصل الزليلية المحورية مو موجودة بين عظام منتصف الوجه الثابتة.",
      "أربطة الرقبة ما تربط عظام هيكل منتصف الوجه ببعضها.",
      "ماكو أقراص غضروفية مرنة تلحم عظام منتصف الوجه."
    ]
  },
  {
    id: "q-p1t1-2",
    page: 1,
    topicId: "p1-t1",
    level: "medium",
    sourcePair: 3,
    sourceKeywords: ["neurocranium", "frontal bone", "sphenoid bone", "temporal bone"],
    qEn: "All of the following bones of the neurocranium connect to and support the midface skeleton EXCEPT:",
    qIq: "كل عظام القحف العصبي التالية تتصل بهيكل منتصف الوجه وتدعمه ما عدا واحد شنو هو؟",
    options: [
      "Frontal bone",
      "Occipital bone",
      "Sphenoid bone",
      "Temporal bone"
    ],
    optionsIq: [
      "العظم الجبهي frontal bone",
      "العظم القذالي occipital bone",
      "العظم الوتدي sphenoid bone",
      "العظم الصدغي temporal bone"
    ],
    correctIndex: 1,
    whyCorrectIq: "النص حدد ثلاث عظام فقط من القحف العصبي تدعم منتصف الوجه وهي الجبهي frontal والوتدي sphenoid والصدغي temporal. القذالي occipital يقع بالخلف وما مذكور.",
    whyWrongIq: [
      "العظم الجبهي مذكور حرفياً كأحد عظام القحف العصبي الساندة لمنتصف الوجه.",
      "صحيح هذا هو الاستثناء لأن العظم القذالي مو من العظام الثلاثة المذكورة لدعم منتصف الوجه.",
      "العظم الوتدي مذكور حرفياً من عظام القحف العصبي الداعمة.",
      "العظم الصدغي مذكور حرفياً من عظام القحف العصبي الداعمة."
    ]
  },
  {
    id: "q-p1t1-3",
    page: 1,
    topicId: "p1-t1",
    level: "easy",
    sourcePair: 5,
    sourceKeywords: ["preserved dentition", "mandible", "dental arches"],
    qEn: "In individuals with preserved dentition, which structure provides further support to the midface?",
    qIq: "عند الأشخاص اللي أسنانهم محفوظة وموجودة أي تركيب ينطي دعم إضافي لمنتصف الوجه؟",
    options: [
      "Zygomatic arch via temporalis fascia",
      "Maxillary sinus mucosa via air pressure",
      "Mandible via contact of the dental arches",
      "Nasal septum via ethmoidal cartilage"
    ],
    optionsIq: [
      "قوس الوجنة عن طريق لفافة العضلة الصدغية",
      "مخاطية الجيب الفكي عن طريق ضغط الهوا",
      "الفك السفلي عن طريق تماس أقواس الأسنان",
      "حاجز الأنف عن طريق غضروف الغربال"
    ],
    correctIndex: 2,
    whyCorrectIq: "عند وجود الأسنان المحفوظة الفك السفلي mandible يوفر دعم إضافي لهيكل منتصف الوجه عبر تماس أقواس الأسنان.",
    whyWrongIq: [
      "هذا الخيار مو مذكور كآلية دعم إضافي للأشخاص ذوي الأسنان المحفوظة.",
      "مخاطية الجيب الفكي ما تنطي دعم ميكانيكي إضافي بدل تماس الأسنان.",
      "صحيح هذا هو النص الحرفي لدور الفك السفلي عند وجود أسنان محفوظة.",
      "حاجز الأنف جزء من منتصف الوجه مو مصدر الدعم السفلي المذكور."
    ]
  },
  {
    id: "q-p1t1-4",
    page: 1,
    topicId: "p1-t1",
    level: "hard",
    sourcePair: 5,
    sourceKeywords: ["preserved dentition", "mandible"],
    qEn: "A 72-year-old edentulous patient sustains midface trauma. Compared to a patient with preserved dentition, what specific source of midface support is lost?",
    qIq: "مريض عمره 72 سنة بدون أسنان تعرض لضربة بمنتصف الوجه مقارنة بمريض عنده أسنان شنو الدعم المحدد اللي يفقده؟",
    options: [
      "Support from the sphenoid greater wings",
      "Support from the frontal cranial suture",
      "Support from the temporal mastoid plate",
      "Mandibular support via dental arch contact"
    ],
    optionsIq: [
      "دعم الأجنحة الكبيرة للعظم الوتدي",
      "دعم الدرز الجبهي القحفي",
      "دعم الصفيحة الخشائية للعظم الصدغي",
      "دعم الفك السفلي عن طريق تماس أقواس الأسنان"
    ],
    correctIndex: 3,
    whyCorrectIq: "الدعم اللي ينطيه الفك السفلي يعتمد على وجود أسنان محفوظة preserved dentition وتماس أقواس الأسنان ولهذا المريض الفاقد لأسنانه يفقد هذا الدعم.",
    whyWrongIq: [
      "دعم العظم الوتدي يجي من القحف العصبي وما يتوقف بفقدان الأسنان.",
      "الدرز الجبهي يرتبط بالأعلى وما يعتمد على تماس الأسنان.",
      "العظم الصدغي جزء من القحف العصبي الساند من الأعلى والخلف.",
      "صحيح فقدان الأسنان يلغي تماس أقواس الأسنان اللي يوفر دعم الفك السفلي."
    ]
  },
  {
    id: "q-p1t1-5",
    page: 1,
    topicId: "p1-t1",
    level: "medium",
    sourcePair: 1,
    sourceKeywords: ["labyrinth of air containing cavities", "apart from the orbits"],
    qEn: "The midface skeleton is described as a labyrinth of air-containing cavities apart from which anatomical spaces?",
    qIq: "هيكل منتصف الوجه ينوصف كمتاهة تجاويف مليانة هوا ما عدا أي فراغات تشريحية؟",
    options: [
      "The orbits",
      "The frontal sinuses",
      "The nasal fossae",
      "The maxillary sinuses"
    ],
    optionsIq: [
      "محاجر العين orbits",
      "الجيوب الجبهية",
      "التجاويف الأنفية",
      "الجيوب الفكية"
    ],
    correctIndex: 0,
    whyCorrectIq: "النص يذكر صراحة عبارة apart from the orbits لأن محاجر العين تحتوي مقلة العين والأنسجة الحساسة مو هواء مثل الجيوب الأنفية.",
    whyWrongIq: [
      "صحيح محاجر العين هي الاستثناء الوحيد المذكور حرفياً بالتعريف.",
      "الجيوب الجبهية تجاويف هوائية ضمن العظم الجبهي مو استثناء محاجر العين.",
      "التجاويف الأنفية مملوءة بالهواء وليست مستثناة من ذلك الوصف.",
      "الجيوب الفكية هي أبرز التجاويف المليانة هوا بمنتصف الوجه."
    ]
  },
  {
    id: "q-p1t1-6",
    page: 1,
    topicId: "p1-t1",
    level: "easy",
    sourcePair: 2,
    sourceKeywords: ["pillars and stays", "framework of a building"],
    qEn: "In the architectural analogy used for the midface, what do the thicker bony rims surrounding thin lamellae form?",
    qIq: "بالتشبيه المعماري لمنتصف الوجه الحواف العظمية السميكة المحيطة بالصفائح الرقيقة شنو تكون؟",
    options: [
      "Isolated floating bony islands",
      "Pillars and stays like a building framework",
      "Flexible cartilage plates for chewing",
      "Circular rings protecting only the teeth"
    ],
    optionsIq: [
      "جزر عظمية طافية ومنفصلة",
      "أعمدة ودعامات تشبه هيكل العمارة",
      "صفائح غضروفية مرنة للمضغ",
      "حلقات دائرية تحمي الأسنان فقط"
    ],
    correctIndex: 1,
    whyCorrectIq: "الحواف السميكة تكون نظام من الأعمدة والدعامات pillars and stays تشبه هيكل البناية وموقع وثبات كل قطعة مرتبط بالثانية.",
    whyWrongIq: [
      "الدعامات مو منفصلة بل موقع وثبات كل وحدة مترابط ويا الأخرى.",
      "صحيح هذا هو التشبيه المعماري المذكور حرفياً بالصفحة الأولى.",
      "التشبيه خاص بحواف العظم السميكة مو صفائح غضروفية.",
      "النظام يشمل كل منتصف الوجه مو الأسنان فقط."
    ]
  },
  {
    id: "q-p1t1-7",
    page: 1,
    topicId: "p1-t1",
    level: "easy",
    sourcePair: 4,
    sourceKeywords: ["sagittal component is the weakest"],
    qEn: "Which component of the midface buttress system is the weakest?",
    qIq: "أي مكون من مكونات نظام دعامات منتصف الوجه يُعد الأضعف؟",
    options: [
      "Vertical component",
      "Horizontal component",
      "Sagittal component",
      "Nasomaxillary pillar"
    ],
    optionsIq: [
      "المكون العمودي vertical",
      "المكون الأفقي horizontal",
      "المكون السهمي sagittal",
      "العمود الأنفي الفكي nasomaxillary"
    ],
    correctIndex: 2,
    whyCorrectIq: "النص يؤكد حرفياً إن نظام الدعامات بيه عمودي وأفقي وسهمي وإن المكون السهمي sagittal هو الأضعف بيهم.",
    whyWrongIq: [
      "المكون العمودي قوي ومصمم لنقل قوى المضغ لقاعدة الجمجمة.",
      "المكون الأفقي يشمل حواف المحاجر والحنك وأقواس الوجنة ومو الأضعف.",
      "صحيح السهمي sagittal هو المكون الأضعف المذكور صراحة للامتحان.",
      "الدعامة الأنفية الفكية جزء من النظام العمودي القوي."
    ]
  },
  {
    id: "q-p1t1-8",
    page: 1,
    topicId: "p1-t1",
    level: "medium",
    sourcePair: 2,
    sourceKeywords: ["nasomaxillary", "frontal process of the maxilla"],
    qEn: "The nasomaxillary vertical buttress is formed by which anatomical structure?",
    qIq: "الدعامة العمودية الأنفية الفكية nasomaxillary تتكون من أي تركيب تشريحي؟",
    options: [
      "Zygomatico-alveolar crest",
      "Pterygoid process of sphenoid",
      "Body of the zygoma",
      "Frontal process of the maxilla"
    ],
    optionsIq: [
      "العرف الوجني السنخي",
      "الناتئ الجناحي للعظم الوتدي",
      "جسم عظم الوجنة",
      "الناتئ الجبهي لعظم الفك العلوي"
    ],
    correctIndex: 3,
    whyCorrectIq: "الدعامة الأنفية الفكية nasomaxillary تتكون حرفياً من الناتئ الجبهي لعظم الفك العلوي frontal process of the maxilla.",
    whyWrongIq: [
      "العرف الوجني السنخي يدخل بالدعامة الوجنية الفكية مو الأنفية الفكية.",
      "الناتئ الجناحي للوتدي يكون الدعامة الجناحية الفكية الخلفية.",
      "جسم الوجنة مكون للدعامة الوجنية الفكية.",
      "صحيح الناتئ الجبهي للفك العلوي هو المكون الحرفي للدعامة الأنفية الفكية."
    ]
  },
  {
    id: "q-p1t1-9",
    page: 1,
    topicId: "p1-t1",
    level: "medium",
    sourcePair: 4,
    sourceKeywords: ["zygomatico-maxillary", "zygomatico-alveolar crest", "body", "frontal process of the zygoma"],
    qEn: "Which of the following is NOT part of the zygomatico-maxillary vertical buttress?",
    qIq: "أي واحد من التراكيب التالية مو جزء من الدعامة العمودية الوجنية الفكية؟",
    options: [
      "Frontal process of the maxilla",
      "Zygomatico-alveolar crest",
      "Body of the zygoma",
      "Frontal process of the zygoma"
    ],
    optionsIq: [
      "الناتئ الجبهي لعظم الفك العلوي",
      "العرف الوجني السنخي",
      "جسم عظم الوجنة",
      "الناتئ الجبهي لعظم الوجنة"
    ],
    correctIndex: 0,
    whyCorrectIq: "الدعامة الوجنية الفكية تتكون من العرف الوجني السنخي وجسم الوجنة والناتئ الجبهي للوجنة. الناتئ الجبهي للفك العلوي يتبع الدعامة الأنفية الفكية.",
    whyWrongIq: [
      "صحيح هذا الفخ يبدل بين الناتئ الجبهي للفك العلوي والوجنة.",
      "العرف الوجني السنخي جزء أساسي من الدعامة الوجنية الفكية.",
      "جسم عظم الوجنة مذكور حرفياً ضمن الدعامة الوجنية الفكية.",
      "الناتئ الجبهي للوجنة مذكور حرفياً ضمن الدعامة الوجنية الفكية."
    ]
  },
  {
    id: "q-p1t1-10",
    page: 1,
    topicId: "p1-t1",
    level: "medium",
    sourcePair: 6,
    sourceKeywords: ["pterygo-maxillary", "pterygo-maxillary junction", "pterygoid process"],
    qEn: "The paired pterygo-maxillary vertical buttress is composed of:",
    qIq: "الدعامة العمودية الجناحية الفكية المزدوجة تتكون من شنو؟",
    options: [
      "Maxillary alveolus and hard palate",
      "Pterygo-maxillary junction and pterygoid process of sphenoid",
      "Nasal bones and ethmoid perpendicular plate",
      "Frontal process of maxilla and lacrimal crest"
    ],
    optionsIq: [
      "السنخ الفكي والحنك الصلب",
      "الوصلة الجناحية الفكية والناتئ الجناحي للعظم الوتدي",
      "العظام الأنفية والصفيحة العمودية للغربالي",
      "الناتئ الجبهي للفك العلوي والعرف الدمعي"
    ],
    correctIndex: 1,
    whyCorrectIq: "تتكون الدعامة الجناحية الفكية من الوصلة الجناحية الفكية والناتئ الجناحي للعظم الوتدي sphenoid bone.",
    whyWrongIq: [
      "السنخ والحنك من الدعامات الأفقية مو العمودية الجناحية الفكية.",
      "صحيح هذا هو التركيب التشريحي الحرفي للدعامة الثالثة.",
      "هاي تراكيب أمامية أنفية ما تخص الوصلة الجناحية الخلفية.",
      "الناتئ الجبهي للفك العلوي يخص الدعامة الأنفية الفكية."
    ]
  },
  {
    id: "q-p1t1-11",
    page: 1,
    topicId: "p1-t1",
    level: "easy",
    sourcePair: 7,
    sourceKeywords: ["masticatory forces", "skull base"],
    qEn: "Why did the three paired vertical buttresses of the midface evolve?",
    qIq: "ليش تطورت الدعامات العمودية المزدوجة الثلاثة بمنتصف الوجه؟",
    options: [
      "To house the tear drainage apparatus",
      "To increase the volume of maxillary sinuses",
      "As an adaptation to transmit masticatory forces to the skull base",
      "To protect the mastoid air cells from external trauma"
    ],
    optionsIq: [
      "حتى تحتوي جهاز تصريف الدموع",
      "حتى تكبر حجم الجيوب الفكية",
      "كتكيف لنقل قوى المضغ إلى قاعدة الجمجمة",
      "حتى تحمي الخلايا الهوائية الخشائية من الضربات"
    ],
    correctIndex: 2,
    whyCorrectIq: "الدعامات العمودية تطورت كتكيف لتحمل ونقل قوى المضغ masticatory forces من الأسنان إلى قاعدة الجمجمة.",
    whyWrongIq: [
      "وظيفتها ميكانيكية لنقل القوى مو تصريف الدموع.",
      "الدعامات حواف عظمية سميكة مو غرضها تكبير الجيوب.",
      "صحيح هذا السبب الوظيفي المذكور حرفياً بالصفحة الأولى.",
      "الخلايا الخشائية بالعظم الصدغي بالخلف ومو وظيفة هاي الدعامات."
    ]
  },
  {
    id: "q-p1t1-12",
    page: 1,
    topicId: "p1-t1",
    level: "hard",
    sourcePair: 8,
    sourceKeywords: ["horizontal buttresses", "serrated edges", "greater wings of the sphenoid"],
    qEn: "All of the following are listed as horizontal buttresses of the midface EXCEPT:",
    qIq: "كل التراكيب التالية مذكورة ضمن الدعامات الأفقية لمنتصف الوجه ما عدا واحد شنو هو؟",
    options: [
      "Superior and inferior orbital rims",
      "Maxillary alveolus and palate",
      "Serrated edges of greater wings of sphenoid",
      "Pterygo-maxillary junction"
    ],
    optionsIq: [
      "حافتا محجر العين العلوية والسفلية",
      "العظم السنخي الفكي والحنك",
      "الحواف المسننة للأجنحة الكبيرة للعظم الوتدي",
      "الوصلة الجناحية الفكية"
    ],
    correctIndex: 3,
    whyCorrectIq: "الوصلة الجناحية الفكية pterygo-maxillary junction تتبع الدعامة العمودية الثالثة مو الأفقية.",
    whyWrongIq: [
      "حواف المحجر العلوية والسفلية مذكورة ضمن الدعامات الأفقية.",
      "السنخ الفكي والحنك مذكورين ضمن الدعامات الأفقية.",
      "الحواف المسننة للأجنحة الكبيرة للوتدي مذكورة ضمن الدعامات الأفقية.",
      "صحيح الوصلة الجناحية الفكية عمودية مو أفقية."
    ]
  },
  {
    id: "q-p1t1-13",
    page: 1,
    topicId: "p1-t1",
    level: "hard",
    sourcePair: 9,
    sourceKeywords: ["zygomatic arches", "horizontal buttresses", "sagittal buttresses"],
    qEn: "Which structure is classified as BOTH a horizontal buttress and a sagittal buttress in the midface?",
    qIq: "أي تركيب يُصنف بنفس الوقت كدعامة أفقية وكدعامة سهمية بمنتصف الوجه؟",
    options: [
      "Zygomatic arches",
      "Maxillary palate",
      "Inferior orbital rims",
      "Nasal septum"
    ],
    optionsIq: [
      "أقواس الوجنة zygomatic arches",
      "حنك الفك العلوي",
      "حواف المحجر السفلية",
      "حاجز الأنف"
    ],
    correctIndex: 0,
    whyCorrectIq: "النص يذكر أقواس الوجنة zygomatic arches ضمن قائمة الدعامات الأفقية وهم يذكر إنها تمثل الدعامات السهمية.",
    whyWrongIq: [
      "صحيح أقواس الوجنة مذكورة بالنوعين الأفقي والسهمي معاً.",
      "الحنك مذكور فقط ضمن الدعامات الأفقية.",
      "حواف المحجر السفلية مذكورة فقط ضمن الدعامات الأفقية.",
      "حاجز الأنف مو مذكور كدعامة سهمية قوية."
    ]
  },
  {
    id: "q-p1t1-14",
    page: 1,
    topicId: "p1-t1",
    level: "medium",
    sourcePair: 10,
    sourceKeywords: ["central part of the midface", "lacks a strong sagittal buttress"],
    qEn: "Which region of the midface specifically lacks a strong sagittal buttress?",
    qIq: "أي منطقة بمنتصف الوجه تفتقد بالتحديد لدعامة سهمية قوية؟",
    options: [
      "Lateral zygomatic region",
      "Central part of the midface",
      "Posterior cranial vault",
      "Inferior mandibular border"
    ],
    optionsIq: [
      "المنطقة الوجنية الجانبية",
      "الجزء المركزي من منتصف الوجه",
      "قبة الجمجمة الخلفية",
      "الحافة السفلية للفك السفلي"
    ],
    correctIndex: 1,
    whyCorrectIq: "بينما أقواس الوجنة تشكل الدعامات السهمية بالجانب فالجزء المركزي من منتصف الوجه يفتقد لدعامة سهمية قوية.",
    whyWrongIq: [
      "الجانب بيه أقواس الوجنة اللي تمثل الدعامة السهمية.",
      "صحيح وسط منتصف الوجه يفتقد لدعامة سهمية قوية.",
      "قبة الجمجمة الخلفية مو جزء من منتصف الوجه.",
      "الحافة السفلية للفك السفلي خارج هيكل منتصف الوجه."
    ]
  },
  {
    id: "q-p1t1-15",
    page: 1,
    topicId: "p1-t1",
    level: "medium",
    sourcePair: 2,
    sourceKeywords: ["position and stability", "interrelated"],
    qEn: "Regarding the thick bony rims of the midface framework, how do their position and stability relate to one another?",
    qIq: "بالنسبة للحواف العظمية السميكة بهيكل منتصف الوجه شلون ترتبط مواقعها وثباتيتها ببعضها؟",
    options: [
      "Each buttress stabilizes independently of others",
      "Only the upper rims affect overall stability",
      "The position and stability of each are interrelated",
      "Only the palate determines midface height"
    ],
    optionsIq: [
      "كل دعامة تثبت وحدها بشكل مستقل",
      "بس الحواف العلوية تأثر على الثباتية",
      "موقع وثباتية كل وحدة مترابطة ويا الثانية",
      "بس الحنك يحدد ارتفاع منتصف الوجه"
    ],
    correctIndex: 2,
    whyCorrectIq: "النص يؤكد إن موقع وثباتية كل دعامة من أعمدة منتصف الوجه مترابطة interrelated ويا البقية مثل هيكل العمارة.",
    whyWrongIq: [
      "عكس النص تماماً لأن الدعامات تعتمد على بعضها.",
      "الثباتية مشتركة بين كل الدعامات مو العلوية فقط.",
      "صحيح الترابط بين موقع وثبات الدعامات مبدأ أساسي بإعادة البناء.",
      "الارتفاع العمودي يعتمد على الدعامات العمودية مو الحنك وحده."
    ]
  },
  {
    id: "q-p1t2-1",
    page: 1,
    topicId: "p1-t2",
    level: "easy",
    sourcePair: 2,
    sourceKeywords: ["main objective", "reconstruction of these buttresses", "osteo-synthetic devices"],
    qEn: "What is the main objective of fracture repair of the midface?",
    qIq: "شنو هو الهدف الرئيسي من إصلاح كسور منتصف الوجه؟",
    options: [
      "Removal of all thin sinus walls",
      "Complete obliteration of nasal cavities",
      "Routine extraction of upper molars",
      "Reconstruction of buttresses using osteo-synthetic devices"
    ],
    optionsIq: [
      "إزالة كل جدران الجيوب الرقيقة",
      "سد تجاويف الأنف بالكامل",
      "قلع الأضراس العلوية بشكل روتيني",
      "إعادة بناء الدعامات باستخدام أجهزة تثبيت عظمي صناعية"
    ],
    correctIndex: 3,
    whyCorrectIq: "الهدف الرئيسي هو إعادة بناء الدعامات العظمية باستخدام osteo-synthetic devices مثل الصفائح والبراغي.",
    whyWrongIq: [
      "ما نشيل جدران الجيوب كلها وإنما نعيد بناء الدعامات السميكة.",
      "سد تجاويف الأنف مو هدف إصلاح الكسر.",
      "قلع الأضراس مو هدف جراحة كسور منتصف الوجه.",
      "صحيح إعادة بناء الدعامات بأجهزة التثبيت الصناعية هو الهدف الرئيسي."
    ]
  },
  {
    id: "q-p1t2-2",
    page: 1,
    topicId: "p1-t2",
    level: "easy",
    sourcePair: 3,
    sourceKeywords: ["robust-enough", "secure insertion of screws"],
    qEn: "Why are the midface buttresses targeted for osteo-synthetic fixation?",
    qIq: "ليش نختار دعامات منتصف الوجه بالذات لتثبيت أجهزة الـ osteo-synthetic؟",
    options: [
      "They are robust enough for secure screw insertion",
      "They contain large central nutritive arteries",
      "They are the thinnest lamellae in the skull",
      "They detach easily from the periosteum"
    ],
    optionsIq: [
      "لأنها قوية وسميكة كفاية لتثبيت البراغي بأمان",
      "لأن بيها شرايين مغذية مركزية كبيرة",
      "لأنها أرق صفائح عظمية بالجمجمة",
      "لأنها تنفصل بسهولة عن سمحاق العظم"
    ],
    correctIndex: 0,
    whyCorrectIq: "الدعامات قوية بما يكفي robust-enough حتى تسمح بإدخال وتثبيت البراغي بأمان ومحكم عكس الجدران الرقيقة.",
    whyWrongIq: [
      "صحيح سماكة وقوة الدعامات هي السبب لثبات البراغي.",
      "بالعكس المحاضرة تنفي وجود أوعية مغذية كبيرة بمنتصف الوجه.",
      "الصفائح الرقيقة ما تتحمل البراغي وإنما الحواف السميكة.",
      "انفصال السمحاق مو ميزة لتثبيت البراغي."
    ]
  },
  {
    id: "q-p1t2-3",
    page: 1,
    topicId: "p1-t2",
    level: "hard",
    sourcePair: 4,
    sourceKeywords: ["exceptions", "pterygo-maxillary buttresses", "sphenoid greater wings", "not surgically accessible"],
    qEn: "Which two buttress structures are exceptions to direct screw reconstruction because they are NOT surgically accessible?",
    qIq: "أي تركيبين من الدعامات يُعدان استثناءً من التثبيت المباشر بالبراغي لأنها غير قابلة للوصول جراحياً؟",
    options: [
      "Nasomaxillary buttress and pyriform rim",
      "Pterygo-maxillary buttresses and sphenoid greater wings",
      "Zygomatic arch and inferior orbital rim",
      "Maxillary alveolus and body of zygoma"
    ],
    optionsIq: [
      "الدعامة الأنفية الفكية والحافة الكمثرية",
      "الدعامات الجناحية الفكية والأجنحة الكبيرة للوتدي",
      "قوس الوجنة وحافة المحجر السفلية",
      "السنخ الفكي وجسم عظم الوجنة"
    ],
    correctIndex: 1,
    whyCorrectIq: "النص يحدد استثناءين فقط غير قابلين للوصول جراحياً وهما pterygo-maxillary buttresses و sphenoid greater wings.",
    whyWrongIq: [
      "الدعامة الأنفية الفكية والحافة الكمثرية متاحتان بسهولة للتثبيت.",
      "صحيح هذني الاستثناءين الحرفيين بالصفحة الأولى.",
      "قوس الوجنة وحافة المحجر السفلية نكدر نوصل إلهم جراحياً.",
      "السنخ الفكي وجسم الوجنة مواقع كلاسيكية للصفائح والبراغي."
    ]
  },
  {
    id: "q-p1t2-4",
    page: 1,
    topicId: "p1-t2",
    level: "medium",
    sourcePair: 4,
    sourceKeywords: ["pterygo-maxillary buttresses", "not surgically accessible"],
    qEn: "During surgical planning for a complex Le Fort fracture, a student suggests placing miniplates directly across the pterygo-maxillary buttress. Why is this rejected?",
    qIq: "طالب اقترح نحط صفائح صغيرة مباشرة على الدعامة الجناحية الفكية أثناء عملية لو فورت ليش نرفض هذا الاقتراح؟",
    options: [
      "The bone is completely cartilaginous in adults",
      "Screws there cause immediate orbital blindness",
      "It is not surgically accessible for screw placement",
      "It plays no role in vertical facial support"
    ],
    optionsIq: [
      "لأن العظم يكون غضروفي بالكامل عند البالغين",
      "لأن البراغي هناك تسبب عمى فوري بالعين",
      "لأنها غير قابلة للوصول جراحياً لوضع البراغي",
      "لأن ما إلها أي دور بدعم الوجه العمودي"
    ],
    correctIndex: 2,
    whyCorrectIq: "الدعامة الجناحية الفكية قوية لكنها غير قابلة للوصول جراحياً not surgically accessible ولذلك لا تُرمَّم مباشرة بالصفائح والبراغي.",
    whyWrongIq: [
      "مو غضروفية وإنما عظم قوي وسميك.",
      "هذا مو السبب المذكور بالمحاضرة.",
      "صحيح عدم القدرة على الوصول الجراحي هو السبب الحرفي.",
      "بالعكس هي وحدة من الدعامات العمودية الثلاثة الرئيسية."
    ]
  },
  {
    id: "q-p1t2-5",
    page: 1,
    topicId: "p1-t2",
    level: "easy",
    sourcePair: 2,
    sourceKeywords: ["small bone volume", "large surface area", "excellent blood supply"],
    qEn: "What anatomical ratio gives the midface its excellent blood supply?",
    qIq: "شنو النسبة التشريحية اللي تنطي منتصف الوجه تروية دموية ممتازة؟",
    options: [
      "Large bone volume to small surface area",
      "Equal cortical thickness to marrow space",
      "High fat volume to sparse periosteum",
      "Small bone volume to large surface area"
    ],
    optionsIq: [
      "حجم عظم كبير إلى مساحة سطحية صغيرة",
      "تساوي سماكة القشرة ويا فراغ النخاع",
      "حجم دهن عالي مع سمحاق قليل",
      "حجم عظم صغير إلى مساحة سطحية كبيرة"
    ],
    correctIndex: 3,
    whyCorrectIq: "النسبة بين صغر حجم العظم small bone volume وكبر المساحة السطحية large surface area هي السبب المباشر للتروية الدموية الممتازة.",
    whyWrongIq: [
      "فخ تبديل الكلمات هذا عكس المكتوب بالمحاضرة تماماً.",
      "مو مذكور بالمحاضرة.",
      "مو مذكور بالمحاضرة.",
      "صحيح حجم عظم صغير مقابل مساحة سطحية كبيرة."
    ]
  },
  {
    id: "q-p1t2-6",
    page: 1,
    topicId: "p1-t2",
    level: "medium",
    sourcePair: 3,
    sourceKeywords: ["absence of large nutritive vessels", "excellent blood supply"],
    qEn: "Which statement is TRUE regarding nutritive blood vessels of the midface?",
    qIq: "يا عبارة صح بخصوص الأوعية الدموية المغذية الكبيرة في منتصف الوجه؟",
    options: [
      "Blood supply is excellent despite absence of large nutritive vessels",
      "Healing is slow because large nutritive vessels are absent",
      "Infection is frequent due to poor capillary density",
      "Midface depends on one large single central artery"
    ],
    optionsIq: [
      "التروية ممتازة رغم غياب الأوعية المغذية الكبيرة",
      "الالتئام بطيء بسبب غياب الأوعية المغذية الكبيرة",
      "الالتهاب شائع بسبب قلة الشعيرات الدموية",
      "منتصف الوجه يعتمد على شريان مركزي واحد كبير"
    ],
    correctIndex: 0,
    whyCorrectIq: "المحاضرة تذكر صراحة إن التروية الدموية ممتازة رغم غياب الأوعية المغذية الكبيرة despite the absence of large nutritive vessels.",
    whyWrongIq: [
      "صحيح التروية ممتازة برغم عدم وجود أوعية مغذية كبيرة.",
      "عكس الحقيقة الالتئام سريع وممتاز.",
      "عكس الحقيقة كسور منتصف الوجه مقاومة للالتهاب.",
      "هذا غير صحيح حسب النص."
    ]
  },
  {
    id: "q-p1t2-7",
    page: 1,
    topicId: "p1-t2",
    level: "easy",
    sourcePair: 4,
    sourceKeywords: ["heal and remodel fast", "resistant to infection"],
    qEn: "Because of its excellent blood supply, fractures of the midface generally:",
    qIq: "بسبب التروية الدموية الممتازة كسور منتصف الوجه عموماً شلون تتصرف؟",
    options: [
      "Show frequent non-union and chronic osteomyelitis",
      "Heal and remodel fast and well and resist infection",
      "Require routine vascularized free flaps to heal",
      "Take six months longer than long bones to unite"
    ],
    optionsIq: [
      "تظهر عدم التئام متكرر والتهاب عظم مزمن",
      "تلتئم وتعيد تشكيل نفسها بسرعة وبشكل جيد وتقاوم الالتهاب",
      "تحتاج سدل حرة وعائية بشكل روتيني حتى تلتئم",
      "تاخذ ست أشهر أكثر من العظام الطويلة حتى تلتئم"
    ],
    correctIndex: 1,
    whyCorrectIq: "النتيجة المباشرة للتروية الممتازة إن الكسور تلتئم وتعيد التشكيل بسرعة وبشكل جيد وتكون مقاومة للالتهاب.",
    whyWrongIq: [
      "هذا عكس طبيعة كسور منتصف الوجه.",
      "صحيح هذا هو الاستنتاج الحرفي بآخر سطر بالصفحة الأولى.",
      "السدل الحرة الوعائية غير مطلوبة للشفاء الطبيعي.",
      "المدة الإضافية هاي غير مذكورة وغير صحيحة."
    ]
  },
  {
    id: "q-p1t2-8",
    page: 1,
    topicId: "p1-t2",
    level: "medium",
    sourcePair: 2,
    sourceKeywords: ["osteo-synthetic devices", "sphenoid greater wings"],
    qEn: "Which horizontal buttress is explicitly excluded from direct surgical screw fixation due to inaccessibility?",
    qIq: "يا دعامة أفقية مستثناة صراحة من تثبيت البراغي الجراحي المباشر لعدم إمكانية الوصول إلها؟",
    options: [
      "Inferior orbital rim",
      "Maxillary alveolus",
      "Sphenoid greater wings",
      "Zygomatic arches"
    ],
    optionsIq: [
      "حافة المحجر السفلية",
      "السنخ الفكي العلوي",
      "الأجنحة الكبيرة للعظم الوتدي",
      "أقواس الوجنة"
    ],
    correctIndex: 2,
    whyCorrectIq: "الاستثناءين هما الدعامة الجناحية الفكية العمودية والأجنحة الكبيرة للوتدي sphenoid greater wings الأفقية.",
    whyWrongIq: [
      "حافة المحجر السفلية نثبت بيها صفائح بكثرة مثل Le Fort II.",
      "السنخ الفكي سهل الوصول داخل الفم.",
      "صحيح الأجنحة الكبيرة للوتدي غير قابلة للوصول جراحياً.",
      "أقواس الوجنة يمكن الوصول إلها جراحياً مثل coronal."
    ]
  },
  {
    id: "q-p1t2-9",
    page: 1,
    topicId: "p1-t2",
    level: "hard",
    sourcePair: 1,
    sourceKeywords: ["main objective", "small bone volume"],
    qEn: "In midface anatomy, why does the absence of large nutritive vessels NOT predispose fractures to frequent infection?",
    qIq: "ليش غياب الأوعية المغذية الكبيرة بمنتصف الوجه ما يسبب كثرة التهابات الكسور؟",
    options: [
      "The bone receives no blood and stays sterile",
      "Air in sinuses kills all anaerobic bacteria",
      "Enamel coating blocks microbial invasion",
      "Small volume to large surface ratio ensures rich blood supply"
    ],
    optionsIq: [
      "لأن العظم ما يوصله دم ويبقى معقم",
      "لأن هوا الجيوب يقتل كل البكتيريا اللاهوائية",
      "لأن طبقة المينا تمنع دخول الجراثيم",
      "لأن نسبة الحجم الصغير للمساحة السطحية الكبيرة توفر تروية غنية"
    ],
    correctIndex: 3,
    whyCorrectIq: "رغم غياب الأوعية المغذية الكبيرة فالنسبة بين الحجم الصغير للعظم والمساحة السطحية الكبيرة توفر تروية ممتازة تقاوم الالتهاب.",
    whyWrongIq: [
      "العظم بدون دم يموت ويصير نخر مو يبقى معقم.",
      "هذا غير صحيح علمياً وغير مذكور بالمحاضرة.",
      "المينا تغطي التيجان مو عظام منتصف الوجه.",
      "صحيح هذا السبب المذكور حرفياً بالصفحة الأولى."
    ]
  },
  {
    id: "q-p1t2-10",
    page: 1,
    topicId: "p1-t2",
    level: "medium",
    sourcePair: 3,
    sourceKeywords: ["secure insertion of screws", "robust-enough"],
    qEn: "What physical property of the midface buttresses makes them suitable for osteo-synthetic screw placement?",
    qIq: "شنو الصفة الفيزيائية بدعامات منتصف الوجه اللي تخليها مناسبة لوضع براغي التثبيت؟",
    options: [
      "They are robust-enough thick bony structures",
      "They are composed entirely of cancellous bone",
      "They are hollow thin bony lamellae",
      "They are lined by dense articular hyaline cartilage"
    ],
    optionsIq: [
      "كونها تراكيب عظمية قوية وسميكة بما يكفي",
      "كونها مكونة بالكامل من عظم إسفنجي",
      "كونها صفائح عظمية رقيقة مجوفة",
      "كونها مبطنة بغضروف زجاجي مفصلي سميك"
    ],
    correctIndex: 0,
    whyCorrectIq: "الحواف السميكة للدعامات قوية بما يكفي robust-enough لتثبيت البراغي بشكل محكم وآمن.",
    whyWrongIq: [
      "صحيح المتانة والسماكة هي السبب الحرفي بالمحاضرة.",
      "العظم الإسفنجي وحده ما يضمن ثبات محكم.",
      "الصفائح الرقيقة تنكسر وما تثبت البراغي.",
      "ماكو غضروف مفصلي يبطن الدعامات."
    ]
  },

  // ==================== PAGE 2 (25 questions: p2-t1 x10, p2-t2 x15) ====================
  {
    id: "q-p2t1-1",
    page: 2,
    topicId: "p2-t1",
    level: "easy",
    sourcePair: 2,
    sourceKeywords: ["unique healing capacity", "delay in treatment"],
    qEn: "How can the unique rapid healing capacity of the midface become a clinical disadvantage?",
    qIq: "شلون تكدر قدرة الالتئام السريعة والفريدة بمنتصف الوجه تصير مشكلة داخل العيادة؟",
    options: [
      "It always causes uncontrolled tumor formation",
      "It complicates fracture management if treatment is delayed",
      "It prevents screw threads from holding bone",
      "It eliminates the need for CT imaging"
    ],
    optionsIq: [
      "دائماً تسبب تكون أورام غير مسيطر عليها",
      "تعقد علاج الكسور إذا صار تأخير بالعلاج",
      "تمنع أسنان البراغي من الإمساك بالعظم",
      "تلغي الحاجة للأشعة المقطعية نهائياً"
    ],
    correctIndex: 1,
    whyCorrectIq: "بسبب سرعة الالتئام الممتازة إذا تأخر العلاج يبدي العظم يلحم بوضع غلط ويعقد عملية الإرجاع والتدبير.",
    whyWrongIq: [
      "ماكو أي علاقة بين الالتئام السريع والأورام.",
      "صحيح هذا هو المحذور الحرفي ببداية الصفحة الثانية.",
      "الالتئام السريع ما يمنع ثبات البراغي.",
      "الفحص الشعاعي يبقى ضروري بكل الأحوال."
    ]
  },
  {
    id: "q-p2t1-2",
    page: 2,
    topicId: "p2-t1",
    level: "hard",
    sourcePair: 2,
    sourceKeywords: ["complicate the management", "delay in treatment"],
    qEn: "A patient presents 4 weeks after a displaced midface fracture with no infection. What difficulty does the surgeon anticipate due to midface biology?",
    qIq: "مريض راجع بعد 4 أسابيع من كسر مزاح بمنتصف الوجه وبدون أي التهاب شنو الصعوبة المتوقعة بسبب طبيعة التئام منتصف الوجه؟",
    options: [
      "Severe bone necrosis from lack of blood supply",
      "Chronic osteomyelitis needing lifelong antibiotics",
      "Complicated management and reduction due to rapid healing",
      "Complete dissolution of the pterygoid plates"
    ],
    optionsIq: [
      "نخر عظمي شديد بسبب انعدام التروية",
      "التهاب عظم مزمن يحتاج مضادات مدى الحياة",
      "تعقيد العلاج والإرجاع بسبب سرعة الالتئام",
      "ذوبان كامل للصفائح الجناحية للوتدي"
    ],
    correctIndex: 2,
    whyCorrectIq: "التأخير مع قدرة الالتئام السريعة يخلي الكسور تلتحم مبكراً وتصعب عملية التدبير والإرجاع الجراحي.",
    whyWrongIq: [
      "منتصف الوجه ترويته ممتازة مو منعدمة.",
      "كسور منتصف الوجه مقاومة للالتهاب.",
      "صحيح هذا يربط قدرة الالتئام السريعة بتأخير العلاج.",
      "ماكو ذوبان كامل للصفائح الجناحية."
    ]
  },
  {
    id: "q-p2t1-3",
    page: 2,
    topicId: "p2-t1",
    level: "medium",
    sourcePair: 7,
    sourceKeywords: ["vomer", "ethmoid"],
    qEn: "Which of the following midfacial bones is a SINGLE (unpaired) midline bone?",
    qIq: "أي واحد من عظام منتصف الوجه التالية هو عظم مفرد واحد مو مزدوج؟",
    options: [
      "Lacrimal bone",
      "Palatine bone",
      "Inferior concha",
      "The vomer"
    ],
    optionsIq: [
      "العظم الدمعي lacrimal",
      "العظم الحنكي palatine",
      "القرينة السفلية inferior concha",
      "عظم الميكعة vomer"
    ],
    correctIndex: 3,
    whyCorrectIq: "بقائمة عظام منتصف الوجه بالصفحة الثانية العظام الدمعية والحنكية والقرينات السفلية كلها مزدوجة أما vomer فهو مفرد.",
    whyWrongIq: [
      "مذكور Two lacrimal bones يعني مزدوج.",
      "مذكور Two palatine bones يعني مزدوج.",
      "مذكور Two inferior conchae يعني مزدوج.",
      "صحيح vomer مفرد ويشكل جزء من حاجز الأنف."
    ]
  },
  {
    id: "q-p2t1-4",
    page: 2,
    topicId: "p2-t1",
    level: "easy",
    sourcePair: 9,
    sourceKeywords: ["Two inferior conchae", "ethmoid and its attached conchae"],
    qEn: "According to the midfacial bones list, how are the inferior conchae classified relative to the ethmoid?",
    qIq: "حسب قائمة عظام منتصف الوجه شلون تنذكر القرينات السفلية مقارنة بالعظم الغربالي؟",
    options: [
      "As two separate paired bones distinct from ethmoid",
      "As part of the attached conchae of the ethmoid",
      "As a single unpaired midline sphenoid plate",
      "As paired extensions of the frontal bone"
    ],
    optionsIq: [
      "كعظمين مزدوجين مستقلين عن الغربالي",
      "كجزء من القرينات الملتصقة بالغربالي",
      "كصفيحة وتدية مفردة وسطية",
      "كامتدادات مزدوجة للعظم الجبهي"
    ],
    correctIndex: 0,
    whyCorrectIq: "القائمة تفصل بوضوح بين العظم الغربالي وقريناته الملتصقة وبين two inferior conchae كبند مستقل ومزدوج.",
    whyWrongIq: [
      "صحيح القرينتان السفليتان مستقلتان ومذكورتان كبند منفصل.",
      "هذا خطأ شائع لأن العليا والوسطى ملتصقة بالغربالي مو السفلية.",
      "ما إلها علاقة بالصفيحة الوتدية.",
      "ما إلها علاقة بالعظم الجبهي."
    ]
  },
  {
    id: "q-p2t1-5",
    page: 2,
    topicId: "p2-t1",
    level: "medium",
    sourcePair: 3,
    sourceKeywords: ["zygomatic processes of the temporal bones"],
    qEn: "All of the following are included in the list of bones making up the midfacial skeleton EXCEPT:",
    qIq: "كل العظام التالية مذكورة ضمن قائمة عظام هيكل منتصف الوجه ما عدا واحد شنو هو؟",
    options: [
      "Two nasal bones",
      "The mandible",
      "Two zygomatic processes of the temporal bones",
      "The pterygoid plates of the sphenoid"
    ],
    optionsIq: [
      "عظمان أنفيان",
      "عظم الفك السفلي mandible",
      "ناتئان وجنيان للعظمين الصدغيين",
      "الصفائح الجناحية للعظم الوتدي"
    ],
    correctIndex: 1,
    whyCorrectIq: "الفك السفلي mandible هو الثلث السفلي للوجه مو جزء من الثلث الأوسط. باقي الخيارات كلها مذكورة بالقائمة.",
    whyWrongIq: [
      "مذكور حرفياً Two nasal bones.",
      "صحيح الفك السفلي مو من عظام هيكل منتصف الوجه.",
      "مذكور حرفياً Two zygomatic processes of the temporal bones.",
      "مذكور حرفياً The pterygoid plates of the sphenoid."
    ]
  },
  {
    id: "q-p2t1-6",
    page: 2,
    topicId: "p2-t1",
    level: "easy",
    sourcePair: 1,
    sourceKeywords: ["Two maxillae", "Two zygomatic bones", "Two palatine bones"],
    qEn: "How many bone groups are listed as making up the midfacial skeleton on Page 2?",
    qIq: "كم بند عظمي مذكور بقائمة عظام هيكل منتصف الوجه في الصفحة الثانية؟",
    options: [
      "Six bone groups",
      "Eight bone groups",
      "Ten bone groups",
      "Twelve bone groups"
    ],
    optionsIq: [
      "ستة بنود عظمية",
      "ثمانية بنود عظمية",
      "عشرة بنود عظمية",
      "اثنا عشر بنداً عظمياً"
    ],
    correctIndex: 2,
    whyCorrectIq: "تضم القائمة 10 بنود بالضبط من maxillae وحتى pterygoid plates of the sphenoid.",
    whyWrongIq: [
      "أقل من العدد المذكور بالصفحة الثانية.",
      "أقل من العدد المذكور بالصفحة الثانية.",
      "صحيح القائمة تتكون من 10 بنود نقطية كاملة.",
      "أكثر من العدد المذكور بالصفحة الثانية."
    ]
  },
  {
    id: "q-p2t1-7",
    page: 2,
    topicId: "p2-t1",
    level: "medium",
    sourcePair: 10,
    sourceKeywords: ["pterygoid plates of the sphenoid"],
    qEn: "Which part of the sphenoid bone is explicitly listed among the bones making up the midfacial skeleton?",
    qIq: "أي جزء من العظم الوتدي مذكور صراحة ضمن عظام هيكل منتصف الوجه؟",
    options: [
      "Sella turcica",
      "Lesser wings of sphenoid",
      "Body of sphenoid sinus",
      "Pterygoid plates of the sphenoid"
    ],
    optionsIq: [
      "السرج التركي sella turcica",
      "الأجنحة الصغيرة للوتدي",
      "جسم الجيب الوتدي",
      "الصفائح الجناحية للعظم الوتدي"
    ],
    correctIndex: 3,
    whyCorrectIq: "البند العاشر والأخير بالقائمة هو The pterygoid plates of the sphenoid.",
    whyWrongIq: [
      "السرج التركي بقاعدة الجمجمة ومو بالقائمة.",
      "الأجنحة الصغيرة مو مذكورة بالقائمة.",
      "جسم الجيب الوتدي مو مذكور بالقائمة.",
      "صحيح الصفائح الجناحية هي الجزء المذكور حرفياً."
    ]
  },
  {
    id: "q-p2t1-8",
    page: 2,
    topicId: "p2-t1",
    level: "medium",
    sourcePair: 6,
    sourceKeywords: ["Two lacrimal bones", "Two palatine bones"],
    qEn: "Which pair of bones is explicitly listed between the nasal bones and the vomer in the syllabus?",
    qIq: "أي زوج عظام مذكور بالقائمة بين العظام الأنفية وعظم الميكعة vomer؟",
    options: [
      "Two lacrimal bones",
      "Two temporal bones",
      "Two frontal bones",
      "Two parietal bones"
    ],
    optionsIq: [
      "عظمان دمعيان lacrimal bones",
      "عظمان صدغيان",
      "عظمان جبهيان",
      "عظمان جداريان"
    ],
    correctIndex: 0,
    whyCorrectIq: "الترتيب بالقائمة هو Two nasal bones بعدها Two lacrimal bones بعدها The vomer.",
    whyWrongIq: [
      "صحيح العظمان الدمعيان مذكوران بهذا الموقع بالضبط.",
      "القائمة تذكر النواتئ الوجنية فقط للصدغي ومو العظم كله.",
      "العظم الجبهي من القحف العصبي مو القائمة.",
      "العظم الجداري مو من عظام الوجه."
    ]
  },
  {
    id: "q-p2t1-9",
    page: 2,
    topicId: "p2-t1",
    level: "medium",
    sourcePair: 8,
    sourceKeywords: ["ethmoid and its attached conchae"],
    qEn: "Which midfacial bone is paired with its attached conchae in the anatomical list?",
    qIq: "أي عظم من عظام منتصف الوجه انذكر بالقائمة مع قريناته الملتصقة بيه؟",
    options: [
      "The vomer",
      "The ethmoid",
      "The palatine bone",
      "The zygoma"
    ],
    optionsIq: [
      "عظم الميكعة vomer",
      "العظم الغربالي ethmoid",
      "العظم الحنكي palatine",
      "عظم الوجنة zygoma"
    ],
    correctIndex: 1,
    whyCorrectIq: "البند الثامن بالقائمة هو The ethmoid and its attached conchae.",
    whyWrongIq: [
      "عظم الميكعة ما بيه قرينات ملتصقة.",
      "صحيح العظم الغربالي هو المذكور مع قريناته الملتصقة.",
      "العظم الحنكي ما بيه قرينات ملتصقة.",
      "عظم الوجنة مو جزء من تجويف الأنف."
    ]
  },
  {
    id: "q-p2t1-10",
    page: 2,
    topicId: "p2-t1",
    level: "easy",
    sourcePair: 3,
    sourceKeywords: ["zygomatic processes of the temporal bones"],
    qEn: "Which portion of the temporal bone contributes to the midfacial skeleton list?",
    qIq: "أي جزء من العظم الصدغي يدخل ضمن قائمة عظام منتصف الوجه؟",
    options: [
      "Petrous pyramid",
      "Mastoid process",
      "Zygomatic processes of the temporal bones",
      "Styloid process"
    ],
    optionsIq: [
      "الهرم الصخري",
      "الناتئ الخشائي",
      "الناتئان الوجنيان للعظمين الصدغيين",
      "الناتئ الإبري"
    ],
    correctIndex: 2,
    whyCorrectIq: "البند الثالث بالقائمة يحدد Two zygomatic processes of the temporal bones لأنها تشكل الجزء الخلفي لقوس الوجنة.",
    whyWrongIq: [
      "الهرم الصخري يضم الأذن الداخلية ومو من القائمة.",
      "الناتئ الخشائي خلف الأذن ويخص Battle sign.",
      "صحيح الناتئان الوجنيان هما الجزء المذكور حرفياً.",
      "الناتئ الإبري مو مذكور بالقائمة."
    ]
  },
  {
    id: "q-p2t2-1",
    page: 2,
    topicId: "p2-t2",
    level: "easy",
    sourcePair: 1,
    sourceKeywords: ["first published in 1901", "Le Fort"],
    qEn: "In what year was the classic Le Fort classification system first published?",
    qIq: "بأي سنة انتشر تصنيف لو فورت الكلاسيكي لأول مرة؟",
    options: [
      "1895",
      "1918",
      "1924",
      "1901"
    ],
    optionsIq: [
      "سنة 1895",
      "سنة 1918",
      "سنة 1924",
      "سنة 1901"
    ],
    correctIndex: 3,
    whyCorrectIq: "حسب النص الحرفي نظام لو فورت الكلاسيكي لكسور الفك العلوي انتشر أول مرة سنة 1901.",
    whyWrongIq: [
      "تاريخ خاطئ أقدم من النشر الفعلي.",
      "تاريخ خاطئ متأخر بعد الحرب العالمية الأولى.",
      "تاريخ خاطئ غير مذكور بالمحاضرة.",
      "صحيح سنة 1901 هي السنة المذكورة حرفياً."
    ]
  },
  {
    id: "q-p2t2-2",
    page: 2,
    topicId: "p2-t2",
    level: "easy",
    sourcePair: 3,
    sourceKeywords: ["cadaver skulls", "external frontal forces"],
    qEn: "What experimental specimens and force direction did Rene Le Fort originally use?",
    qIq: "شنو العينات واتجاه القوة اللي استخدمها رينيه لو فورت بتجاربه الأصلية؟",
    options: [
      "Cadaver skulls subjected to external frontal forces",
      "Live animal skulls under lateral compression",
      "3D plastic models struck from behind",
      "Dry mandibular bones subjected to occlusal torque"
    ],
    optionsIq: [
      "جماجم جثث معرضة لقوى أمامية خارجية",
      "جماجم حيوانات حية تحت ضغط جانبي",
      "نماذج بلاستيكية ثلاثية الأبعاد مضروبة من الخلف",
      "عظام فك سفلي جافة معرضة لالتواء إطباقي"
    ],
    correctIndex: 0,
    whyCorrectIq: "درس رينيه لو فورت أنماط الكسور على جماجم جثث cadaver skulls عرضها لقوى أمامية خارجية external frontal forces.",
    whyWrongIq: [
      "صحيح هذا الوصف الحرفي لتجارب لو فورت.",
      "ما استخدم حيوانات حية.",
      "سنة 1901 ما جان اكو نماذج 3D بلاستيكية.",
      "الدراسة كانت على جماجم وفك علوي مو فك سفلي."
    ]
  },
  {
    id: "q-p2t2-3",
    page: 2,
    topicId: "p2-t2",
    level: "medium",
    sourcePair: 4,
    sourceKeywords: ["three lines of least resistance"],
    qEn: "What did Rene Le Fort describe on skulls after applying blunt frontal trauma?",
    qIq: "شنو وصف رينيه لو فورت على الجماجم بعد تطبيق الضربات الأمامية الكليلة؟",
    options: [
      "Six types of palatal vault fractures",
      "Three lines of least resistance",
      "Four vertical masticatory pillars",
      "Two cranial vault suture splits"
    ],
    optionsIq: [
      "ستة أنواع لكسور قبو الحنك",
      "ثلاثة خطوط لأقل مقاومة",
      "أربعة أعمدة مضغ عمودية",
      "انشقاقين بدروز قبة الجمجمة"
    ],
    correctIndex: 1,
    whyCorrectIq: "وصف لو فورت ثلاثة خطوط لأقل مقاومة three lines of least resistance صارت لاحقاً Le Fort I و II و III.",
    whyWrongIq: [
      "ستة أنواع كسور الحنك تعود لـ Hendrickson مو لو فورت.",
      "صحيح ثلاثة خطوط لأقل مقاومة هي أساس التصنيف.",
      "الدعامات العمودية ثلاثة مو أربعة ومو موضوع تجارب لو فورت.",
      "غير مذكور بالمحاضرة."
    ]
  },
  {
    id: "q-p2t2-4",
    page: 2,
    topicId: "p2-t2",
    level: "medium",
    sourcePair: 7,
    sourceKeywords: ["blunt trauma", "wooden clubs", "large vises"],
    qEn: "What instruments did Rene Le Fort use to create blunt trauma in his 1901 experiments?",
    qIq: "أي أدوات استخدمها لو فورت حتى يسوي إصابات كليلة بتجاربه سنة 1901؟",
    options: [
      "Pneumatic surgical saws and drills",
      "High-velocity metal projectiles",
      "Wooden clubs and large vises",
      "Hydraulic automotive crash sleds"
    ],
    optionsIq: [
      "مناشير ومثاقب جراحية هوائية",
      "مقذوفات معدنية عالية السرعة",
      "عصي خشبية وملازم كبيرة",
      "زلاجات تصادم سيارات هيدروليكية"
    ],
    correctIndex: 2,
    whyCorrectIq: "المحاضرة تذكر حرفياً إن لو فورت طبق blunt trauma بعصي خشبية wooden clubs وملازم كبيرة large vises.",
    whyWrongIq: [
      "المناشير الجراحية مو الأدوات المستخدمة.",
      "المقذوفات عالية السرعة مثال على الإصابات الحديثة مو تجاربه.",
      "صحيح عصي خشبية وملازم كبيرة هي الأدوات الحرفية.",
      "ما كانت متوفرة بتجارب سنة 1901."
    ]
  },
  {
    id: "q-p2t2-5",
    page: 2,
    topicId: "p2-t2",
    level: "hard",
    sourcePair: 6,
    sourceKeywords: ["most high-energy injuries today", "do not follow these patterns"],
    qEn: "Why do most modern high-energy midface injuries fail to strictly follow the classic Le Fort I, II, and III lines?",
    qIq: "ليش أغلب إصابات منتصف الوجه الحديثة عالية الطاقة ما تتبع خطوط لو فورت الكلاسيكية بدقة؟",
    options: [
      "Modern human skulls have thicker nasal bones",
      "Le Fort only studied edentulous pediatric skulls",
      "Classic patterns apply only to mandibular angles",
      "Gunshots and high-velocity traffic accidents differ from blunt trauma"
    ],
    optionsIq: [
      "لأن جماجم البشر اليوم عظام أنفها أثخن",
      "لأن لو فورت درس بس جماجم أطفال بلا أسنان",
      "لأن الأنماط الكلاسيكية تنطبق بس على زوايا الفك السفلي",
      "لأن الطلقات وحوادث السير السريعة تختلف عن الإصابات الكليلة"
    ],
    correctIndex: 3,
    whyCorrectIq: "الإصابات الحديثة مثل الطلقات النارية وحوادث السير عالية السرعة تسبب أنماط كسور تختلف بشكل كبير عن تجارب الضرب الكليل بعصي خشبية وملازم.",
    whyWrongIq: [
      "ماكو فرق تطوري بعظام الأنف مذكور بالمحاضرة.",
      "ما ذكر إنه درس جماجم أطفال بلا أسنان.",
      "التصنيف للفك العلوي ومنتصف الوجه مو زاوية الفك السفلي.",
      "صحيح هذا الفرق بين عالية الطاقة والضرب الكليل."
    ]
  },
  {
    id: "q-p2t2-6",
    page: 2,
    topicId: "p2-t2",
    level: "easy",
    sourcePair: 1,
    sourceKeywords: ["Le Fort I fracture", "horizontal fracture"],
    qEn: "Which geometric description accurately matches the Le Fort I fracture?",
    qIq: "أي وصف هندسي يطابق كسر لو فورت الأول بدقة؟",
    options: [
      "Horizontal fracture",
      "Pyramidal fracture",
      "Full craniofacial disjunction",
      "Vertical parasagittal split"
    ],
    optionsIq: [
      "كسر أفقي horizontal",
      "كسر هرمي pyramidal",
      "انفصال قحفي وجهي كامل",
      "انشقاق عمودي مجاور للوسط"
    ],
    correctIndex: 0,
    whyCorrectIq: "كسر لو فورت الأول هو كسر أفقي horizontal fracture يفصل الحنك عن باقي الفك العلوي.",
    whyWrongIq: [
      "صحيح Le Fort I أفقي بينما II هرمي و III انفصال كامل.",
      "الهرمي pyramidal هو كسر لو فورت الثاني.",
      "الانفصال القحفي الوجهي الكامل هو كسر لو فورت الثالث.",
      "هذا يخص كسر الحنك Type III عند هندريكسون."
    ]
  },
  {
    id: "q-p2t2-7",
    page: 2,
    topicId: "p2-t2",
    level: "medium",
    sourcePair: 2,
    sourceKeywords: ["above the apices of the maxillary teeth"],
    qEn: "Where is the force delivered to produce a classic Le Fort I fracture?",
    qIq: "وين تكون القوة موجهة حتى تنتج كسر لو فورت الأول الكلاسيكي؟",
    options: [
      "Directly at the nasofrontal junction",
      "Above the apices of the maxillary teeth",
      "Across the lateral zygomaticofrontal suture",
      "Along the inferior border of the mandible"
    ],
    optionsIq: [
      "مباشرة عند الوصلة الأنفية الجبهية",
      "فوق ذرى جذور أسنان الفك العلوي",
      "عبر الدرز الوجني الجبهي الجانبي",
      "على طول الحافة السفلية للفك السفلي"
    ],
    correctIndex: 1,
    whyCorrectIq: "القوة المسببة لـ Le Fort I تكون فوق ذرى جذور أسنان الفك العلوي above the apices of the maxillary teeth.",
    whyWrongIq: [
      "الضربة عند الوصلة الأنفية الجبهية تخص الكسور الأعلى مثل II أو III.",
      "صحيح فوق ذرى الجذور العلوية هو الموقع الحرفي.",
      "الدرز الوجني الجبهي خاص بـ Le Fort III.",
      "الحافة السفلية للفك السفلي ما تسبب Le Fort I."
    ]
  },
  {
    id: "q-p2t2-8",
    page: 2,
    topicId: "p2-t2",
    level: "medium",
    sourcePair: 3,
    sourceKeywords: ["pyriform aperture", "pterygoid plates"],
    qEn: "Anteriorly and posteriorly, a Le Fort I fracture extends through which two structures respectively?",
    qIq: "من الأمام ومن الخلف على التوالي يمتد كسر لو فورت الأول عبر أي تركيبين؟",
    options: [
      "Nasofrontal suture and zygomatic arches",
      "Infraorbital rims and lateral orbital walls",
      "Pyriform aperture and pterygoid plates",
      "Glabella and mastoid air cells"
    ],
    optionsIq: [
      "الدرز الأنفي الجبهي وأقواس الوجنة",
      "حواف المحجر السفلية والجدران الجانبية للمحجر",
      "الفتحة الكمثرية والصفائح الجناحية",
      "منطقة المقطب والخلايا الهوائية الخشائية"
    ],
    correctIndex: 2,
    whyCorrectIq: "يمتد Le Fort I أمامياً عبر pyriform aperture وخلفياً عبر pterygoid plates.",
    whyWrongIq: [
      "الدرز الأنفي الجبهي وأقواس الوجنة تخص Le Fort III.",
      "حواف المحجر السفلية تخص Le Fort II.",
      "صحيح الفتحة الكمثرية أمامياً والصفائح الجناحية خلفياً.",
      "غير مذكورات بمسار Le Fort I."
    ]
  },
  {
    id: "q-p2t2-9",
    page: 2,
    topicId: "p2-t2",
    level: "hard",
    sourcePair: 5,
    sourceKeywords: ["lateral nasal wall", "medial maxillary sinus wall"],
    qEn: "Which anatomical wall involved in Le Fort I is synonymous with the lateral nasal wall?",
    qIq: "أي جدار تشريحي داخل بكسر لو فورت الأول يعتبر مرادفاً للجدار الجانبي للأنف lateral nasal wall؟",
    options: [
      "Lateral orbital wall",
      "Posterior maxillary sinus wall",
      "Superior floor of the orbit",
      "Medial maxillary sinus wall"
    ],
    optionsIq: [
      "الجدار الجانبي لمحجر العين",
      "الجدار الخلفي للجيب الفكي",
      "السقف العلوي لمحجر العين",
      "الجدار الإنسي للجيب الفكي"
    ],
    correctIndex: 3,
    whyCorrectIq: "المحاضرة تذكر المرادف التشريحي صراحة بين قوسين lateral nasal wall (medial maxillary sinus wall).",
    whyWrongIq: [
      "الجدار الجانبي للمحجر يخص Le Fort III مو الجدار الجانبي للأنف.",
      "الخلفي غير المرادف للجدار الجانبي للأنف.",
      "ماكو علاقة تشريحية بين أرضية المحجر والأنف كجدار جانبي.",
      "صحيح الجدار الإنسي للجيب الفكي هو نفسه الجدار الجانبي للأنف."
    ]
  },
  {
    id: "q-p2t2-10",
    page: 2,
    topicId: "p2-t2",
    level: "medium",
    sourcePair: 5,
    sourceKeywords: ["anterior and lateral maxillary sinus walls"],
    qEn: "Besides the lateral nasal wall, which walls of the maxillary sinus are involved in a Le Fort I fracture?",
    qIq: "بجانب الجدار الجانبي للأنف أي جدران من الجيب الفكي تنكسر في لو فورت الأول؟",
    options: [
      "Anterior and lateral maxillary sinus walls",
      "Only the superior orbital floor roof",
      "Only the ethmoid cribriform roof",
      "Only the sphenoid sinus posterior wall"
    ],
    optionsIq: [
      "الجدارين الأمامي والجانبي للجيب الفكي",
      "بس السقف العلوي لأرضية المحجر",
      "بس سقف الصفيحة المصفوية للغربالي",
      "بس الجدار الخلفي للجيب الوتدي"
    ],
    correctIndex: 0,
    whyCorrectIq: "النص يذكر حرفياً إن Le Fort I يشمل lateral nasal wall والجدارين الأمامي والجانبي للجيب الفكي.",
    whyWrongIq: [
      "صحيح الأمامي والجانبي مذكورين حرفياً بجانب الجدار الإنسي.",
      "أرضية المحجر مو من مسار Le Fort I الكلاسيكي.",
      "الصفيحة المصفوية تخص قاعدة الجمجمة مو Le Fort I.",
      "الجيب الوتدي بالخلف خارج خط Le Fort I."
    ]
  },
  {
    id: "q-p2t2-11",
    page: 2,
    topicId: "p2-t2",
    level: "easy",
    sourcePair: 6,
    sourceKeywords: ["separation of the palate from the rest of the maxilla"],
    qEn: "Simply stated, a Le Fort I fracture represents separation of which two components?",
    qIq: "بأبسط تعبير كسر لو فورت الأول يمثل انفصال شنو عن شنو؟",
    options: [
      "The entire midface from the cranial base",
      "The palate from the rest of the maxilla",
      "The zygoma from the temporal arch",
      "The nasal bones from the frontal bone"
    ],
    optionsIq: [
      "منتصف الوجه كله عن قاعدة الجمجمة",
      "الحنك عن باقي عظم الفك العلوي",
      "الوجنة عن القوس الصدغي",
      "العظام الأنفية عن العظم الجبهي"
    ],
    correctIndex: 1,
    whyCorrectIq: "الجملة الحرفية تقول Simply stated a Le Fort I fracture is the separation of the palate from the rest of the maxilla.",
    whyWrongIq: [
      "هذا تعريف Le Fort III الكامل.",
      "صحيح انفصال الحنك عن باقي الفك العلوي هو Le Fort I.",
      "هذا يخص كسور الوجنة.",
      "هذا يخص الكسور الأنفية العليا أو II/III."
    ]
  },
  {
    id: "q-p2t2-12",
    page: 2,
    topicId: "p2-t2",
    level: "easy",
    sourcePair: 1,
    sourceKeywords: ["Le Fort II fracture", "pyramidal fracture"],
    qEn: "Which fracture is classically termed a pyramidal fracture?",
    qIq: "أي كسر يسمى كلاسيكياً بالكسر الهرمي pyramidal fracture؟",
    options: [
      "Le Fort I",
      "Hendrickson Type I",
      "Le Fort II",
      "Le Fort III"
    ],
    optionsIq: [
      "كسر لو فورت الأول",
      "كسر هندريكسون الأول",
      "كسر لو فورت الثاني",
      "كسر لو فورت الثالث"
    ],
    correctIndex: 2,
    whyCorrectIq: "كسر لو فورت الثاني يوصف حرفياً بأنه كسر هرمي pyramidal fracture.",
    whyWrongIq: [
      "الأول أفقي horizontal مو هرمي.",
      "هذا كسر حنك سنخي مو هرمي.",
      "صحيح الثاني هو الكسر الهرمي.",
      "الثالث انفصال قحفي وجهي كامل."
    ]
  },
  {
    id: "q-p2t2-13",
    page: 2,
    topicId: "p2-t2",
    level: "medium",
    sourcePair: 2,
    sourceKeywords: ["central midface from the cranial base"],
    qEn: "What is separated from the cranial base in a Le Fort II fracture?",
    qIq: "شنو اللي ينفصل عن قاعدة الجمجمة بكسر لو فورت الثاني؟",
    options: [
      "Only the maxillary alveolar ridge",
      "The entire midface including both zygomas",
      "Only the lower third mandibular condyles",
      "The central midface"
    ],
    optionsIq: [
      "بس الحافة السنخية للفك العلوي",
      "منتصف الوجه كله مع عظمي الوجنة",
      "بس لقمتي الثلث السفلي للفك السفلي",
      "منتصف الوجه المركزي central midface"
    ],
    correctIndex: 3,
    whyCorrectIq: "كسر لو فورت الثاني يفصل central midface عن قاعدة الجمجمة بينما عظام الوجنة تبقى سليمة.",
    whyWrongIq: [
      "الحافة السنخية فقط كسر سنخي أو Le Fort I.",
      "هذا وصف Le Fort III وليس الثاني.",
      "الفك السفلي خارج نظام لو فورت.",
      "صحيح central midface هو الفارق الدقيق عن Le Fort III."
    ]
  },
  {
    id: "q-p2t2-14",
    page: 2,
    topicId: "p2-t2",
    level: "hard",
    sourcePair: 8,
    sourceKeywords: ["High-energy traumas", "gunshots", "road traffic accidents"],
    qEn: "Which two examples are specifically cited as modern high-energy traumas causing atypical midface fracture patterns?",
    qIq: "أي مثالين مذكورين صراحة كإصابات عالية الطاقة حديثة تسبب أنماط كسور غير تقليدية؟",
    options: [
      "Gunshots and high-velocity road traffic accidents",
      "Wooden clubs and large mechanical vises",
      "Sports elbow contact and simple fainting falls",
      "Dental extraction force and orthodontic elastics"
    ],
    optionsIq: [
      "الطلقات النارية وحوادث السير عالية السرعة",
      "العصي الخشبية والملازم الميكانيكية الكبيرة",
      "اصطدام المرفق بالرياضة والسقوط البسيط",
      "قوة قلع الأسنان ومطاطات تقويم الأسنان"
    ],
    correctIndex: 0,
    whyCorrectIq: "النص يذكر مثالين حرفيين للإصابات عالية الطاقة هما الطلقات النارية gunshots وحوادث السير عالية السرعة.",
    whyWrongIq: [
      "صحيح هذني المثالين الحرفيين بالصفحة الثانية.",
      "هذني أدوات تجارب لو فورت الكليلة سنة 1901.",
      "مو مذكورات كأمثلة بالمحاضرة.",
      "بعيدات تماماً عن الإصابات عالية الطاقة."
    ]
  },
  {
    id: "q-p2t2-15",
    page: 2,
    topicId: "p2-t2",
    level: "medium",
    sourcePair: 3,
    sourceKeywords: ["Le Fort II", "pterygoid plates"],
    qEn: "Which posterior bony structure is common to the fracture path of Le Fort I, II, AND III?",
    qIq: "أي تركيب عظمي خلفي مشترك بمسار الكسور في لو فورت الأول والثاني والثالث؟",
    options: [
      "Pyriform aperture",
      "Pterygoid plates",
      "Zygomatic arches",
      "Nasofrontal suture"
    ],
    optionsIq: [
      "الفتحة الكمثرية pyriform aperture",
      "الصفائح الجناحية pterygoid plates",
      "أقواس الوجنة zygomatic arches",
      "الدرز الأنفي الجبهي nasofrontal suture"
    ],
    correctIndex: 1,
    whyCorrectIq: "كل كسور لو فورت الأول والثاني والثالث تمر خلفياً عبر الصفائح الجناحية pterygoid plates.",
    whyWrongIq: [
      "الفتحة الكمثرية أمامية بـ Le Fort I مو كل الأنواع.",
      "صحيح الصفائح الجناحية مشتركة بالأنواع الثلاثة.",
      "أقواس الوجنة خاصة بـ Le Fort III مو الأول ولا الثاني.",
      "الدرز الأنفي الجبهي يخص الثاني والثالث مو الأول."
    ]
  }
];
