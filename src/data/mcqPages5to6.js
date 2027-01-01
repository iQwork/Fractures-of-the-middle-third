// Exam-Proof MCQ Bank — Pages 5 & 6 (50 Questions: 25 per page)
// Zero commas in Arabic fields, zero forbidden words, balanced correctIndex & levels

export const MCQ_PAGES_5_TO_6 = [
  // ==================== PAGE 5 (25 questions: p5-t1 x11, p5-t2 x5, p5-t3 x9) ====================
  {
    id: "q-p5t1-1",
    page: 5,
    topicId: "p5-t1",
    level: "easy",
    sourcePair: 2,
    sourceKeywords: ["simple halo test at bedside", "white paper towel"],
    qEn: "Which simple bedside test is used to assess suspicious CSF drainage from the nose or ears?",
    qIq: "يا فحص بسيط يم سرير المريض نستخدمه لفحص تسرب سائل CSF المشبوه من الأنف أو الأذن؟",
    options: [
      "Halo test on a white paper towel",
      "Glucose dipstick on colored gauze",
      "Cold vitality test on incisors",
      "Bimanual submandibular palpation"
    ],
    optionsIq: [
      "فحص الهالة halo test على منشفة ورقية بيضاء",
      "شريط سكر على شاش ملون",
      "فحص برودة على القواطع",
      "جس ثنائي اليد تحت الفك السفلي"
    ],
    correctIndex: 0,
    whyCorrectIq: "يُفحص أي سائل مشبوه بجانب السرير باستخدام halo test على منشفة ورقية بيضاء white paper towel.",
    whyWrongIq: [
      "صحيح هذا هو الفحص السريري البسيط المذكور حرفياً.",
      "فحص السكر غير حساس وغير نوعي والمادة المستخدمة منشفة بيضاء.",
      "فحص حيوية الأسنان ما يخص CSF.",
      "جس الغدة تحت الفك ما يخص CSF."
    ]
  },
  {
    id: "q-p5t1-2",
    page: 5,
    topicId: "p5-t1",
    level: "medium",
    sourcePair: 5,
    sourceKeywords: ["more viscous blood will remain in the center", "CSF will spread more widely"],
    qEn: "In a positive bedside halo sign on a white paper towel, how do blood and CSF distribute?",
    qIq: "بعلامة الهالة الإيجابية على المنشفة الورقية البيضاء شلون يتوزع الدم ويا سائل CSF؟",
    options: [
      "CSF stays in the center while blood spreads widely",
      "More viscous blood remains in the center and CSF spreads more widely",
      "Both fluids coagulate into one identical dark ring",
      "Blood evaporates immediately leaving only dry salt"
    ],
    optionsIq: [
      "سائل CSF يبقى بالنص بينما الدم ينتشر أوسع",
      "الدم الأكثر لزوجة يبقى بالنص و CSF ينتشر أوسع للخارج",
      "الاثنين يتخثرون بحلقة غامقة متطابقة",
      "الدم يتبخر فوراً ويترك ملح جاف فقط"
    ],
    correctIndex: 1,
    whyCorrectIq: "الدم أكثر لزوجة فيبقى بالمركز بينما CSF ينتشر أوسع للخارج مكوناً هالة إيجابية positive halo sign.",
    whyWrongIq: [
      "فخ تبديل الكلمات هذا عكس الفيزياء والمحاضرة.",
      "صحيح الدم بالنص و CSF ينتشر أوسع.",
      "ما يتخثرون بحلقة وحدة متطابقة.",
      "هذا غير صحيح."
    ]
  },
  {
    id: "q-p5t1-3",
    page: 5,
    topicId: "p5-t1",
    level: "easy",
    sourcePair: 6,
    sourceKeywords: ["Battle sign", "ecchymosis overlying the mastoid process"],
    qEn: "What is Battle sign?",
    qIq: "شنو هو تعريف علامة باتل Battle sign؟",
    options: [
      "Bilateral periorbital edema around eyelids",
      "Blood pooling in the anterior eye chamber",
      "Ecchymosis overlying the mastoid process",
      "Watery drainage from the maxillary sinus"
    ],
    optionsIq: [
      "تورم حول العينين بالجهتين",
      "تجمع دم بالغرفة الأمامية للعين",
      "كدمة فوق الناتئ الخشائي mastoid process خلف الأذن",
      "نزول سائل مائي من الجيب الفكي"
    ],
    correctIndex: 2,
    whyCorrectIq: "علامة باتل هي ecchymosis overlying the mastoid process وتدل على كسر بقاعدة الجمجمة.",
    whyWrongIq: [
      "هاي علامة عيون الراكون raccoon eyes.",
      "هاي علامة hyphema.",
      "صحيح كدمة فوق الناتئ الخشائي خلف الأذن.",
      "غير مرتبط بتعريف علامة باتل."
    ]
  },
  {
    id: "q-p5t1-4",
    page: 5,
    topicId: "p5-t1",
    level: "medium",
    sourcePair: 6,
    sourceKeywords: ["skull base fractures", "raccoon eyes", "Battle sign"],
    qEn: "Which pair of clinical signs is specifically indicative of skull base fractures?",
    qIq: "أي زوج علامات داخل العيادة يدل تحديداً على كسور قاعدة الجمجمة؟",
    options: [
      "Palatal ecchymosis and dental crowding",
      "Anterior open bite and gingival swelling",
      "Crepitus and enamel fracture lines",
      "Raccoon eyes and Battle sign"
    ],
    optionsIq: [
      "كدمة الحنك وازدحام الأسنان",
      "عضة مفتوحة أمامية وتورم اللثة",
      "طقطقة عظمية وخطوط تشقق مينا",
      "عيون الراكون وعلامة باتل Battle sign"
    ],
    correctIndex: 3,
    whyCorrectIq: "المحاضرة تذكر raccoon eyes و Battle sign كعلامات إضافية تدل على skull base fractures.",
    whyWrongIq: [
      "هذني ما تدل على كسر قاعدة الجمجمة.",
      "العضة المفتوحة علامة Le Fort I.",
      "مو علامات قاعدة الجمجمة.",
      "صحيح عيون الراكون وعلامة باتل هم الزوج الحرفي."
    ]
  },
  {
    id: "q-p5t1-5",
    page: 5,
    topicId: "p5-t1",
    level: "easy",
    sourcePair: 1,
    sourceKeywords: ["CSF leakage", "nose (rhinorrhea)", "ears (otorrhea)"],
    qEn: "Leakage of CSF from the nose and from the ears are termed respectively:",
    qIq: "تسرب السائل الدماغي الشوكي CSF من الأنف ومن الأذن على التوالي شنو يتسمى؟",
    options: [
      "Rhinorrhea and otorrhea",
      "Otorrhea and rhinorrhea",
      "Epistaxis and hyphema",
      "Anisocoria and diplopia"
    ],
    optionsIq: [
      "rhinorrhea و otorrhea",
      "otorrhea و rhinorrhea",
      "epistaxis و hyphema",
      "anisocoria و diplopia"
    ],
    correctIndex: 0,
    whyCorrectIq: "من الأنف يُسمى rhinorrhea ومن الأذن يُسمى otorrhea.",
    whyWrongIq: [
      "صحيح الترتيب أنف rhinorrhea ثم أذن otorrhea.",
      "فخ عكس الترتيب.",
      "epistaxis نزف أنف و hyphema نزف عين.",
      "هذني علامات بصرية."
    ]
  },
  {
    id: "q-p5t1-6",
    page: 5,
    topicId: "p5-t1",
    level: "medium",
    sourcePair: 1,
    sourceKeywords: ["lacrimal fluid", "blood", "nasal secretions"],
    qEn: "All of the following complicate clinical detection of CSF rhinorrhoea EXCEPT:",
    qIq: "كل السوائل التالية تعقد اكتشاف تسرب CSF من الأنف داخل العيادة ما عدا واحد شنو هو؟",
    options: [
      "Lacrimal fluid",
      "Parotid saliva",
      "Blood",
      "Nasal secretions"
    ],
    optionsIq: [
      "الدموع lacrimal fluid",
      "لعاب الغدة النكفية",
      "الدم",
      "إفرازات الأنف"
    ],
    correctIndex: 1,
    whyCorrectIq: "السوائل الثلاثة المذكورة حرفياً هي lacrimal fluid و blood و nasal secretions.",
    whyWrongIq: [
      "الدموع مذكورة حرفياً كعامل معقد للكشف.",
      "صحيح لعاب النكفية داخل الفم ومو مذكور بتعقيد كشف تسرب الأنف.",
      "الدم مذكور حرفياً.",
      "إفرازات الأنف مذكورة حرفياً."
    ]
  },
  {
    id: "q-p5t1-7",
    page: 5,
    topicId: "p5-t1",
    level: "hard",
    sourcePair: 2,
    sourceKeywords: ["testing for glucose or protein", "neither sensitive nor specific"],
    qEn: "How does the lecture evaluate traditional glucose or protein testing for CSF rhinorrhoea?",
    qIq: "شلون تقيم المحاضرة الطرق التقليدية لفحص السكر أو البروتين بتشخيص CSF rhinorrhoea؟",
    options: [
      "Highly sensitive but moderately specific",
      "Accepted gold standard replacing CT scans",
      "Neither sensitive nor specific",
      "Diagnostic only when bilateral drainage occurs"
    ],
    optionsIq: [
      "حساسة جداً بس نوعيتها متوسطة",
      "المعيار الذهبي البديل للأشعة المقطعية",
      "لا هي حساسة ولا هي نوعية",
      "تشخيصية بس من يصير تسرب بالجهتين"
    ],
    correctIndex: 2,
    whyCorrectIq: "تؤكد المحاضرة حرفياً إن فحص السكر أو البروتين neither sensitive nor specific.",
    whyWrongIq: [
      "خاطئ لأنها غير حساسة وغير نوعية معاً.",
      "أبعد ما يكون عن الصواب.",
      "صحيح لا حساسة ولا نوعية.",
      "الشرط غير مذكور."
    ]
  },
  {
    id: "q-p5t1-8",
    page: 5,
    topicId: "p5-t1",
    level: "easy",
    sourcePair: 3,
    sourceKeywords: ["beta-2 transferrin", "best available diagnostic method"],
    qEn: "Which laboratory marker is accepted as the best available diagnostic method for CSF leakage?",
    qIq: "يا مؤشر مخبري يُقبل كأفضل طريقة تشخيصية متوفرة لتأكيد تسرب CSF؟",
    options: [
      "Serum glucose",
      "Total protein ratio",
      "Salivary amylase",
      "Beta-2 transferrin"
    ],
    optionsIq: [
      "سكر الدم",
      "نسبة البروتين الكلي",
      "أميليز اللعاب",
      "بيتا-2 ترانسفيرين beta-2 transferrin"
    ],
    correctIndex: 3,
    whyCorrectIq: "beta-2 transferrin هو نوع خاص بالدماغ من بروتين الترانسفيرين ويُقبل كأفضل طريقة تشخيصية متوفرة.",
    whyWrongIq: [
      "فحص السكر غير حساس وغير نوعي.",
      "فحص البروتين غير حساس وغير نوعي.",
      "أميليز اللعاب يخص اللعاب مو السائل الدماغي.",
      "صحيح beta-2 transferrin هو المعيار الأفضل."
    ]
  },
  {
    id: "q-p5t1-9",
    page: 5,
    topicId: "p5-t1",
    level: "medium",
    sourcePair: 3,
    sourceKeywords: ["beta-2 transferrin", "brain specific variant of transferrin"],
    qEn: "Why is beta-2 transferrin superior to glucose and protein testing for diagnosing CSF rhinorrhoea?",
    qIq: "ليش فحص beta-2 transferrin يتفوق على فحص السكر والبروتين بتشخيص CSF rhinorrhoea؟",
    options: [
      "It is a brain-specific variant of transferrin",
      "It is found abundantly in normal tears and mucus",
      "It works only on dried paper towels after 48 hours",
      "It requires no laboratory equipment at all"
    ],
    optionsIq: [
      "لأنه نوع خاص بالدماغ من بروتين الترانسفيرين",
      "لأنه موجود بكثرة بالدموع والمخاط الطبيعي",
      "لأنه يشتغل بس على المنشفة الجافة بعد 48 ساعة",
      "لأنه ما يحتاج أي مختبر نهائياً"
    ],
    correctIndex: 0,
    whyCorrectIq: "هو brain specific variant of transferrin فما يختلط ويا الدموع أو إفرازات الأنف أو الدم.",
    whyWrongIq: [
      "صحيح كونه خاص بالدماغ هو سر تفوقه.",
      "لو كان موجود بالدموع والمخاط لصار غير نوعي.",
      "مو مذكور وخطأ.",
      "يحتاج فحص مخبري مو مجرد منشفة."
    ]
  },
  {
    id: "q-p5t1-10",
    page: 5,
    topicId: "p5-t1",
    level: "hard",
    sourcePair: 5,
    sourceKeywords: ["CSF rhinorrhoea is often unilateral"],
    qEn: "A patient with suspected anterior skull base fracture has clear watery discharge from the RIGHT nostril only. Which statement best fits the lecture?",
    qIq: "مريض يشتبه عنده بكسر قاعدة جمجمة أمامية وينزل سائل شفاف من فتحة الأنف اليمنى فقط شنو العبارة اللي تطابق المحاضرة؟",
    options: [
      "This rules out CSF because leakage must be bilateral",
      "This is consistent because CSF rhinorrhoea is often unilateral",
      "This proves an isolated maxillary premolar abscess",
      "This confirms absence of any dural tear"
    ],
    optionsIq: [
      "هذا ينفي CSF لأن التسرب لازم يكون بالجهتين",
      "هذا مطابق لأن تسرب CSF من الأنف غالباً يكون من جهة وحدة",
      "هذا يثبت خراج ضاحك علوي معزول",
      "هذا يؤكد عدم وجود أي تمزق بالأم الجافية"
    ],
    correctIndex: 1,
    whyCorrectIq: "آخر جملة بالفقرة تنص صراحة إن CSF rhinorrhoea is often unilateral.",
    whyWrongIq: [
      "فخ تبديل الكلمات الصحيح هو أحادي الجانب غالباً.",
      "صحيح نزوله من جهة وحدة ما ينفيه بل هو الشكل الشائع.",
      "ماكو علاقة بالخراج السني.",
      "نزول CSF يرفع الشك بتمزق الأم الجافية."
    ]
  },
  {
    id: "q-p5t1-11",
    page: 5,
    topicId: "p5-t1",
    level: "medium",
    sourcePair: 4,
    sourceKeywords: ["blood", "center", "halo sign"],
    qEn: "When a drop of bloody nasal fluid dries on a white paper towel and shows NO outer clear ring (only a uniform dark red spot), the halo test is:",
    qIq: "إذا قطرة سائل دموي من الأنف حطيناها على منشفة بيضاء وبقت بقعة حمراء وحدة بدون حلقة شفافة برة شنو يعني فحص الهالة؟",
    options: [
      "Strongly positive for CSF leakage",
      "Diagnostic for Battle sign",
      "Negative for the classic halo sign",
      "Equivocal for beta-2 transferrin"
    ],
    optionsIq: [
      "إيجابي قوي لتسرب CSF",
      "تشخيصي لعلامة باتل",
      "سلبي بالنسبة لعلامة الهالة الكلاسيكية",
      "مطابق لبيتا-2 ترانسفيرين"
    ],
    correctIndex: 2,
    whyCorrectIq: "الإيجابي positive halo sign يتطلب بقاء الدم بالمركز وانتشار CSF أوسع للخارج كحلقة واضحة.",
    whyWrongIq: [
      "غياب الحلقة الأوسع يعني غياب علامة الهالة.",
      "علامة باتل كدمة خلف الأذن مو فحص ورقة.",
      "صحيح عدم انتشار حلقة خارجية يعني علامة هالة سلبية.",
      "فحص الهالة ما يعادل beta-2 transferrin."
    ]
  },
  {
    id: "q-p5t2-1",
    page: 5,
    topicId: "p5-t2",
    level: "easy",
    sourcePair: 1,
    sourceKeywords: ["thin-cut (1.0 to 2.0 mm) CT"],
    qEn: "What slice thickness is recommended for thin-cut CT radiographic examination of midface fractures?",
    qIq: "شنو سماكة المقاطع المطلوبة بالأشعة المقطعية الدقيقة thin-cut CT لكسور منتصف الوجه؟",
    options: [
      "0.1 to 0.2 mm",
      "5.0 to 8.0 mm",
      "10.0 to 12.0 mm",
      "1.0 to 2.0 mm"
    ],
    optionsIq: [
      "0.1 إلى 0.2 ملم",
      "5.0 إلى 8.0 ملم",
      "10.0 إلى 12.0 ملم",
      "1.0 إلى 2.0 ملم"
    ],
    correctIndex: 3,
    whyCorrectIq: "الرقم الحرفي بالمحاضرة هو thin-cut (1.0 to 2.0 mm) CT.",
    whyWrongIq: [
      "أدق بـ 10 مرات من الرقم المذكور.",
      "أسمك بكثير وتضيع التفاصيل الدقيقة للكسور.",
      "سميكة جداً لمنتصف الوجه.",
      "صحيح 1.0 إلى 2.0 ملم."
    ]
  },
  {
    id: "q-p5t2-2",
    page: 5,
    topicId: "p5-t2",
    level: "easy",
    sourcePair: 2,
    sourceKeywords: ["minimum of axial and coronal sections"],
    qEn: "What is the MINIMUM set of CT planes required for evaluating midface fractures?",
    qIq: "شنو الحد الأدنى من مقاطع الأشعة المقطعية المطلوبة لتقييم كسور منتصف الوجه؟",
    options: [
      "Axial and coronal sections",
      "Sagittal section only",
      "Panoramic radiograph only",
      "Waters view and occlusal film"
    ],
    optionsIq: [
      "مقاطع محورية axial وتاجية coronal",
      "مقطع سهمي sagittal فقط",
      "أشعة بانوراما فقط",
      "صورة واترز وفيلم إطباقي فقط"
    ],
    correctIndex: 0,
    whyCorrectIq: "تنص المحاضرة على minimum of axial and coronal sections.",
    whyWrongIq: [
      "صحيح المحوري والتاجي كحد أدنى.",
      "السهمي وحده مو الحد الأدنى المذكور.",
      "البانوراما مو كافية لتشخيص كسور منتصف الوجه.",
      "مو بديل عن الـ CT بمقاطع محورية وتاجية."
    ]
  },
  {
    id: "q-p5t2-3",
    page: 5,
    topicId: "p5-t2",
    level: "medium",
    sourcePair: 3,
    sourceKeywords: ["3D CT reconstruction", "aid in treatment planning"],
    qEn: "What is the primary role of 3D CT reconstruction in midface fracture evaluation?",
    qIq: "شنو الدور الرئيسي لإعادة البناء ثلاثي الأبعاد 3D CT بتقييم كسور منتصف الوجه؟",
    options: [
      "It completely replaces axial and coronal slices",
      "It provides additional information that may aid in treatment planning",
      "It measures beta-2 transferrin directly in sinus fluid",
      "It eliminates the need for clinical ocular testing"
    ],
    optionsIq: [
      "يلغي الحاجة للمقاطع المحورية والتاجية بالكامل",
      "ينطي معلومات إضافية ممكن تساعد بتخطيط العلاج",
      "يقيس بيتا-2 ترانسفيرين مباشرة داخل الجيب",
      "يلغي الحاجة لفحص العين داخل العيادة"
    ],
    correctIndex: 1,
    whyCorrectIq: "توفر 3D CT reconstruction معلومات إضافية تساعد في treatment planning دون أن تغني عن المقاطع الأساسية.",
    whyWrongIq: [
      "لا تغني عن الحد الأدنى axial و coronal.",
      "صحيح تساعد كمعلومة إضافية بتخطيط العلاج.",
      "الأشعة ما تقيس البروتينات المخبرية.",
      "الأشعة ما تلغي فحص العين."
    ]
  },
  {
    id: "q-p5t2-4",
    page: 5,
    topicId: "p5-t2",
    level: "medium",
    sourcePair: 4,
    sourceKeywords: ["skeletal buttresses", "posterior region of the maxilla", "pterygoid plates"],
    qEn: "When reviewing CT scans of midface trauma, special attention should be paid to which anatomical structures?",
    qIq: "عند قراءة الأشعة المقطعية لكسور منتصف الوجه وين لازم نركز انتباهنا؟",
    options: [
      "Only the maxillary incisor pulp chambers",
      "Only the mandibular condylar neck",
      "Skeletal buttresses, posterior maxilla, and pterygoid plates",
      "Only the frontal hair follicle depth"
    ],
    optionsIq: [
      "بس حجيرات لب القواطع العلوية",
      "بس عنق لقمة الفك السفلي",
      "الدعامات الهيكلية والمنطقة الخلفية للفك العلوي والصفائح الجناحية",
      "بس عمق بصيلات شعر الجبهة"
    ],
    correctIndex: 2,
    whyCorrectIq: "آخر جملة بالفقرة تحدد الانتباه إلى skeletal buttresses و posterior region of the maxilla و pterygoid plates.",
    whyWrongIq: [
      "بعيد عن هدف الأشعة المقطعية.",
      "الفك السفلي مو محور كسور منتصف الوجه هنا.",
      "صحيح هاي المناطق الثلاث المذكورة حرفياً.",
      "غير منطقي."
    ]
  },
  {
    id: "q-p5t2-5",
    page: 5,
    topicId: "p5-t2",
    level: "hard",
    sourcePair: 1,
    sourceKeywords: ["thin-cut", "axial and coronal", "3D CT"],
    qEn: "A hospital offers a 6.0 mm axial-only CT scan for a suspected Le Fort II fracture. Why is this protocol inadequate?",
    qIq: "مستشفى سوى CT بسمك 6 ملم وبمقطع محوري فقط لحالة لو فورت الثاني ليش هذا البروتوكول غير كافي؟",
    options: [
      "Because Le Fort II requires MRI instead of CT",
      "Because slice thickness should exceed 10 mm",
      "Because only panoramic films show pterygoid plates",
      "Because midface CT requires 1.0–2.0 mm cuts with both axial and coronal views"
    ],
    optionsIq: [
      "لأن لو فورت الثاني يحتاج رنين بدل CT",
      "لأن سماكة المقاطع لازم تزيد عن 10 ملم",
      "لأن بس البانوراما تبين الصفائح الجناحية",
      "لأن CT منتصف الوجه يحتاج مقاطع 1.0–2.0 ملم محورية وتاجية"
    ],
    correctIndex: 3,
    whyCorrectIq: "البروتوكول الصح يحتاج thin-cut 1.0 إلى 2.0 ملم مع حد أدنى axial و coronal معاً.",
    whyWrongIq: [
      "الرنين مو المعيار المذكور لكسور عظم منتصف الوجه.",
      "السماكة المطلوبة أرق مو أسمك.",
      "البانوراما ما تشخص الصفائح الجناحية بوضوح.",
      "صحيح هذا يجمع شرطي السماكة والمقطعين."
    ]
  },
  {
    id: "q-p5t3-1",
    page: 5,
    topicId: "p5-t3",
    level: "medium",
    sourcePair: 2,
    sourceKeywords: ["concomitant neurosurgical trauma", "stabilized", "edema from the initial insult has subsided"],
    qEn: "With concomitant neurosurgical trauma and other injuries, when is surgical repair of Le Fort fractures recommended?",
    qIq: "مع وجود إصابات عصبية دماغية مرافقة وإصابات ثانية متى ينصح بإصلاح كسور لو فورت جراحياً؟",
    options: [
      "Once the patient is stabilized and initial edema has subsided",
      "Always within 30 minutes of emergency arrival",
      "After exactly 6 months of healing",
      "Only after permanent teeth fully erupt"
    ],
    optionsIq: [
      "بعد ما يستقر المريض ويخف التورم الأولي",
      "دائماً خلال 30 دقيقة من الوصول للطوارئ",
      "بعد 6 أشهر بالضبط من الالتئام",
      "فقط بعد بزوغ كل الأسنان الدائمة"
    ],
    correctIndex: 0,
    whyCorrectIq: "بسبب الإصابات العصبية والمرافقة يُنصح بالعلاج بعد استقرار المريض وخفة التورم الناتج عن الضربة الأولى.",
    whyWrongIq: [
      "صحيح الاستقرار وخفة التورم شرطان أساسيان.",
      "التدخل الفوري مع إصابة دماغية غير مستقرة خطر.",
      "الانتظار 6 أشهر يخلي العظم يلحم غلط وصعب فكه.",
      "ما إله علاقة ببزوغ الأسنان."
    ]
  },
  {
    id: "q-p5t3-2",
    page: 5,
    topicId: "p5-t3",
    level: "easy",
    sourcePair: 3,
    sourceKeywords: ["ideal management", "within 10 to 14 days"],
    qEn: "Within what ideal time window is management of Le Fort fractures best performed?",
    qIq: "ضمن أي فترة زمنية مثالية يكون علاج كسور لو فورت هو الأفضل؟",
    options: [
      "Within 2 to 3 days only",
      "Within 10 to 14 days",
      "Within 30 to 45 days",
      "Within 6 to 8 weeks"
    ],
    optionsIq: [
      "خلال 2 إلى 3 أيام فقط",
      "خلال 10 إلى 14 يوم",
      "خلال 30 إلى 45 يوم",
      "خلال 6 إلى 8 أسابيع"
    ],
    correctIndex: 1,
    whyCorrectIq: "الفترة المثالية الحرفية بالمحاضرة هي within 10 to 14 days.",
    whyWrongIq: [
      "مو المدة الحرفية المذكورة.",
      "صحيح 10 إلى 14 يوم هي الفترة المثالية.",
      "بعدها يصعب جداً فك انحشار الفك.",
      "متأخر جداً وبداية التئام صعب الفك."
    ]
  },
  {
    id: "q-p5t3-3",
    page: 5,
    topicId: "p5-t3",
    level: "hard",
    sourcePair: 4,
    sourceKeywords: ["After this time period", "disimpact the maxilla", "optimal soft tissue drape"],
    qEn: "What two specific surgical challenges arise if Le Fort fracture repair is delayed beyond 10 to 14 days?",
    qIq: "شنو التحديين الجراحيين اللي يظهرون إذا تأخر إصلاح كسر لو فورت بعد 10 إلى 14 يوم؟",
    options: [
      "Complete loss of tooth enamel and salivary cysts",
      "Permanent inability to perform CT imaging",
      "Difficulty disimpacting maxilla and achieving optimal soft tissue drape",
      "Immediate necrosis of both mandibular condyles"
    ],
    optionsIq: [
      "فقدان كامل لمينا الأسنان وأكياس لعابية",
      "عدم القدرة الدائمة على عمل أشعة مقطعية",
      "صعوبة فك انحشار الفك وتأمين استقرار مثالي للأنسجة الرخوة",
      "نخر فوري للقمتي الفك السفلي"
    ],
    correctIndex: 2,
    whyCorrectIq: "بعد مرور 10 إلى 14 يوم يصير صعب جداً disimpact the maxilla والحصول على optimal soft tissue drape.",
    whyWrongIq: [
      "ما يصير فقدان مينا أو أكياس لعابية.",
      "الأشعة المقطعية ممكنة دائماً.",
      "صحيح هذني العاقبتين الحرفيتين بالصفحة الخامسة.",
      "الفك السفلي ما يتأثر بهذا النخر."
    ]
  },
  {
    id: "q-p5t3-4",
    page: 5,
    topicId: "p5-t3",
    level: "easy",
    sourcePair: 1,
    sourceKeywords: ["isolated Le Fort I fracture", "maxillary vestibular incision"],
    qEn: "Which surgical incision provides the initial exposure for treating an isolated Le Fort I fracture?",
    qIq: "يا شق جراحي يوفر الكشف الأولي لعلاج كسر لو فورت الأول المعزول؟",
    options: [
      "Coronal scalp incision",
      "Subciliary eyelid incision",
      "Pre-auricular skin incision",
      "Maxillary vestibular incision"
    ],
    optionsIq: [
      "شق إكليلي بفروة الرأس",
      "شق تحت الرموش بالجفن",
      "شق أمام الأذن بالجلد",
      "شق دهليز الفك العلوي maxillary vestibular incision"
    ],
    correctIndex: 3,
    whyCorrectIq: "علاج Le Fort I المعزول يبدي بـ adequate exposure via a maxillary vestibular incision.",
    whyWrongIq: [
      "الإكليلي يُستخدم لـ Le Fort II و III مو I المعزول.",
      "تحت الرموش للوصول لحافة المحجر السفلية.",
      "أمام الأذن لمفصل الفك السفلي.",
      "صحيح شق دهليز الفك العلوي هو المدخل الأساسي لـ Le Fort I."
    ]
  },
  {
    id: "q-p5t3-5",
    page: 5,
    topicId: "p5-t3",
    level: "medium",
    sourcePair: 3,
    sourceKeywords: ["Rowe maxillary disimpaction forceps", "Hayton-Williams forceps"],
    qEn: "Which pair of forceps is specifically named for mobilizing and disimpacting the maxilla in Le Fort I?",
    qIq: "أي زوج ملاقط مذكور بالاسم لتحريك وفك انحشار الفك العلوي بـ Le Fort I؟",
    options: [
      "Rowe and Hayton-Williams forceps",
      "Cryer and Winter elevators",
      "Adson and Allis tissue clamps",
      "Kelly and Mosquito hemostats"
    ],
    optionsIq: [
      "ملقط Rowe وملقط Hayton-Williams",
      "رافعات Cryer و Winter",
      "ملاقط أنسجة Adson و Allis",
      "ملقطي إرقاء Kelly و Mosquito"
    ],
    correctIndex: 0,
    whyCorrectIq: "تذكر المحاضرة Rowe maxillary disimpaction forceps و Hayton-Williams forceps.",
    whyWrongIq: [
      "صحيح هذني الملقطين الحرفيين بالمحاضرة.",
      "هذني روافع قلع جذور.",
      "هذني ملاقط مسك أنسجة رخوة.",
      "هذني ملاقط إرقاء نزف."
    ]
  },
  {
    id: "q-p5t3-6",
    page: 5,
    topicId: "p5-t3",
    level: "medium",
    sourcePair: 2,
    sourceKeywords: ["Mobilization of the maxilla", "delayed treatment"],
    qEn: "When is mobilization of the maxilla with forceps ESPECIALLY necessary during Le Fort I surgery?",
    qIq: "متى يكون تحريك الفك العلوي بالملاقط ضرورياً بشكل خاص أثناء عملية لو فورت الأول؟",
    options: [
      "Only in edentulous patients without fractures",
      "Especially in the case of a delayed treatment",
      "Only when there is zero bony displacement",
      "Only during suture removal postoperatively"
    ],
    optionsIq: [
      "بس عند مرضى بلا أسنان وبدون كسور",
      "خصوصاً بحالة العلاج المتأخر delayed treatment",
      "بس لما ماكو أي إزاحة عظمية",
      "بس أثناء إزالة الخيوط بعد العملية"
    ],
    correctIndex: 1,
    whyCorrectIq: "تذكر المحاضرة Mobilization of the maxilla may be necessary especially in the case of a delayed treatment.",
    whyWrongIq: [
      "مو منطقي إذا ماكو كسر.",
      "صحيح العلاج المتأخر يبدي بيه الالتئام فتكون الحركة ضرورية.",
      "بدون إزاحة ما نحتاج تحريك عنيف.",
      "بعد العملية ما نفك انحشار."
    ]
  },
  {
    id: "q-p5t3-7",
    page: 5,
    topicId: "p5-t3",
    level: "easy",
    sourcePair: 1,
    sourceKeywords: ["Timing of repair", "controversial"],
    qEn: "How does the lecture characterize the general timing of repair of Le Fort fractures?",
    qIq: "شلون توصف المحاضرة مسألة التوقيت العام لإصلاح كسور لو فورت؟",
    options: [
      "Universally agreed to wait 3 months",
      "Always contraindicated in adults",
      "Somewhat controversial with ideal window of 10–14 days",
      "Always completed within 1 hour of injury"
    ],
    optionsIq: [
      "متفق عليه عالمياً انتظار 3 أشهر",
      "ممنوع دائماً عند البالغين",
      "بيه شوية خلاف مع نافذة مثالية من 10 إلى 14 يوم",
      "يخلص دائماً خلال ساعة من الإصابة"
    ],
    correctIndex: 2,
    whyCorrectIq: "تبدأ الفقرة بـ Timing of repair of Le Fort fractures is somewhat controversial ثم تحدد المثالي 10 إلى 14 يوم.",
    whyWrongIq: [
      "خطأ ماكو اتفاق بانتظار 3 أشهر.",
      "غير صحيح نهائياً.",
      "صحيح هذا يلخص الفكرة الحرفية بالفقرة.",
      "مو دائماً خلال ساعة."
    ]
  },
  {
    id: "q-p5t3-8",
    page: 5,
    topicId: "p5-t3",
    level: "medium",
    sourcePair: 1,
    sourceKeywords: ["early or immediate treatment", "concomitant neurosurgical trauma"],
    qEn: "A polytrauma patient with a Le Fort II fracture also has acute intracranial hemorrhage requiring neurosurgical stabilization. What is the recommended sequencing?",
    qIq: "مريض حوادث متعددة عنده Le Fort II ومعاه نزف دماغي حاد يحتاج استقرار عصبي شنو الترتيب الصحيح؟",
    options: [
      "Force immediate Le Fort II plating before neurosurgery",
      "Discharge patient without treating facial fracture",
      "Extract all maxillary teeth immediately",
      "Stabilize patient and let initial edema subside before repair"
    ],
    optionsIq: [
      "إجبار تثبيت لو فورت الثاني قبل الجراحة العصبية",
      "تخريج المريض بدون علاج الكسر الوجهي",
      "قلع كل أسنان الفك العلوي فوراً",
      "استقرار المريض وانتظار خفة التورم الأولي قبل الإصلاح"
    ],
    correctIndex: 3,
    whyCorrectIq: "وجود إصابات عصبية دماغية مرافقة يجعل التوصية أن يتم العلاج بعد استقرار المريض وخفة التورم الأولي.",
    whyWrongIq: [
      "خطر على حياة المريض قبل الاستقرار العصبي.",
      "غير صحيح يحتاج إصلاح لاحقاً ضمن النافذة المناسبة.",
      "ماكو داعي لقلع الأسنان.",
      "صحيح الاستقرار أولاً هو المبدأ الحرفي."
    ]
  },
  {
    id: "q-p5t3-9",
    page: 5,
    topicId: "p5-t3",
    level: "hard",
    sourcePair: 3,
    sourceKeywords: ["10 to 14 days", "soft tissue drape"],
    qEn: "Why is waiting beyond 14 days detrimental specifically to facial esthetics after Le Fort repair?",
    qIq: "ليش الانتظار أكثر من 14 يوم يضر تحديداً بجمالية الوجه بعد إصلاح لو فورت؟",
    options: [
      "Harder to adequately disimpact maxilla and achieve optimal soft tissue drape",
      "Skin permanently turns yellow over the mastoid",
      "Pterygoid plates double in thickness irreversibly",
      "Oral mucosa loses all squamous epithelium"
    ],
    optionsIq: [
      "يصعب فك انحشار الفك والحصول على استقرار مثالي للأنسجة الرخوة",
      "الجلد يصير أصفر بشكل دائم فوق الخشائي",
      "الصفائح الجناحية يتضاعف سمكها بشكل دائم",
      "مخاطية الفم تفقد كل الظهارة الحرشفية"
    ],
    correctIndex: 0,
    whyCorrectIq: "العبارة الحرفية تقول exceedingly more difficult to adequately disimpact the maxilla and achieve optimal soft tissue drape.",
    whyWrongIq: [
      "صحيح التاثيرين المذكورين حرفياً.",
      "غير مذكور بالمحاضرة.",
      "غير مذكور بالمحاضرة.",
      "غير صحيح."
    ]
  },

  // ==================== PAGE 6 (25 questions: p6-t1 x15, p6-t2 x10) ====================
  {
    id: "q-p6t1-1",
    page: 6,
    topicId: "p6-t1",
    level: "medium",
    sourcePair: 3,
    sourceKeywords: ["injudicious use of force", "further fractures of the maxilla and skull base", "mucosal tearing"],
    qEn: "Injudicious use of force with disimpaction forceps can cause all of the following EXCEPT:",
    qIq: "الاستخدام غير الحكيم للقوة بملاقط فك الانحشار ممكن يسبب كل التالي ما عدا واحد شنو هو؟",
    options: [
      "Further fractures of the maxilla",
      "Improved rapid bony union within 48 hours",
      "Further fractures of the skull base",
      "Palatal and nasal mucosal tearing"
    ],
    optionsIq: [
      "كسور إضافية بالفك العلوي",
      "التئام عظمي سريع محسن خلال 48 ساعة",
      "كسور إضافية بقاعدة الجمجمة",
      "تمزق الغشاء المخاطي للحنك والأنف"
    ],
    correctIndex: 1,
    whyCorrectIq: "الاستخدام الخاطئ للقوة يسبب كسور إضافية بالفك وقاعدة الجمجمة وتمزق مخاطية الحنك والأنف ولا يحسن الالتئام أبداً.",
    whyWrongIq: [
      "مذكور حرفياً كمضاعفة.",
      "صحيح هذا مو مضاعفة وإنما خيار خاطئ واضح.",
      "مذكور حرفياً كمضاعفة خطيرة.",
      "مذكور حرفياً كمضاعفة."
    ]
  },
  {
    id: "q-p6t1-2",
    page: 6,
    topicId: "p6-t1",
    level: "easy",
    sourcePair: 4,
    sourceKeywords: ["Tessier maxillary mobilizers", "towel clamp", "anterior nasal spine"],
    qEn: "Which two alternative instruments can be used instead of Rowe or Hayton-Williams forceps to mobilize the maxilla?",
    qIq: "يا أداتين بديلتين نكدر نستخدمهن بدل ملاقط Rowe أو Hayton-Williams لتحريك الفك العلوي؟",
    options: [
      "Kelly hemostat and scalpel handle",
      "Dental mirror and periodontal probe",
      "Tessier maxillary mobilizers or towel clamp at anterior nasal spine",
      "Rubber dam clamp and matrix retainer"
    ],
    optionsIq: [
      "ملقط Kelly ومقبض مشرط",
      "مرآة فم ومسبار لثوي",
      "محركات Tessier أو ملقط منشفة عند الشوكة الأنفية الأمامية",
      "مشبك الحاجز المطاطي وحامل الماتركس"
    ],
    correctIndex: 2,
    whyCorrectIq: "الأدوات البديلة المذكورة حرفياً هي Tessier maxillary mobilizers أو towel clamp بمنطقة anterior nasal spine.",
    whyWrongIq: [
      "أدوات جراحية عامة مو لتحريك الفك.",
      "أدوات فحص أسنان مو لتحريك الفك.",
      "صحيح هذني البديلتين المذكورتين حرفياً.",
      "أدوات حشوات وعزل."
    ]
  },
  {
    id: "q-p6t1-3",
    page: 6,
    topicId: "p6-t1",
    level: "medium",
    sourcePair: 4,
    sourceKeywords: ["towel clamp", "anterior nasal spine region"],
    qEn: "Where is a towel clamp placed when used as an alternative tool for mobilizing a Le Fort I maxilla?",
    qIq: "وين نحط ملقط المنشفة towel clamp من نستخدمه كبديل لتحريك فك علوي بلو فورت الأول؟",
    options: [
      "Around the mandibular condylar head",
      "Across the zygomaticofrontal suture",
      "Directly on the maxillary sinus roof",
      "In the anterior nasal spine region"
    ],
    optionsIq: [
      "حول رأس لقمة الفك السفلي",
      "عبر الدرز الوجني الجبهي",
      "مباشرة على سقف الجيب الفكي",
      "في منطقة الشوكة الأنفية الأمامية anterior nasal spine"
    ],
    correctIndex: 3,
    whyCorrectIq: "النص يحدد الموقع حرفياً towel clamp in the anterior nasal spine region.",
    whyWrongIq: [
      "ما يوصل للفك العلوي ولا مكان الملقط.",
      "الدرز الوجني الجبهي بالأعلى بعيد عن الشوكة.",
      "غير منطقي ومو الموقع المذكور.",
      "صحيح بمنطقة الشوكة الأنفية الأمامية."
    ]
  },
  {
    id: "q-p6t1-4",
    page: 6,
    topicId: "p6-t1",
    level: "easy",
    sourcePair: 1,
    sourceKeywords: ["occlusion is then reestablished", "maxillomandibular fixation"],
    qEn: "How is the patient's occlusion reestablished prior to rigid internal fixation of a Le Fort I fracture?",
    qIq: "شلون نعيد تأسيس إطباق المريض قبل التثبيت الداخلي الصلب لكسر لو فورت الأول؟",
    options: [
      "By applying maxillomandibular fixation (MMF)",
      "By elevating a routine palatal flap",
      "By removing all maxillary premolars",
      "By delaying fixation until soft diet resumes"
    ],
    optionsIq: [
      "بتطبيق التثبيت بين الفكين maxillomandibular fixation MMF",
      "برفع سديلة حنكية روتينية",
      "بقلع كل الضواحك العلوية",
      "بتأجيل التثبيت حتى يرجع المريض للأكل الطري"
    ],
    correctIndex: 0,
    whyCorrectIq: "أول خطوة بعد الإرجاع هي إعادة تأسيس الإطباق عن طريق maxillomandibular fixation.",
    whyWrongIq: [
      "صحيح MMF يضبط الإطباق قبل وضع الصفائح.",
      "السديلة الحنكية غير مستطبة روتينياً.",
      "ما نقلع الضواحك لضبط الإطباق.",
      "التأجيل يفسد النتيجة."
    ]
  },
  {
    id: "q-p6t1-5",
    page: 6,
    topicId: "p6-t1",
    level: "hard",
    sourcePair: 2,
    sourceKeywords: ["condyles are seated in the glenoid fossae", "vertical dimension of the face"],
    qEn: "While positioning the maxillomandibular complex for fixation in Le Fort I, which two anatomical checks are mandatory?",
    qIq: "أثناء وضع المعقد الفكي العلوي والسفلي بموقعه للتثبيت بـ Le Fort I شنو الشرطين الإلزاميين اللي لازم نتأكد منهم؟",
    options: [
      "Condyles distracted anteriorly and palate widened",
      "Condyles seated in glenoid fossae and correct vertical facial dimension",
      "Zygomatic arches removed and nasal septum cut",
      "Upper incisors fully hidden behind lower lip"
    ],
    optionsIq: [
      "اللقم مسحوبة للأمام والحنك موسع",
      "اللقمتين قاعدات بالحفرتين المفصليتين وصحة البعد العمودي للوجه",
      "إزالة أقواس الوجنة وقص حاجز الأنف",
      "القواطع العلوية مخفية بالكامل خلف الشفة السفلية"
    ],
    correctIndex: 1,
    whyCorrectIq: "لازم نتأكد إن condyles are seated in the glenoid fossae وإن vertical dimension of the face صحيح.",
    whyWrongIq: [
      "سحب اللقم للأمام يسبب سوء إطباق فور فك MMF.",
      "صحيح جلوس اللقم والبعد العمودي الصحيح هما الشرطان.",
      "إزالة الأقواس خطأ فادح.",
      "عكس القاعدة الجمالية."
    ]
  },
  {
    id: "q-p6t1-6",
    page: 6,
    topicId: "p6-t1",
    level: "easy",
    sourcePair: 3,
    sourceKeywords: ["four-point rigid internal fixation"],
    qEn: "How many points of rigid internal fixation are classically used to stabilize a Le Fort I fracture?",
    qIq: "كم نقطة تثبيت داخلي صلب تُستخدم كلاسيكياً لتثبيت كسر لو فورت الأول؟",
    options: [
      "One midline point",
      "Two unilateral points",
      "Four-point rigid internal fixation",
      "Eight circumferential wires"
    ],
    optionsIq: [
      "نقطة وسطية وحدة",
      "نقطتين بجهة وحدة",
      "أربع نقاط تثبيت داخلي صلب four-point",
      "ثمانية أسلاك محيطية"
    ],
    correctIndex: 2,
    whyCorrectIq: "يُستخدم four-point rigid internal fixation (صفيحتين بكل جهة).",
    whyWrongIq: [
      "نقطة وحدة ما تمنع الدوران.",
      "جهة وحدة مو كافية.",
      "صحيح أربع نقاط تثبيت صلب.",
      "غير مذكور."
    ]
  },
  {
    id: "q-p6t1-7",
    page: 6,
    topicId: "p6-t1",
    level: "medium",
    sourcePair: 4,
    sourceKeywords: ["resist translational and rotational movement in all dimensions"],
    qEn: "Why is four-point rigid internal fixation used in Le Fort I?",
    qIq: "ليش نستخدم تثبيت الأربع نقاط الصلب بكسر لو فورت الأول؟",
    options: [
      "To stimulate rapid tooth eruption",
      "To close existing oral-nasal fistulae",
      "To expand the palate transversely",
      "To resist translational and rotational movement in all dimensions"
    ],
    optionsIq: [
      "لتحفيز البزوغ السريع للأسنان",
      "لإغلاق نواسير فموية أنفية موجودة",
      "لتوسيع الحنك بالعرض",
      "لمقاومة الحركة الانتقالية والدورانية بكل الأبعاد"
    ],
    correctIndex: 3,
    whyCorrectIq: "الهدف الميكانيكي هو مقاومة translational and rotational movement بكل الأبعاد.",
    whyWrongIq: [
      "مو وظيفتها تحفيز بزوغ الأسنان.",
      "مو لإغلاق النواسير.",
      "مو للتوسيع.",
      "صحيح هذا السبب الميكانيكي الحرفي."
    ]
  },
  {
    id: "q-p6t1-8",
    page: 6,
    topicId: "p6-t1",
    level: "hard",
    sourcePair: 1,
    sourceKeywords: ["miniplates", "zygomaticomaxillary buttresses", "pyriform rim bilaterally"],
    qEn: "Where are the four miniplates typically placed in a Le Fort I fracture?",
    qIq: "وين نحط الصفائح الصغيرة الأربعة miniplates عادة بكسر لو فورت الأول؟",
    options: [
      "Zygomaticomaxillary buttresses and pyriform rim bilaterally",
      "Infraorbital rims and nasofrontal suture bilaterally",
      "Zygomaticofrontal sutures and zygomatic arches bilaterally",
      "Hard palate vault and mandibular symphysis bilaterally"
    ],
    optionsIq: [
      "الدعامات الوجنية الفكية والحافة الكمثرية بالجهتين",
      "حواف المحجر السفلية والدرز الأنفي الجبهي بالجهتين",
      "الدرزان الوجنيان الجبهيان وأقواس الوجنة بالجهتين",
      "قبو الحنك وارتفاق الفك السفلي بالجهتين"
    ],
    correctIndex: 0,
    whyCorrectIq: "توضع الصفائح على zygomaticomaxillary buttresses وعلى طول pyriform rim بالجهتين.",
    whyWrongIq: [
      "صحيح هاي المواقع الأربعة الحرفية لـ Le Fort I.",
      "حواف المحجر السفلية تخص Le Fort II مو I.",
      "الدرز الوجني الجبهي وأقواس الوجنة تخص Le Fort III.",
      "الحنك غير مستطب روتينياً وارتفاق الفك السفلي خارج الموضوع."
    ]
  },
  {
    id: "q-p6t1-9",
    page: 6,
    topicId: "p6-t1",
    level: "medium",
    sourcePair: 2,
    sourceKeywords: ["Maxillomandibular fixation can be released", "occlusion rechecked"],
    qEn: "Immediately after securing the four miniplates in a Le Fort I fracture, what should the surgeon do?",
    qIq: "مباشرة بعد تثبيت الصفائح الأربعة بكسر لو فورت الأول شنو يسوي الجراح؟",
    options: [
      "Leave MMF wired rigidly for 12 weeks blindly",
      "Release MMF and recheck the occlusion",
      "Harvest a calvarial bone graft prophylactically",
      "Perform a second coronal incision"
    ],
    optionsIq: [
      "يترك التثبيت بين الفكين مربوط 12 أسبوع بدون فحص",
      "يفك التثبيت بين الفكين MMF ويعيد فحص الإطباق",
      "ياخذ طعم عظمي من قبة الجمجمة وقائياً",
      "يسوي شق إكليلي ثاني"
    ],
    correctIndex: 1,
    whyCorrectIq: "بعد وضع الصفائح الأربعة نكدر نفك MMF ونعيد فحص الإطباق occlusion rechecked للتأكد إن اللقم ما تحركت.",
    whyWrongIq: [
      "عكس فائدة التثبيت الداخلي الصلب.",
      "صحيح نفك MMF ونفحص الإطباق مباشرة.",
      "غير مطلوب في Le Fort I البسيط.",
      "غير مطلوب في Le Fort I المعزول."
    ]
  },
  {
    id: "q-p6t1-10",
    page: 6,
    topicId: "p6-t1",
    level: "easy",
    sourcePair: 6,
    sourceKeywords: ["Rigid internal fixation", "earlier function", "improved nutrition", "more comfort"],
    qEn: "All of the following are advantages of rigid internal fixation over closed reduction with MMF EXCEPT:",
    qIq: "كل النقاط التالية مميزات للتثبيت الداخلي الصلب مقارنة بالإرجاع المغلق مع MMF ما عدا وحدة شنو هي؟",
    options: [
      "Earlier function",
      "Improved nutrition",
      "No surgical incision or exposure required",
      "More patient comfort"
    ],
    optionsIq: [
      "وظيفة أبكر",
      "تغذية أفضل",
      "ما يحتاج أي شق أو كشف جراحي",
      "راحة أكثر للمريض"
    ],
    correctIndex: 2,
    whyCorrectIq: "المزايا الثلاث المذكورة هي earlier function و improved nutrition و more comfort. التثبيت الداخلي يحتاج شق وكشف جراحي.",
    whyWrongIq: [
      "ميزة مذكورة حرفياً.",
      "ميزة مذكورة حرفياً.",
      "صحيح هذا مو ميزة لـ RIF لأن RIF يحتاج شق وكشف جراحي.",
      "ميزة مذكورة حرفياً."
    ]
  },
  {
    id: "q-p6t1-11",
    page: 6,
    topicId: "p6-t1",
    level: "medium",
    sourcePair: 4,
    sourceKeywords: ["closed reduction with maxillomandibular fixation", "viable option", "suboptimal"],
    qEn: "How does the lecture describe closed reduction with MMF for Le Fort I fractures?",
    qIq: "شلون توصف المحاضرة خيار الإرجاع المغلق مع MMF بكسور لو فورت الأول؟",
    options: [
      "Strictly impossible in all patients",
      "Superior in comfort to miniplate fixation",
      "The mandatory treatment for comminuted Le Fort III",
      "A viable option but with suboptimal recovery from patient's viewpoint"
    ],
    optionsIq: [
      "مستحيل تماماً عند كل المرضى",
      "أفضل بالراحة من التثبيت بالصفائح",
      "العلاج الإلزامي للو فورت الثالث المفتت",
      "خيار ممكن لكن التعافي بيه دون المثالي من وجهة نظر المريض"
    ],
    correctIndex: 3,
    whyCorrectIq: "يبقى خيار viable option لكن مسار ما بعد العملية والتعافي يكون suboptimal من وجهة نظر المريض.",
    whyWrongIq: [
      "المحاضرة تذكر إنه يبقى viable option.",
      "عكس الحقيقة التثبيت الصلب أريح للمريض.",
      "غير صحيح.",
      "صحيح هذا الوصف الحرفي الدقيق."
    ]
  },
  {
    id: "q-p6t1-12",
    page: 6,
    topicId: "p6-t1",
    level: "hard",
    sourcePair: 2,
    sourceKeywords: ["condyles are seated in the glenoid fossae", "occlusion rechecked"],
    qEn: "After releasing MMF following Le Fort I plating, a patient suddenly bites into an open bite with premature posterior contact. What intraoperative step was most likely missed?",
    qIq: "بعد فك MMF عقب تثبيت صفائح لو فورت الأول المريض طلع عنده عضة مفتوحة وتماس خلفي مبكر أي خطوة بالعملية غالباً انست أو ما انضبطت؟",
    options: [
      "Ensuring the condyles were seated in the glenoid fossae during fixation",
      "Making a coronal flap for skull vault grafting",
      "Applying glucose strips to nasal fluid",
      "Performing a palatal flap elevation"
    ],
    optionsIq: [
      "التأكد من جلوس اللقمتين بالحفرتين المفصليتين أثناء التثبيت",
      "عمل سديلة إكليلية لأخذ طعم قحفي",
      "استخدام أشرطة سكر لسائل الأنف",
      "رفع سديلة حنكية"
    ],
    correctIndex: 0,
    whyCorrectIq: "عدم التأكد من جلوس اللقم داخل glenoid fossae قبل شد البراغي يؤدي لخطأ الإطباق فور فك الـ MMF.",
    whyWrongIq: [
      "صحيح جلوس اللقم شرط أساسي قبل التثبيت.",
      "السديلة الإكليلية مو سبب خطأ الإطباق.",
      "ما إله علاقة بالإطباق.",
      "ما إله علاقة بجلوس اللقم."
    ]
  },
  {
    id: "q-p6t1-13",
    page: 6,
    topicId: "p6-t1",
    level: "medium",
    sourcePair: 3,
    sourceKeywords: ["skull base", "mucosal tearing", "forceps"],
    qEn: "Which severe intracranial-adjacent injury can occur from excessive force with Rowe disimpaction forceps?",
    qIq: "يا إصابة خطيرة مجاورة لداخل القحف ممكن تصير من القوة المفرطة بملقط Rowe لفك الانحشار؟",
    options: [
      "Enamel crack on lower molars",
      "Further fracture of the skull base",
      "Subtarsal eyelid retraction",
      "Hypertrophy of the mastoid tip"
    ],
    optionsIq: [
      "تشقق مينا بالأضراس السفلية",
      "كسر إضافي في قاعدة الجمجمة",
      "تراجع جفن تحت الغضروف الجفني",
      "تضخم بطرف الناتئ الخشائي"
    ],
    correctIndex: 1,
    whyCorrectIq: "المحاضرة تحذر من further fractures of the maxilla and skull base مع تمزق مخاطية الحنك والأنف.",
    whyWrongIq: [
      "مو التحذير المذكور.",
      "صحيح كسر قاعدة الجمجمة مذكور حرفياً كخطر.",
      "نتيجة شقوق الجفن مو الملقط.",
      "غير مذكور."
    ]
  },
  {
    id: "q-p6t1-14",
    page: 6,
    topicId: "p6-t1",
    level: "easy",
    sourcePair: 1,
    sourceKeywords: ["zygomaticomaxillary buttresses", "pyriform rim"],
    qEn: "What type of hardware is typically placed onto the zygomaticomaxillary buttresses and pyriform rims in Le Fort I?",
    qIq: "شنو نوع قطع التثبيت اللي تنحط عادة على الدعامات الوجنية الفكية والحافة الكمثرية بـ Le Fort I؟",
    options: [
      "Silicone occlusal splints",
      "Acrylic dentures",
      "Miniplates",
      "Rubber elastics"
    ],
    optionsIq: [
      "جبائر إطباقية سيليكونية",
      "أطقم أكريليك",
      "صفائح صغيرة miniplates",
      "مطاطات مطاطية"
    ],
    correctIndex: 2,
    whyCorrectIq: "النص يذكر حرفياً Typically miniplates are placed onto the zygomaticomaxillary buttresses and along the pyriform rim bilaterally.",
    whyWrongIq: [
      "الجبائر لكسور الحنك مو تثبيت الدعامات.",
      "الأطقم مو تثبيت داخلي صلب.",
      "صحيح miniplates هي الأداة المذكورة حرفياً.",
      "المطاطات مو تثبيت صلب."
    ]
  },
  {
    id: "q-p6t1-15",
    page: 6,
    topicId: "p6-t1",
    level: "medium",
    sourcePair: 1,
    sourceKeywords: ["four-point", "vertical dimension"],
    qEn: "Which factor besides condyle seating must be verified when positioning the maxillomandibular complex before plating?",
    qIq: "شنو العامل الثاني بجانب جلوس اللقمتين اللي لازم نتأكد منه قبل شد صفائح الفك العلوي؟",
    options: [
      "Complete absence of lacrimal fluid",
      "Presence of unilateral Battle sign",
      "Removal of all maxillary sinus walls",
      "Correct vertical dimension of the face"
    ],
    optionsIq: [
      "غياب كامل للسائل الدمعي",
      "وجود علامة باتل بجهة وحدة",
      "إزالة كل جدران الجيب الفكي",
      "صحة البعد العمودي للوجه"
    ],
    correctIndex: 3,
    whyCorrectIq: "تذكر المحاضرة حرفياً condyles are seated in the glenoid fossae and the vertical dimension of the face is correct.",
    whyWrongIq: [
      "مو شرط تثبيت.",
      "علامة باتل مؤشر كسر قاعدة جمجمة.",
      "خطأ جراحي.",
      "صحيح البعد العمودي الصحيح للوجه."
    ]
  },
  {
    id: "q-p6t2-1",
    page: 6,
    topicId: "p6-t2",
    level: "easy",
    sourcePair: 1,
    sourceKeywords: ["Le Fort II fractures", "open reduction and internal fixation"],
    qEn: "Treatment of Le Fort II fractures is best achieved with:",
    qIq: "أفضل طريقة لعلاج كسور لو فورت الثاني هي:",
    options: [
      "Open reduction and internal fixation (ORIF)",
      "Observation and soft diet only",
      "Closed reduction without MMF",
      "Routine palatal flap miniplating only"
    ],
    optionsIq: [
      "الإرجاع المفتوح والتثبيت الداخلي ORIF",
      "المراقبة وأكل طري فقط",
      "إرجاع مغلق بدون MMF",
      "صفائح حنكية روتينية فقط"
    ],
    correctIndex: 0,
    whyCorrectIq: "أول جملة بالفقرة تقول Treatment of Le Fort II fractures is best achieved with open reduction and internal fixation.",
    whyWrongIq: [
      "صحيح ORIF هو الخيار الأفضل.",
      "المراقبة غير كافية لكسور مزاحة.",
      "مو الخيار الأفضل.",
      "غير مستطب روتينياً."
    ]
  },
  {
    id: "q-p6t2-2",
    page: 6,
    topicId: "p6-t2",
    level: "medium",
    sourcePair: 2,
    sourceKeywords: ["Occasionally", "intraoral vestibular incision"],
    qEn: "When can an intraoral vestibular incision ALONE suffice for Le Fort II fixation?",
    qIq: "متى ممكن يكفي شق دهليز الفم الداخلي وحده فقط لتثبيت كسر لو فورت الثاني؟",
    options: [
      "Never in any clinical situation",
      "Occasionally when four-point fixation and stability can be achieved",
      "Whenever orbital walls are severely displaced",
      "Always when a calvarial bone graft is needed"
    ],
    optionsIq: [
      "أبداً ولا بأي حالة",
      "أحياناً من نكدر نحقق تثبيت أربع نقاط وثباتية كافية",
      "كل ما تكون جدران المحجر مزاحة بشدة",
      "دائماً عند الحاجة لطعم عظمي من قبة الجمجمة"
    ],
    correctIndex: 1,
    whyCorrectIq: "النص يذكر Occasionally it is possible to achieve four-point fixation and stability with only an intraoral vestibular incision.",
    whyWrongIq: [
      "خاطئ لأن المحاضرة تذكر إنها ممكنة أحياناً.",
      "صحيح أحياناً تكفي إذا تحقق تثبيت الأربع نقاط والثباتية.",
      "الإزاحة بالمحجر تحتاج شقوق إضافية.",
      "أخذ طعم القحف يحتاج coronal incision."
    ]
  },
  {
    id: "q-p6t2-3",
    page: 6,
    topicId: "p6-t2",
    level: "medium",
    sourcePair: 3,
    sourceKeywords: ["infraorbital rim", "nasofrontal region", "orbital walls"],
    qEn: "Displacement at which three sites in the majority of Le Fort II fractures necessitates additional exposure incisions?",
    qIq: "الإزاحة بأي ثلاث مواقع بأغلبية كسور لو فورت الثاني تحتاج شقوق كشف إضافية؟",
    options: [
      "Palate, uvula, and lingual sulcus",
      "Mandibular ramus, angle, and condyle",
      "Infraorbital rim, nasofrontal region, and orbital walls",
      "Mastoid tip, styloid process, and occipital ridge"
    ],
    optionsIq: [
      "الحنك واللهاة والأخدود اللساني",
      "رأد وزاوية ولقمة الفك السفلي",
      "حافة المحجر السفلية والمنطقة الأنفية الجبهية وجدران المحجر",
      "طرف الخشائي والناتئ الإبري والحرف القذالي"
    ],
    correctIndex: 2,
    whyCorrectIq: "المواقع الثلاثة هي infraorbital rim و nasofrontal region و orbital walls.",
    whyWrongIq: [
      "هاي تراكيب فموية سفلية/حنكية.",
      "تخص الفك السفلي.",
      "صحيح هاي المواقع الثلاثة المذكورة حرفياً.",
      "تخص خلف الجمجمة."
    ]
  },
  {
    id: "q-p6t2-4",
    page: 6,
    topicId: "p6-t2",
    level: "easy",
    sourcePair: 5,
    sourceKeywords: ["coronal incision", "exposure of the cranial vault for graft harvest"],
    qEn: "What additional advantage does a coronal incision offer when multiple fixation sites are required?",
    qIq: "شنو الفائدة الإضافية اللي ينطيها الشق الإكليلي coronal incision من نحتاج مواقع تثبيت متعددة؟",
    options: [
      "Immediate access to the mandibular symphysis",
      "Direct exposure of the hard palate vault",
      "Avoids any requirement for MMF",
      "Exposure of the cranial vault for bone graft harvest"
    ],
    optionsIq: [
      "وصول فوري لارتفاق الفك السفلي",
      "كشف مباشر لقبو الحنك الصلب",
      "يلغي الحاجة نهائياً للـ MMF",
      "كشف قبة الجمجمة لأخذ طعم عظمي graft harvest"
    ],
    correctIndex: 3,
    whyCorrectIq: "يتميز coronal incision بفائدة إضافية هي exposure of the cranial vault for graft harvest.",
    whyWrongIq: [
      "ما يوصل لارتفاق الفك السفلي.",
      "ما يوصل لقبو الحنك.",
      "الـ MMF يظل مطلوب لضبط الإطباق.",
      "صحيح كشف قبة الجمجمة لأخذ الطعم العظمي."
    ]
  },
  {
    id: "q-p6t2-5",
    page: 6,
    topicId: "p6-t2",
    level: "easy",
    sourcePair: 6,
    sourceKeywords: ["subtarsal", "mid-lid"],
    qEn: "Which infraorbital rim surgical incision is also known as the 'mid-lid' incision?",
    qIq: "أي شق من شقوق الوصول لحافة المحجر السفلية يسمى أيضاً شق منتصف الجفن mid-lid؟",
    options: [
      "Subtarsal incision",
      "Subciliary incision",
      "Transconjunctival incision",
      "Coronal incision"
    ],
    optionsIq: [
      "الشق تحت الغضروف الجفني subtarsal",
      "الشق تحت الرموش subciliary",
      "الشق عبر الملتحمة transconjunctival",
      "الشق الإكليلي coronal"
    ],
    correctIndex: 0,
    whyCorrectIq: "النص يذكر subtarsal or 'mid-lid' حرفياً.",
    whyWrongIq: [
      "صحيح subtarsal هو نفسه mid-lid.",
      "subciliary تحت الرموش مباشرة.",
      "transconjunctival داخل الملتحمة.",
      "coronal بفروة الرأس."
    ]
  },
  {
    id: "q-p6t2-6",
    page: 6,
    topicId: "p6-t2",
    level: "medium",
    sourcePair: 6,
    sourceKeywords: ["transconjunctival", "subciliary", "subtarsal", "infraorbital incisions"],
    qEn: "All of the following incisions are listed for exposing the infraorbital rim EXCEPT:",
    qIq: "كل الشقوق التالية مذكورة للوصول لحافة المحجر السفلية ما عدا واحد شنو هو؟",
    options: [
      "Transconjunctival",
      "Maxillary vestibular",
      "Subciliary",
      "Subtarsal (mid-lid)"
    ],
    optionsIq: [
      "عبر الملتحمة transconjunctival",
      "شق دهليز الفك العلوي",
      "تحت الرموش subciliary",
      "تحت الجفن subtarsal/mid-lid"
    ],
    correctIndex: 1,
    whyCorrectIq: "الشقوق الأربعة لحافة المحجر هي transconjunctival و subciliary و subtarsal/mid-lid و infraorbital.",
    whyWrongIq: [
      "مذكور ضمن شقوق حافة المحجر.",
      "صحيح vestibular شق داخل الفم مو أحد شقوق الجفن/تحت الحجاج الأربعة.",
      "مذكور ضمن شقوق حافة المحجر.",
      "مذكور ضمن شقوق حافة المحجر."
    ]
  },
  {
    id: "q-p6t2-7",
    page: 6,
    topicId: "p6-t2",
    level: "hard",
    sourcePair: 1,
    sourceKeywords: ["pure Le Fort II fracture", "zygomaticomaxillary buttresses", "infraorbital rims"],
    qEn: "For a pure Le Fort II fracture, at which two paired sites is rigid internal fixation achieved?",
    qIq: "بكسر لو فورت الثاني النقي وين يصير التثبيت الداخلي الصلب؟",
    options: [
      "Pyriform rims and hard palate",
      "Zygomaticofrontal sutures and zygomatic arches",
      "Zygomaticomaxillary buttresses and infraorbital rims",
      "Sphenoid greater wings and pterygoid plates"
    ],
    optionsIq: [
      "الحافة الكمثرية والحنك الصلب",
      "الدرزان الوجنيان الجبهيان وأقواس الوجنة",
      "الدعامات الوجنية الفكية وحواف المحجر السفلية",
      "الأجنحة الكبيرة للوتدي والصفائح الجناحية"
    ],
    correctIndex: 2,
    whyCorrectIq: "آخر جملة بالصفحة السادسة تنص For a pure Le Fort II fracture rigid internal fixation is achieved at the zygomaticomaxillary buttresses and the infraorbital rims.",
    whyWrongIq: [
      "هذا يخص Le Fort I والحنك.",
      "هذا يخص Le Fort III.",
      "صحيح الدعامات الوجنية الفكية وحواف المحجر السفلية.",
      "هذني غير قابلين للوصول جراحياً."
    ]
  },
  {
    id: "q-p6t2-8",
    page: 6,
    topicId: "p6-t2",
    level: "medium",
    sourcePair: 4,
    sourceKeywords: ["multiple sites of fixation", "coronal incision"],
    qEn: "A surgeon needs wide access to the nasofrontal region, multiple upper fixation sites, and plans a calvarial bone graft. Which incision fits best?",
    qIq: "جراح يحتاج كشف واسع للمنطقة الأنفية الجبهية ومواقع تثبيت عليا متعددة ومخطط ياخذ طعم من قبة الجمجمة أي شق هو الأنسب؟",
    options: [
      "Isolated palatal incision",
      "Subciliary incision alone",
      "Maxillary vestibular incision alone",
      "Coronal incision"
    ],
    optionsIq: [
      "شق حنكي معزول",
      "شق تحت الرموش وحده",
      "شق دهليز الفم وحده",
      "الشق الإكليلي coronal incision"
    ],
    correctIndex: 3,
    whyCorrectIq: "coronal incision ينفع لمواقع التثبيت المتعددة وبنفس الوقت يكشف قبة الجمجمة لأخذ طعم عظمي.",
    whyWrongIq: [
      "ما يوصل للمنطقة الأنفية الجبهية ولا قبة الجمجمة.",
      "يكشف حافة المحجر السفلية فقط.",
      "يكشف الفك العلوي السفلي فقط.",
      "صحيح الشق الإكليلي هو الأنسب للثلاث متطلبات."
    ]
  },
  {
    id: "q-p6t2-9",
    page: 6,
    topicId: "p6-t2",
    level: "easy",
    sourcePair: 1,
    sourceKeywords: ["mobilized", "maxillomandibular fixation", "Le Fort I method"],
    qEn: "After adequate exposure of Le Fort II fracture lines, what step immediately precedes plating?",
    qIq: "بعد الكشف الكافي لخطوط كسر لو فورت الثاني أي خطوة تنعمل قبل التثبيت بالصفائح؟",
    options: [
      "Mobilizing the maxilla and applying MMF like Le Fort I",
      "Removing the infraorbital nerve bilaterally",
      "Elevating a palatal mucoperiosteal flap",
      "Leaving the maxilla impacted without reduction"
    ],
    optionsIq: [
      "تحريك الفك العلوي وتطبيق MMF بنفس طريقة لو فورت الأول",
      "إزالة العصب تحت الحجاج بالجهتين",
      "رفع سديلة حنكية مخاطية سمحاقية",
      "ترك الفك منحشر بدون إرجاع"
    ],
    correctIndex: 0,
    whyCorrectIq: "نحرك الفك العلوي ونطبق MMF بنفس طريقة Le Fort I قبل التثبيت.",
    whyWrongIq: [
      "صحيح تحريك الفك ثم MMF مثل Le Fort I.",
      "العصب تحت الحجاج يُحافظ عليه مو يُزال.",
      "غير مستطب روتينياً.",
      "يجب إرجاع الكسر قبل التثبيت."
    ]
  },
  {
    id: "q-p6t2-10",
    page: 6,
    topicId: "p6-t2",
    level: "medium",
    sourcePair: 6,
    sourceKeywords: ["infraorbital rim", "infraorbital incisions"],
    qEn: "How many distinct named incisions are listed in the lecture for exposing the infraorbital rim?",
    qIq: "كم شق مسمى مذكور بالمحاضرة للوصول لحافة المحجر السفلية؟",
    options: [
      "Two",
      "Four",
      "Six",
      "Eight"
    ],
    optionsIq: [
      "اثنان",
      "أربعة",
      "ستة",
      "ثمانية"
    ],
    correctIndex: 1,
    whyCorrectIq: "مذكور 4 شقوق transconjunctival و subciliary و subtarsal/mid-lid و infraorbital.",
    whyWrongIq: [
      "أقل من العدد المذكور.",
      "صحيح أربعة شقوق مسماة حرفياً.",
      "أكثر من العدد المذكور.",
      "أكثر من العدد المذكور."
    ]
  }
];
