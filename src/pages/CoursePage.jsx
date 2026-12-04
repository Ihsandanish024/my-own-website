import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export const courses = {
  arabic: {
    path: "/arabic-courses",
    group: "Arabic Courses",
    titleAr: "دورات اللغة العربية",
    descriptionAr: "تعلم العربية الخليجية المنطوقة، والعربية الفصحى الحديثة، والقواعد، والشعر، والكتابة من خلال دروس منظمة.",
    title: "Arabic Language Courses for All Levels",
    description: "Study spoken Gulf Arabic, Modern Standard Arabic, grammar, poetry, and writing through structured online Arabic lessons for learners of all ages.",
    intro: "Build practical Arabic skills through guided lessons tailored to your age, level, and learning goals. Choose a course in conversation, Modern Standard Arabic, grammar, poetry, or writing.",
    curriculum: ["Spoken and written Arabic foundations", "Vocabulary, pronunciation, and sentence building", "Guided reading, writing, and conversation practice"],
    outcomes: ["Communicate with greater confidence", "Read and understand Arabic at your level", "Continue into a focused Arabic course"],
    audience: "Beginners and continuing learners of all ages who want a clear, supportive path to learning Arabic.",
    related: ["gulfArabic", "fushaArabic", "standardArabic", "arabicGrammar", "arabicPoetry"],
  },
  gulfArabic: {
    path: "/spoken-gulf-arabic-course",
    group: "Arabic Courses",
    metaTitle: "Spoken Gulf Arabic Course Online | Learn Khaleeji Dialect",
    title: "Spoken Gulf Arabic Course for All Levels",
    description: "Learn spoken Gulf Arabic (Khaleeji dialect) online with Ihsan Ullah Fareed. Practical conversation classes for beginners, expats, and professionals in Saudi Arabia & the UAE.",
    intro: "Master everyday spoken Gulf Arabic for work, business meetings, and daily life in the GCC—taught step by step from beginner phrases to fluent conversation with Ihsan Ullah Fareed.",
    curriculum: ["Everyday greetings and useful expressions", "Common vocabulary and sentence patterns", "Pronunciation and listening practice", "Role-play for real-life conversations"],
    outcomes: ["Handle common daily conversations", "Understand frequently used Gulf expressions", "Speak with clearer pronunciation and more confidence"],
    audience: "Learners preparing to communicate with Gulf Arabic speakers, including beginners and students who already know Arabic basics.",
    parentPath: "/arabic-courses",
    related: ["standardArabic", "arabicGrammar", "arabicPoetry"],
    faqs: [
      { question: "What is the difference between Gulf Arabic and Modern Standard Arabic?", answer: "Modern Standard Arabic is used across formal, written, and educational contexts. Gulf Arabic is a spoken regional dialect used in everyday conversation across the GCC." },
      { question: "How fast can I speak conversational Khaleeji Arabic?", answer: "Progress depends on your starting level and practice time. Regular guided speaking practice helps beginners start using useful phrases and everyday sentences at a steady pace." },
    ],
  },
  fushaArabic: {
    path: "/modern-standard-arabic-course",
    group: "Arabic Courses",
    metaTitle: "Modern Standard Arabic (Fusha) Course | Online Arabic Classes",
    title: "Modern Standard Arabic (Al-Fusha) Course",
    description: "Study Modern Standard Arabic (Fusha) online with Ihsan Ullah Fareed. Build strong reading, writing, listening, and formal speaking skills from scratch.",
    intro: "Build a solid foundation in Modern Standard Arabic (Al-Fusha) to read books, understand news and classical texts, and communicate clearly across the Arab world.",
    curriculum: ["Arabic letters, sounds, and vocabulary development", "Sentence structure and useful grammar", "Reading comprehension and guided writing", "Listening and formal speaking practice"],
    outcomes: ["Read and understand level-appropriate Arabic texts", "Form accurate sentences", "Express ideas in clear Modern Standard Arabic"],
    audience: "Complete beginners and continuing students who want formal Arabic for education, reading, work, or further study.",
    parentPath: "/arabic-courses",
    related: ["standardArabic", "gulfArabic", "arabicGrammar"],
    faqs: [
      { question: "Should I learn Modern Standard Arabic or a spoken dialect first?", answer: "It depends on your goal. Fusha supports reading, formal communication, and study across the Arab world, while a dialect is more directly useful for regional everyday conversation." },
      { question: "Can complete beginners join this Fusha course?", answer: "Yes. Complete beginners can start with foundational Arabic letters, sounds, vocabulary, and guided sentence practice." },
    ],
  },
  standardArabic: {
    path: "/standard-arabic-course",
    group: "Arabic Courses",
    metaTitle: "Standard Arabic Course Online | Modern Standard Arabic (Fusha)",
    title: "Standard Arabic Course (Al-Fusha) for All Levels",
    description: "Join our online Standard Arabic course with Ihsan Ullah Fareed. Master Modern Standard Arabic (Fusha) reading, writing, vocabulary, and formal conversation step by step.",
    intro: "Learn Standard Arabic (Al-Fusha) from the ground up with structured lessons in reading, writing, grammar, and formal speaking—ideal for students, professionals, and readers of Arabic literature.",
    curriculum: ["Core Standard Arabic vocabulary and pronunciation", "Reading and sentence construction", "Essential grammar and written expression", "Listening and guided conversation practice"],
    outcomes: ["Understand level-appropriate Standard Arabic", "Build accurate sentences and stronger vocabulary", "Communicate more clearly in formal Arabic"],
    audience: "Beginners and continuing learners who want a structured foundation in Standard Arabic.",
    parentPath: "/arabic-courses",
    related: ["gulfArabic", "arabicGrammar", "arabicPoetry"],
    faqs: [
      { question: "What is the difference between Standard Arabic and spoken dialects?", answer: "Standard Arabic is the formal shared form used across written, educational, media, and religious contexts. Spoken dialects differ by region and everyday situation." },
      { question: "How long does it take to read and understand Standard Arabic?", answer: "Basic reading can begin relatively quickly, while confident comprehension grows through steady vocabulary, grammar, and reading practice over time." },
    ],
  },
  arabicGrammar: {
    path: "/arabic-grammar-course",
    group: "Arabic Courses",
    metaTitle: "Arabic Grammar Course (Nahw & Sarf) | Online Lessons",
    title: "Comprehensive Arabic Grammar Course (Nahw & Sarf)",
    description: "Understand Quranic and classical Arabic sentence structure with our online Arabic Grammar course (Nahw & Sarf) taught by Ihsan Ullah Fareed.",
    intro: "Unlock the logic of the Arabic language through structured lessons in Arabic grammar (Nahw and Sarf), tailored for students of the Quran, Hadith, and literature.",
    curriculum: ["Parts of speech and sentence patterns", "Essential nahw and sarf concepts", "Grammar in reading and written examples", "Practice correcting and building sentences"],
    outcomes: ["Recognize key Arabic sentence structures", "Apply grammar rules with greater accuracy", "Improve reading and writing comprehension"],
    audience: "Arabic learners who want to strengthen their foundations or make more accurate use of Arabic grammar.",
    parentPath: "/arabic-courses",
    related: ["standardArabic", "gulfArabic", "arabicPoetry"],
    faqs: [
      { question: "What is the difference between Nahw and Sarf in Arabic grammar?", answer: "Nahw studies sentence structure and grammatical relationships, while Sarf focuses on word formation and changes in verb and noun patterns." },
      { question: "Do I need to read Arabic script before starting grammar classes?", answer: "Basic familiarity with reading Arabic letters is helpful. Complete beginners can discuss foundational reading support before advancing into grammar." },
    ],
  },
  arabicPoetry: {
    path: "/arabic-poetry-course",
    group: "Arabic Courses",
    metaTitle: "Arabic Poetry Learning Course | Classical & Modern Arabic Verse",
    title: "Arabic Poetry Learning Course: Meter, Rhyme & Classical Verse",
    description: "Explore classical and modern Arabic poetry online with Ihsan Ullah Fareed. Learn Arabic poetic meters (Al-Arud), literary devices, vocabulary, and recitation.",
    intro: "Discover the beauty and rhythm of classical and modern Arabic poetry—learn how to read, analyze, and appreciate Arabic verse, poetic meters (Al-Arud), and rich literary expressions.",
    curriculum: ["Reading classical and modern Arabic poems", "Arabic poetic meters and rhyme", "Literary devices, imagery, and vocabulary", "Recitation, interpretation, and verse writing"],
    outcomes: ["Understand Arabic poetic structure", "Recognize literary devices and imagery", "Read and recite selected Arabic verse"],
    audience: "Learners interested in Arabic literature, poetry, recitation, or creative writing.",
    parentPath: "/arabic-courses",
    related: ["arabicGrammar", "standardArabic", "urduPoetry"],
    faqs: [
      { question: "Do I need advanced Arabic grammar before studying Arabic poetry?", answer: "An intermediate reading foundation is useful, but lessons can introduce key vocabulary and grammatical concepts as needed for selected poems." },
      { question: "Which classical Arab poets and styles are covered in the course?", answer: "Selections may include major classical and modern poetic traditions, with examples chosen for each learner's level and goals." },
    ],
  },
  quran: {
    path: "/quran-reading-memorization-course",
    group: "Quran Studies",
    titleAr: "دراسات القرآن",
    descriptionAr: "تعلم القاعدة وقراءة القرآن بالتجويد والحفظ من خلال دروس منظمة تناسب مختلف الأعمار والمستويات.",
    metaTitle: "Online Quran Reading & Memorization Course | Tajweed & Hifz",
    title: "Quran Reading with Tajweed & Memorization (Hifz) Course",
    description: "Learn accurate Quran reading with Tajweed and structured Quran memorization (Hifz) online with Ihsan Ullah Fareed. One-on-one classes for kids and adults.",
    intro: "Develop accurate pronunciation and fluency through personalized Quran reading with Tajweed and step-by-step Quran memorization (Hifz) plans for children and adults.",
    curriculum: ["Arabic letter and Noorani Qaida foundations", "Quran recitation and Tajweed practice", "New lesson memorization and recitation", "Daily, weekly, and cumulative revision"],
    outcomes: ["Read Quran with greater accuracy", "Apply essential Tajweed rules", "Build a sustainable Hifz and revision routine"],
    audience: "Children and adults beginning Quran reading, improving recitation, or working toward memorization.",
    related: ["qaida", "nazra", "hifz"],
    faqs: [
      { question: "How are online Hifz and revision sessions structured?", answer: "Lessons combine focused memorization of new passages with regular revision, accurate recitation, and a plan adapted to the student's age and pace." },
      { question: "Do you teach beginners starting from Noorani Qaida?", answer: "Yes. Beginners can start with Arabic letters, articulation, joining letters, and gradual preparation for Quran recitation." },
    ],
  },
  islamicStudies: {
    path: "/islamic-studies",
    group: "Islamic Studies",
    titleAr: "الدراسات الإسلامية",
    descriptionAr: "استكشف دروس الحديث والفقه المنظمة، مع دراسة النصوص والمفاهيم الأساسية والتطبيقات العملية.",
    title: "Islamic Studies Courses",
    description: "Explore guided Islamic studies in Hadith and Fiqh, with structured learning in selected texts, foundational concepts, and practical understanding.",
    intro: "Study foundational Islamic subjects through clear, guided lessons. Explore Hadith learning and Fiqh, and choose a path suited to your interests and level.",
    curriculum: ["Guided reading of selected Hadith", "Foundational Fiqh terminology and concepts", "Structured topic study and review"],
    outcomes: ["Build a foundation for continued Islamic studies", "Understand key terms and ideas in each subject", "Connect study with thoughtful practical reflection"],
    audience: "Learners looking for an organized introduction to Hadith or foundational Islamic jurisprudence.",
    related: ["hadith", "fiqh", "nikahGuidance"],
  },
  nikahGuidance: {
    path: "/nikah-guidance-course",
    group: "Islamic Studies",
    metaTitle: "Islamic Nikah Guidance Course | Pre-Marriage Preparation Online",
    title: "Islamic Nikah Guidance & Pre-Marriage Preparation Course",
    description: "Prepare for a blessed marriage with our online Nikah Guidance course taught by Ihsan Ullah Fareed. Learn Islamic rights, responsibilities, communication, and Sunnah practices.",
    intro: "Build a strong, peaceful marriage grounded in Islamic values through our practical Nikah guidance course, covering the Sunnah of Nikah, mutual rights and duties, financial clarity, and healthy communication.",
    curriculum: ["Sunnah and foundational principles of Nikah", "Mutual rights and responsibilities", "Communication and marital preparation", "Financial clarity and family guidance"],
    outcomes: ["Understand essential Islamic marriage principles", "Prepare through informed and respectful discussion", "Build habits for healthy marital communication"],
    audience: "Individuals and families seeking structured Islamic guidance before or after marriage.",
    parentPath: "/islamic-studies",
    related: ["fiqh", "hadith", "islamicStudies"],
    faqs: [
      { question: "Who should take an Islamic Nikah guidance course?", answer: "Engaged individuals, newly married couples, and families seeking structured Islamic preparation and guidance can benefit from the course." },
      { question: "What topics are covered in pre-marital Islamic sessions?", answer: "Sessions may cover the Sunnah of marriage, mutual rights and duties, communication, financial expectations, family relationships, and practical preparation." },
    ],
  },
  qaida: {
    path: "/quran-studies/qaida",
    group: "Quran Studies",
    title: "Noorani Qaida and Quran Reading Foundations",
    description: "Learn Noorani Qaida step by step, from Arabic letters and pronunciation to joining letters and preparing to read the Quran.",
    intro: "Start Quran reading with careful practice of Arabic letters, sounds, and combinations. Noorani Qaida lessons build the essential reading skills learners need before progressing to Quran recitation.",
    curriculum: ["Recognizing Arabic letters and their forms", "Correct letter sounds and articulation", "Joining letters and reading words", "Short vowels and foundational reading rules"],
    outcomes: ["Recognize and pronounce Arabic letters", "Read connected Arabic words", "Prepare to begin Quran Nazra"],
    audience: "Beginners of any age who are learning Arabic reading or starting Quran study from the beginning.",
    parentPath: "/quran-studies",
    related: ["quran", "nazra", "hifz"],
  },
  nazra: {
    path: "/quran-studies/nazra",
    group: "Quran Studies",
    title: "Quran Nazra Reading with Tajweed",
    description: "Improve Quran Nazra reading with guided recitation, fluency practice, and step-by-step Tajweed instruction.",
    intro: "Develop accurate, fluent Quran recitation through regular Nazra reading and guided Tajweed practice. Lessons focus on applying recitation rules while reading, at a pace appropriate to each student.",
    curriculum: ["Reading selected Quran passages", "Fluency and consistent reading practice", "Core Tajweed rules and their application", "Correction of common pronunciation errors"],
    outcomes: ["Read Quran passages more fluently", "Apply essential Tajweed rules during recitation", "Build confidence through consistent practice"],
    audience: "Learners who know the Arabic reading basics and want to improve Quran recitation and Tajweed.",
    parentPath: "/quran-studies",
    related: ["quran", "qaida", "hifz"],
  },
  hifz: {
    path: "/quran-studies/hifz",
    group: "Quran Studies",
    title: "Quran Hifz Memorization and Revision",
    description: "Work toward Quran Hifz with a structured memorization plan, regular revision, recitation practice, and progress suited to your pace.",
    intro: "Build Quran memorization steadily with a manageable lesson plan and consistent revision. The focus is on accurate recitation, retention, and forming a routine that supports lasting progress.",
    curriculum: ["Setting an achievable memorization schedule", "New lesson preparation and recitation", "Daily and cumulative revision", "Progress review and retention strategies"],
    outcomes: ["Follow a consistent Hifz routine", "Strengthen retention through planned revision", "Recite memorized passages with growing confidence"],
    audience: "Students who can read Quran and are ready to begin or continue a guided memorization plan.",
    parentPath: "/quran-studies",
    related: ["quran", "qaida", "nazra"],
  },
  hadith: {
    path: "/hadith-studies-course",
    group: "Islamic Studies",
    metaTitle: "Online Hadith Studies Course | Authentic Prophetic Traditions",
    title: "Hadith Studies Course: Understanding Prophetic Traditions",
    description: "Study authentic Hadith collections, chains of narration, and practical meanings online with Ihsan Ullah Fareed. Structured Islamic studies for learners worldwide.",
    intro: "Explore the teachings of the Prophet (peace be upon him) through a guided Hadith studies course covering classical texts, context, and authentic scholarly explanations.",
    curriculum: ["Selected authentic Hadith texts", "Basic terminology and chains of narration", "Context, meaning, and practical lessons", "Structured reading in English, Urdu, or Arabic"],
    outcomes: ["Understand the meaning of selected Hadith", "Build foundational Hadith terminology", "Develop responsible context and application"],
    audience: "Learners seeking a structured introduction to Hadith and authentic Prophetic traditions.",
    parentPath: "/islamic-studies",
    related: ["fiqh", "quran", "nikahGuidance"],
    faqs: [
      { question: "Which Hadith books are covered in this course?", answer: "Course selections can include major authentic collections and foundational Hadith texts, adapted to the learner's level and interests." },
      { question: "Are Hadith classes taught in English, Urdu, or Arabic?", answer: "Instruction can be arranged in English, Urdu, or Arabic according to learner needs and text-selection goals." },
    ],
  },
  fiqh: {
    path: "/islamic-fiqh-course",
    group: "Islamic Studies",
    metaTitle: "Online Islamic Fiqh Course | Practical Daily Jurisprudence",
    title: "Islamic Fiqh Course: Practical Rules of Worship & Daily Life",
    description: "Learn essential Islamic Fiqh (jurisprudence) covering purification, prayer, fasting, Zakat, and everyday dealings online with Ihsan Ullah Fareed.",
    intro: "Gain clear, reliable knowledge of everyday religious practice through our structured Islamic Fiqh course, covering purification, Salah, fasting, Zakat, and daily transactions.",
    curriculum: ["Purification and prayer", "Fasting and Zakat foundations", "Islamic rulings for everyday dealings", "Guided questions, review, and practical application"],
    outcomes: ["Understand essential Fiqh concepts", "Recognize reliable practical rules", "Apply foundational knowledge in daily life"],
    audience: "Learners seeking a structured introduction to Islamic jurisprudence and practical worship.",
    parentPath: "/islamic-studies",
    related: ["hadith", "nikahGuidance", "quran"],
    faqs: [
      { question: "What topics are included in beginner Fiqh lessons?", answer: "Beginner lessons commonly cover purification, prayer, fasting, Zakat foundations, and practical topics such as transactions and family-related rulings." },
      { question: "How does studying Fiqh help in daily Muslim life?", answer: "Fiqh helps learners understand practical obligations and recommended practices, ask informed questions, and make worship more consistent and confident." },
    ],
  },
  urdu: {
    path: "/urdu-courses",
    group: "Urdu Courses",
    title: "Urdu Language and Poetry Courses",
    description: "Explore guided Urdu learning and poetry study through reading, vocabulary, expression, literary appreciation, and writing practice.",
    intro: "Choose a structured Urdu learning path for language study or literary expression. Lessons help learners understand vocabulary, poetry, imagery, and writing in Urdu.",
    curriculum: ["Urdu reading and vocabulary foundations", "Understanding poetry and literary expression", "Guided interpretation and discussion", "Writing and creative practice"],
    outcomes: ["Read Urdu with greater confidence", "Understand poetic language and imagery", "Express ideas clearly through Urdu writing"],
    audience: "Learners interested in Urdu language, literature, poetry, and creative expression.",
    related: ["urduPoetry"],
  },
  urduPoetry: {
    path: "/urdu-poetry-course",
    group: "Urdu Courses",
    metaTitle: "Urdu Poetry Learning Course | Ghazal, Nazm & Behr (Meter)",
    title: "Urdu Poetry Learning Course: Write & Understand Ghazal and Nazm",
    description: "Learn Urdu poetry writing, meter (Behr), rhyme (Qafiya & Radif), and classical appreciation online with Ihsan Ullah Fareed. Open to beginners and aspiring poets.",
    intro: "Master the art of Urdu poetry (Shayari)—from understanding classical Ghazals and Nazms to composing your own couplets using proper poetic meter (Behr), Qafiya, and Radif.",
    curriculum: ["Ghazal and Nazm reading", "Behr, Qafiya, and Radif foundations", "Imagery, metaphor, and classical appreciation", "Recitation and guided couplet writing"],
    outcomes: ["Understand major Urdu poetic forms", "Recognize meter, rhyme, and literary imagery", "Write original verse with growing confidence"],
    audience: "Beginners and aspiring poets interested in Urdu Ghazal, Nazm, literature, or creative writing.",
    parentPath: "/urdu-courses",
    related: ["urdu", "arabicPoetry"],
    faqs: [
      { question: "Can beginners learn how to write Urdu poetry in proper meter (Behr)?", answer: "Yes. Beginners can start with selected couplets, syllable patterns, and simple writing exercises before progressing to complete Ghazals." },
      { question: "What is the difference between Ghazal and Nazm in Urdu literature?", answer: "A Ghazal consists of independent rhyming couplets connected through form, theme, and refrain, while a Nazm is a more continuous poetic composition with a unified theme." },
    ],
  },
  pashto: {
    path: "/pashto-courses",
    group: "Pashto Courses",
    title: "Pashto Language and Poetry Courses",
    description: "Learn Pashto through structured reading, vocabulary, conversation, poetry, literary appreciation, and writing practice.",
    intro: "Choose a structured Pashto learning path for language study or literary expression. Lessons build reading, speaking, vocabulary, poetry, and writing skills.",
    curriculum: ["Pashto reading and vocabulary foundations", "Everyday conversation and pronunciation", "Poetry and literary expression", "Writing and creative practice"],
    outcomes: ["Read and speak Pashto with greater confidence", "Understand Pashto poetic language and imagery", "Express ideas clearly through Pashto writing"],
    audience: "Learners interested in Pashto language, literature, poetry, and creative expression.",
    related: ["pashtoPoetry"],
  },
  pashtoPoetry: {
    path: "/pashto-poetry-course",
    group: "Pashto Courses",
    metaTitle: "Pashto Poetry Learning Course | Ghazal, Tappa & Nazam",
    title: "Pashto Poetry Learning Course",
    description: "Learn Pashto poetry through Ghazals, Tappay, Nazams, rhythm, imagery, recitation, and guided composition.",
    intro: "Explore the beauty of Pashto poetry through classical and modern forms, with step-by-step guidance in recitation, literary meaning, rhythm, and creative writing.",
    curriculum: ["Ghazal, Tappa, and Nazam reading", "Rhythm and poetic imagery", "Recitation and interpretation", "Guided Pashto poetry writing"],
    outcomes: ["Understand major Pashto poetic forms", "Recognize rhythm, imagery, and literary style", "Write original Pashto verse with growing confidence"],
    audience: "Beginners and aspiring poets interested in Pashto literature and creative writing.",
    parentPath: "/pashto-courses",
    related: ["pashto"],
  },
  englishGrammar: {
    path: "/english-courses/grammar",
    group: "English Courses",
    title: "English Grammar Course",
    description: "Improve English grammar with clear lessons and practice in sentence structure, verb tenses, parts of speech, and everyday writing.",
    intro: "Strengthen your English with practical grammar instruction. Lessons explain how sentence structures work and give learners opportunities to apply rules in speaking and writing.",
    curriculum: ["Parts of speech and sentence structure", "Verb tenses and subject-verb agreement", "Questions, negatives, and common patterns", "Grammar practice for writing and conversation"],
    outcomes: ["Build clearer, more accurate sentences", "Use common verb tenses with greater confidence", "Apply grammar knowledge in everyday communication"],
    audience: "Learners who want to build English foundations or improve the accuracy of their speaking and writing.",
    parentPath: "/english-courses",
    related: ["englishConversation"],
  },
  english: {
    path: "/english-courses",
    group: "English Courses",
    titleAr: "دورات اللغة الإنجليزية",
    descriptionAr: "طور مهاراتك في اللغة الإنجليزية من خلال دورات مركزة في القواعد والمحادثة.",
    title: "English Courses for Grammar and Conversation",
    description: "Build practical English skills with focused courses in grammar and spoken conversation, designed for learners who want clearer communication.",
    intro: "Choose a focused path to improve English communication. Study grammar for more accurate sentences or practice spoken conversation for everyday confidence.",
    curriculum: ["Essential grammar and sentence structure", "Everyday vocabulary and expressions", "Guided speaking and listening practice"],
    outcomes: ["Communicate more clearly in English", "Strengthen grammar foundations", "Practice speaking with greater confidence"],
    audience: "Learners who want to improve English for everyday, educational, or work-related communication.",
    related: ["englishGrammar", "englishConversation"],
  },
  englishConversation: {
    path: "/spoken-english-course",
    group: "English Courses",
    metaTitle: "Spoken English Course Online | Grammar & Fluency Classes",
    title: "Spoken English & Communication Course for All Levels",
    description: "Improve your spoken English fluency, grammar, and confidence online with Ihsan Ullah Fareed. Interactive English lessons for students and working professionals.",
    intro: "Speak clearly and confidently in interviews, workplaces, and everyday conversations with a practical spoken English course focused on real communication and essential grammar.",
    curriculum: ["Everyday and professional conversation", "Essential grammar for accurate speech", "Listening and pronunciation practice", "Interview, workplace, and role-play practice"],
    outcomes: ["Speak more comfortably in real situations", "Improve fluency and sentence accuracy", "Communicate confidently in work and study"],
    audience: "Students, job seekers, professionals, and learners who want practical spoken English.",
    parentPath: "/english-courses",
    related: ["englishGrammar"],
    faqs: [
      { question: "How do you help shy beginners start speaking English fluently?", answer: "Lessons begin with manageable phrases and guided speaking practice, then increase in difficulty through supportive repetition, feedback, and practical role-play." },
      { question: "Are lessons customized for school students or job seekers?", answer: "Yes. Study plans can focus on school communication, interview preparation, workplace English, or everyday confidence." },
    ],
  },
};

const arabicCourseContent = {
  arabic: {
    group: "دورات اللغة العربية",
    title: "دورات تعليم اللغة العربية لجميع المستويات",
    description: "تعلم العربية الخليجية المنطوقة، والعربية الفصحى الحديثة، والقواعد، والشعر، والكتابة من خلال دروس منظمة للمتعلمين من جميع الأعمار.",
    intro: "اكتسب مهارات عملية في اللغة العربية من خلال دروس موجهة تناسب عمرك ومستواك وأهدافك. اختر دورة في المحادثة أو العربية الفصحى الحديثة أو القواعد أو الشعر أو الكتابة.",
    curriculum: ["أساسيات اللغة العربية المنطوقة والمكتوبة", "المفردات والنطق وبناء الجمل", "تدريبات موجهة على القراءة والكتابة والمحادثة"],
    outcomes: ["التواصل بثقة أكبر", "قراءة العربية وفهمها وفق مستواك", "متابعة التعلم في دورة عربية متخصصة"],
    audience: "للمبتدئين والمتعلمين من جميع الأعمار الراغبين في مسار واضح ومشجع لتعلم العربية.",
  },
  gulfArabic: {
    group: "دورات اللغة العربية",
    title: "دروس العربية الخليجية المحكية (الخليجية)",
    description: "تعلم العربية الخليجية المحكية من خلال تدريب عملي على المفردات اليومية والنطق والاستماع والمحادثات الواقعية.",
    intro: "اكتسب الثقة لفهم العربية الخليجية واستخدامها في المواقف اليومية. تركز الدروس على التعبيرات الخليجية العملية والنطق والاستماع والمحادثة، وليس على العبارات المدرسية فقط.",
    curriculum: ["التحيات والتعبيرات اليومية المفيدة", "المفردات الشائعة وأنماط الجمل", "تدريبات النطق والاستماع", "تمثيل مواقف المحادثة الواقعية"],
    outcomes: ["إجراء المحادثات اليومية الشائعة", "فهم التعبيرات الخليجية المتداولة", "التحدث بنطق أوضح وثقة أكبر"],
    audience: "لمن يستعد للتواصل مع متحدثي اللهجات الخليجية، من المبتدئين ومن لديهم أساسيات في العربية.",
  },
  fushaArabic: {
    group: "دورات اللغة العربية",
    title: "دورة العربية الفصحى الحديثة",
    description: "ادرس العربية الفصحى الحديثة من خلال دروس منظمة في القراءة والمفردات وتكوين الجمل والتحدث والفهم.",
    intro: "تعلم العربية الفصحى الحديثة من خلال منهج متوازن للقراءة والتحدث والاستماع والكتابة. تنتقل الدروس من المفردات الأساسية وأنماط الجمل إلى الفهم والتعبير الواضح.",
    curriculum: ["الحروف العربية والأصوات وتنمية المفردات", "تركيب الجمل والقواعد المفيدة", "فهم المقروء والكتابة الموجهة", "التدرب على التحدث بالفصحى الحديثة"],
    outcomes: ["قراءة النصوص العربية المناسبة للمستوى وفهمها", "تكوين جمل صحيحة", "التعبير عن الأفكار بفصحى واضحة"],
    audience: "للطلاب الراغبين في تأسيس قوي في العربية الفصحى للتعليم أو القراءة أو التواصل أو مواصلة الدراسة.",
  },
  standardArabic: {
    group: "دورات اللغة العربية",
    title: "دورة العربية الفصحى القياسية",
    description: "تعلم العربية القياسية من خلال دروس منظمة في القراءة والمفردات والنطق والقواعد والاستماع والكتابة والمحادثة الواضحة.",
    intro: "ابنِ أساساً موثوقاً في العربية القياسية للقراءة والتواصل والدراسة وتعلم النصوص الإسلامية والأدبية. تجمع الدروس الشرح الواضح بالتدريب العملي في التحدث والاستماع والكتابة.",
    curriculum: ["مفردات ونطق العربية القياسية الأساسية", "القراءة وبناء الجمل", "القواعد الأساسية والتعبير المكتوب", "التدريب على الاستماع والمحادثة الموجهة"],
    outcomes: ["فهم العربية القياسية المناسبة للمستوى", "بناء جمل دقيقة وتقوية المفردات", "التواصل بوضوح أكبر بالعربية الفصحى"],
    audience: "للمبتدئين والمتعلمين الراغبين في تأسيس منظم في العربية القياسية.",
  },
  arabicGrammar: {
    group: "دورات اللغة العربية",
    title: "دروس قواعد اللغة العربية",
    description: "افهم قواعد اللغة العربية من خلال شرح واضح وتدريب موجه على تركيب الجمل والقواعد الأساسية والتعبير السليم.",
    intro: "اجعل قواعد العربية أسهل فهماً بربطها بأمثلة حقيقية في القراءة والكتابة والتحدث. تتدرج الدروس خطوة بخطوة مع تدريبات تناسب مستوى المتعلم.",
    curriculum: ["أقسام الكلام وأنماط الجمل", "المفاهيم الأساسية في النحو والصرف", "القواعد في أمثلة القراءة والكتابة", "تدريبات على تصحيح الجمل وبنائها"],
    outcomes: ["تمييز تراكيب الجمل العربية الأساسية", "تطبيق القواعد بدقة أكبر", "تحسين فهم المقروء والكتابة"],
    audience: "لمتعلمي العربية الراغبين في تقوية أساسهم أو استخدام القواعد العربية بدقة أكبر.",
  },
  arabicPoetry: {
    group: "دورات اللغة العربية",
    title: "دورة الشعر والأدب العربي",
    description: "اكتشف الشعر والأدب العربي من خلال القراءة الموجهة والمفردات الأدبية والتحليل والتعبير الشعري والتدريب على الكتابة.",
    intro: "اكتشف كيف ينقل الشعر العربي المعاني والصور والمشاعر. تنمي الدروس فهم الأدب، وتتيح للطلاب مناقشة الشعر العربي وإنشاء أبيات شعرية.",
    curriculum: ["قراءة مختارات من الشعر العربي", "فهم الصور والمفردات والموضوعات", "مدخل إلى التعبير والأسلوب الشعري", "كتابة أبيات عربية ومناقشتها"],
    outcomes: ["قراءة الشعر ومناقشته بفهم أعمق", "تنمية المفردات الأدبية ومهارة التحليل", "التدرب على التعبير عن الأفكار بالشعر العربي"],
    audience: "للطلاب المهتمين بالأدب العربي والشعر والإبداع أو تقوية مهارات الكتابة العربية.",
  },
  quran: {
    group: "دراسات القرآن",
    title: "دروس القرآن للأطفال والكبار",
    description: "تعلم القرآن ضمن مسار منظم يشمل أساسيات القاعدة وتلاوة النظر والتجويد والحفظ للمتعلمين من جميع الأعمار.",
    intro: "اتبع مساراً لتعلم القرآن يناسب مستواك، بدءاً من تعلم الحروف العربية وصولاً إلى التلاوة والحفظ. تسير الدروس بوتيرة تساعد على الممارسة والتقدم بثبات.",
    curriculum: ["أساسيات الحروف العربية والقراءة", "تلاوة القرآن وتحسين الطلاقة", "أحكام التجويد بالتدريب الموجه", "خطط الحفظ والمراجعة"],
    outcomes: ["تأسيس قوي لقراءة القرآن", "تحسين التلاوة بالتدريب المنظم", "بناء عادة مستمرة للحفظ والمراجعة"],
    audience: "للأطفال والكبار المبتدئين في قراءة القرآن أو الراغبين في تحسين التلاوة أو حفظ القرآن.",
  },
  qaida: {
    group: "دراسات القرآن",
    title: "القاعدة النورانية وأساسيات قراءة القرآن",
    description: "تعلم القاعدة النورانية خطوة بخطوة، من الحروف العربية والنطق إلى تركيب الحروف والاستعداد لقراءة القرآن.",
    intro: "ابدأ قراءة القرآن بالتدرب المتأني على الحروف العربية وأصواتها وتركيبها. تبني دروس القاعدة النورانية مهارات القراءة الأساسية قبل الانتقال إلى تلاوة القرآن.",
    curriculum: ["التعرف إلى الحروف العربية وأشكالها", "النطق الصحيح ومخارج الحروف", "تركيب الحروف وقراءة الكلمات", "الحركات القصيرة وقواعد القراءة الأساسية"],
    outcomes: ["التعرف إلى الحروف العربية ونطقها", "قراءة الكلمات العربية المتصلة", "الاستعداد لبدء قراءة القرآن نظراً"],
    audience: "للمبتدئين من جميع الأعمار ممن يتعلمون القراءة العربية أو يبدأون دراسة القرآن.",
  },
  nazra: {
    group: "دراسات القرآن",
    title: "قراءة القرآن نظراً مع التجويد",
    description: "حسّن قراءة القرآن نظراً من خلال التلاوة الموجهة وتدريبات الطلاقة وتعليم التجويد خطوة بخطوة.",
    intro: "طور تلاوتك للقرآن لتكون أدق وأكثر طلاقة من خلال القراءة المنتظمة والتدرب الموجه على التجويد. تركز الدروس على تطبيق أحكام التلاوة أثناء القراءة وفق مستوى الطالب.",
    curriculum: ["قراءة مختارات من آيات القرآن", "تدريبات الطلاقة والقراءة المنتظمة", "أحكام التجويد الأساسية وتطبيقها", "تصحيح أخطاء النطق الشائعة"],
    outcomes: ["قراءة مقاطع القرآن بطلاقة أكبر", "تطبيق أحكام التجويد الأساسية أثناء التلاوة", "اكتساب الثقة بالممارسة المنتظمة"],
    audience: "لمن يعرف أساسيات القراءة العربية ويرغب في تحسين تلاوة القرآن والتجويد.",
  },
  hifz: {
    group: "دراسات القرآن",
    title: "حفظ القرآن ومراجعته",
    description: "ابدأ حفظ القرآن أو واصله وفق خطة منظمة تشمل الحفظ والمراجعة المنتظمة والتلاوة والتقدم بحسب وتيرتك.",
    intro: "احفظ القرآن تدريجياً من خلال خطة دراسية مناسبة ومراجعة منتظمة. تركز الدروس على صحة التلاوة وثبات الحفظ وتكوين روتين يساعد على الاستمرار.",
    curriculum: ["وضع جدول حفظ قابل للتحقيق", "إعداد وتسميع المقرر الجديد", "المراجعة اليومية والتراكمية", "متابعة التقدم ووسائل تثبيت الحفظ"],
    outcomes: ["اتباع روتين منتظم للحفظ", "تقوية ثبات الحفظ بالمراجعة المخططة", "تلاوة المحفوظ بثقة متزايدة"],
    audience: "للطلاب القادرين على قراءة القرآن والراغبين في بدء الحفظ أو مواصلته بخطة موجهة.",
  },
  islamicStudies: {
    group: "الدراسات الإسلامية",
    title: "دورات الدراسات الإسلامية",
    description: "استكشف دروس الحديث والفقه المنظمة، مع دراسة النصوص والمفاهيم الأساسية والتطبيقات العملية.",
    intro: "ادرس المواد الإسلامية الأساسية من خلال دروس واضحة وموجهة. تعرف إلى دراسة الحديث والفقه واختر المسار المناسب لاهتماماتك ومستواك.",
    curriculum: ["قراءة موجهة لنصوص مختارة من الحديث", "مصطلحات الفقه ومفاهيمه الأساسية", "دراسة منظمة للموضوعات ومراجعتها"],
    outcomes: ["تأسيس لمواصلة دراسة العلوم الإسلامية", "فهم المصطلحات والأفكار الأساسية في كل مادة", "ربط الدراسة بالتأمل العملي الواعي"],
    audience: "للمتعلمين الراغبين في مدخل منظم إلى الحديث أو أساسيات الفقه الإسلامي.",
  },
  nikahGuidance: {
    group: "الدراسات الإسلامية",
    title: "دورة إرشاد الزواج والنيكاح",
    description: "تعرف إلى الأسس الإسلامية وآداب النكاح ومسؤوليات الزواج وحقوق الأسرة والاستعداد لعلاقة زوجية قائمة على الإيمان.",
    intro: "ادرس النكاح بإرشاد واضح ومحترم ومنظم يشمل المبادئ الإسلامية والاستعداد وحقوق الزوجين ومسؤولياتهما والتواصل والأسئلة الأسرية العملية.",
    curriculum: ["الغرض والمبادئ الأساسية للنكاح", "حقوق الزوجين ومسؤولياتهما", "الاستعداد للزواج والتواصل الأسري", "إرشاد عملي ومسؤول للمواقف الشائعة"],
    outcomes: ["فهم التعاليم الإسلامية الأساسية في الزواج", "التعرف إلى الحقوق والمسؤوليات الأساسية", "الاستعداد للزواج بوضوح وعناية"],
    audience: "للأفراد والعائلات الراغبين في إرشاد منظم ومحترم قبل الزواج أو بعده.",
  },
  hadith: {
    group: "الدراسات الإسلامية",
    title: "دراسة الحديث النبوي والتعلم الموجه",
    description: "ادرس أحاديث مختارة من خلال القراءة الموجهة والمصطلحات الأساسية وفهم السياق والتأمل في الدروس العملية.",
    intro: "ادرس الحديث من خلال القراءة المتأنية والشرح الموجه. تقدم الدروس أحاديث مختارة وتوضح المصطلحات المهمة وسياقها وما فيها من دروس للحياة اليومية.",
    curriculum: ["قراءة نصوص مختارة من الحديث", "فهم المصطلحات العربية الأساسية", "مناقشة السياق والمعنى", "التأمل في الدروس العملية والآداب"],
    outcomes: ["فهم المعنى الأساسي للأحاديث المدروسة", "التعرف إلى مفردات الحديث", "ربط التعلم بالتأمل العملي"],
    audience: "للطلاب الراغبين في مدخل منظم إلى الحديث أو دراسة نصوص مختارة بإرشاد.",
  },
  fiqh: {
    group: "الدراسات الإسلامية",
    title: "دراسة الفقه الإسلامي",
    description: "تعلم أساسيات الفقه من خلال دراسة منظمة للمفاهيم والعبادات والمصطلحات والمسائل العملية.",
    intro: "ادرس أساسيات الفقه بطريقة واضحة ومنظمة، مع التركيز على المفاهيم المهمة والمعرفة اللازمة للتعلم عن العبادات والممارسات اليومية.",
    curriculum: ["مصطلحات الفقه وأصوله الأساسية", "أساسيات الطهارة والصلاة", "دراسة منظمة لموضوعات مختارة", "أسئلة موجهة ومراجعة"],
    outcomes: ["فهم المفاهيم الأساسية في الفقه", "التعرف إلى المصطلحات المستخدمة في الدراسة", "اتباع منهج منظم لتعلم المسائل العملية"],
    audience: "للمتعلمين الراغبين في تأسيس موجه في الفقه الإسلامي والموضوعات العملية الأساسية.",
  },
  urdu: {
    group: "دورات الأردية",
    title: "دورات اللغة والأدب والشعر الأردية",
    description: "استكشف تعلم اللغة الأردية ودراسة الشعر من خلال القراءة والمفردات والتعبير والتذوق الأدبي والتدريب على الكتابة.",
    intro: "اختر مساراً منظماً لتعلم الأردية أو التعبير الأدبي. تساعد الدروس المتعلمين على فهم المفردات والشعر والصور والكتابة بالأردية.",
    curriculum: ["أساسيات القراءة والمفردات الأردية", "فهم الشعر والتعبير الأدبي", "التحليل والمناقشة الموجهة", "الكتابة والتدريب الإبداعي"],
    outcomes: ["قراءة الأردية بثقة أكبر", "فهم لغة الشعر والصور الأدبية", "التعبير بوضوح بالكتابة الأردية"],
    audience: "للمهتمين باللغة والأدب والشعر والكتابة الإبداعية بالأردية.",
  },
  urduPoetry: {
    group: "دورات الأردية",
    title: "دورة تعلم الشعر الأردية",
    description: "تعلم قراءة وفهم الشعر الأردية من خلال دراسة الغزل والنظم والمفردات الأدبية والمعاني والصور والتعبير الإبداعي.",
    intro: "اكتشف جمال ومعاني الشعر الأردية من خلال غزليات ونظم مختارة. تبني الدروس المفردات الأدبية والتحليل والثقة في التلاوة والكتابة.",
    curriculum: ["قراءة غزليات ونظم مختارة", "فهم الاستعارة والصور والموضوعات", "المفردات الأدبية والتحليل", "التلاوة والكتابة الإبداعية الموجهة"],
    outcomes: ["فهم الشعر الأردية بعمق أكبر", "تمييز الصور والأشكال الشعرية الشائعة", "تلاوة وكتابة الشعر الأردية بثقة"],
    audience: "للمهتمين بالشعر والغزل والنظم والأدب والكتابة الإبداعية بالأردية.",
  },
  english: {
    group: "دورات اللغة الإنجليزية",
    title: "دورات اللغة الإنجليزية للقواعد والمحادثة",
    description: "طور مهاراتك العملية في الإنجليزية من خلال دورات مركزة في القواعد والمحادثة للمتعلمين الراغبين في تواصل أوضح.",
    intro: "اختر مساراً متخصصاً لتحسين تواصلك باللغة الإنجليزية. ادرس القواعد لتكوين جمل أدق أو تدرب على المحادثة لاكتساب الثقة في المواقف اليومية.",
    curriculum: ["القواعد الأساسية وبناء الجملة", "المفردات والتعبيرات اليومية", "تدريبات موجهة على التحدث والاستماع"],
    outcomes: ["التواصل باللغة الإنجليزية بوضوح أكبر", "تقوية أساسيات القواعد", "التدرب على التحدث بثقة أكبر"],
    audience: "للمتعلمين الراغبين في تحسين الإنجليزية للتواصل اليومي أو الدراسي أو المهني.",
  },
  englishGrammar: {
    group: "دورات اللغة الإنجليزية",
    title: "دورة قواعد اللغة الإنجليزية",
    description: "حسّن قواعد اللغة الإنجليزية من خلال دروس واضحة وتدريبات على بناء الجملة والأزمنة وأقسام الكلام والكتابة اليومية.",
    intro: "قوّ لغتك الإنجليزية من خلال تعليم عملي للقواعد. توضح الدروس طريقة بناء الجمل وتتيح للمتعلمين تطبيق القواعد في التحدث والكتابة.",
    curriculum: ["أقسام الكلام وتركيب الجملة", "أزمنة الأفعال والتوافق بين الفاعل والفعل", "الأسئلة والنفي والتراكيب الشائعة", "تدريبات القواعد للكتابة والمحادثة"],
    outcomes: ["تكوين جمل أوضح وأكثر دقة", "استخدام الأزمنة الشائعة بثقة أكبر", "تطبيق القواعد في التواصل اليومي"],
    audience: "للمتعلمين الراغبين في تأسيس قواعد الإنجليزية أو تحسين دقة التحدث والكتابة.",
  },
  englishConversation: {
    group: "دورات اللغة الإنجليزية",
    title: "دورة المحادثة باللغة الإنجليزية",
    description: "اكتسب الثقة في التحدث بالإنجليزية من خلال المحادثة الموجهة والمفردات المفيدة وتدريب النطق والمواقف اليومية.",
    intro: "تدرب على التحدث بالإنجليزية في بيئة داعمة ومنظمة. تستخدم الدروس موضوعات يومية ومحادثات موجهة لتنمية الطلاقة والاستماع والمفردات المفيدة.",
    curriculum: ["التعارف والمحادثات اليومية", "المفردات المفيدة والتعبيرات الطبيعية", "تدريبات الاستماع والنطق", "نقاشات موجهة وتمثيل الأدوار"],
    outcomes: ["التحدث براحة أكبر في المواقف الشائعة", "توسيع المفردات العملية", "تحسين الاستماع والاستجابة في المحادثة"],
    audience: "لمتعلمي الإنجليزية الراغبين في اكتساب الثقة في مواقف الحياة اليومية أو الدراسة أو العمل.",
  },
};

const interfaceText = {
  en: {
    home: "Home", arabic: "Arabic", quran: "Quran", islamic: "Islamic Studies", english: "English", urdu: "Urdu", pashto: "Pashto", contact: "Contact",
    ask: "Ask about lessons", study: "What you will study", outcomes: "Learning outcomes", audience: "Who this course is for",
    related: "Explore related courses", footer: "All rights reserved.", contactCourse: "Contact about this course", toggle: "العربية", languageLabel: "Switch to Arabic",
  },
  ar: {
    home: "الرئيسية", arabic: "العربية", quran: "القرآن", islamic: "الدراسات الإسلامية", english: "الإنجليزية", urdu: "الأردية", pashto: "البشتونية", contact: "تواصل",
    ask: "استفسر عن الدروس", study: "ماذا ستتعلم", outcomes: "مخرجات التعلم", audience: "لمن هذه الدورة؟",
    related: "اكتشف الدورات ذات الصلة", footer: "جميع الحقوق محفوظة.", contactCourse: "تواصل للاستفسار عن الدورة", toggle: "English", languageLabel: "التبديل إلى الإنجليزية",
  },
  ur: {
    home: "صفحۂ اول", arabic: "عربی", quran: "قرآن", islamic: "اسلامی علوم", english: "انگریزی", urdu: "اردو", pashto: "پشتو", contact: "رابطہ",
    ask: "اس سبق کے بارے میں پوچھیں", study: "آپ کیا سیکھیں گے", outcomes: "تعلیمی نتائج", audience: "یہ کورس کس کے لیے ہے",
    related: "متعلقہ کورسز دیکھیں", footer: "جملہ حقوق محفوظ ہیں۔", contactCourse: "کورس کے بارے میں رابطہ کریں", toggle: "English", languageLabel: "Website language",
  },
  ps: {
    home: "کور پاڼه", arabic: "عربي", quran: "قرآن", islamic: "اسلامي زده کړې", english: "انګلیسي", urdu: "اردو", pashto: "پښتو", contact: "اړیکه",
    ask: "د درسونو په اړه پوښتنه وکړئ", study: "تاسو څه به زده کړئ", outcomes: "د زده کړې پایلې", audience: "دا کورس د چا لپاره دی",
    related: "اړوند کورسونه وګورئ", footer: "ټول حقونه خوندي دي.", contactCourse: "د کورس په اړه اړیکه ونیسئ", toggle: "English", languageLabel: "د ویب پاڼې ژبه",
  },
};

const CoursePage = ({ course }) => {
  const { language, setLanguage } = useLanguage();
  const isArabic = language === "ar";
  const isUrdu = language === "ur";
  const isPashto = language === "ps";
  const isRtl = isArabic || isUrdu || isPashto;
  const content = isArabic ? arabicCourseContent[Object.keys(courses).find((key) => courses[key] === course)] : course;
  const labels = interfaceText[language];

  useEffect(() => {
    const previousTitle = document.title;
    const descriptionTag = document.querySelector('meta[name="description"]');
    const previousDescription = descriptionTag?.content;
    const metaDescription = descriptionTag ?? document.createElement("meta");
    if (!descriptionTag) {
      metaDescription.name = "description";
      document.head.append(metaDescription);
    }
    metaDescription.content = content.description;

    const canonicalTag = document.querySelector('link[rel="canonical"]');
    const previousCanonical = canonicalTag?.href;
    const canonical = canonicalTag ?? document.createElement("link");
    if (!canonicalTag) {
      canonical.rel = "canonical";
      document.head.append(canonical);
    }
    const pageUrl = `${window.location.origin}${course.path}`;
    canonical.href = pageUrl;
    const pageTitle = content.metaTitle ?? `${content.title} | Ihsan Ullah Fareed`;
    document.title = pageTitle;

    const setMeta = (attribute, key, value) => {
      let tag = document.head.querySelector(`meta[${attribute}="${key}"]`);
      const previousValue = tag?.getAttribute("content");
      if (!tag) {
        tag = document.createElement("meta");
        tag.setAttribute(attribute, key);
        document.head.append(tag);
      }
      tag.setAttribute("content", value);
      return { tag, previousValue };
    };

    const ogTitle = setMeta("property", "og:title", pageTitle);
    const ogDescription = setMeta("property", "og:description", content.description);
    const ogUrl = setMeta("property", "og:url", pageUrl);
    const ogType = setMeta("property", "og:type", "website");
    const twitterCard = setMeta("name", "twitter:card", "summary");
    const twitterTitle = setMeta("name", "twitter:title", pageTitle);
    const twitterDescription = setMeta("name", "twitter:description", content.description);

    const structuredData = document.createElement("script");
    structuredData.type = "application/ld+json";
    structuredData.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Course",
      name: content.title,
      description: content.description,
      url: pageUrl,
      provider: {
        "@type": "Organization",
        name: "Ihsan Ullah Fareed",
        url: window.location.origin,
      },
    });
    document.head.append(structuredData);

    const faqData = content.faqs?.length
      ? (() => {
          const faqStructuredData = document.createElement("script");
          faqStructuredData.type = "application/ld+json";
          faqStructuredData.dataset.courseFaq = "true";
          faqStructuredData.text = JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: content.faqs.map((faq) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: faq.answer,
              },
            })),
          });
          document.head.append(faqStructuredData);
          return faqStructuredData;
        })()
      : null;

    return () => {
      document.title = previousTitle;
      if (previousDescription === undefined) metaDescription.remove();
      else metaDescription.content = previousDescription;
      if (previousCanonical === undefined) canonical.remove();
      else canonical.href = previousCanonical;
      structuredData.remove();
      faqData?.remove();

      [ogTitle, ogDescription, ogUrl, ogType, twitterCard, twitterTitle, twitterDescription].forEach(({ tag, previousValue }) => {
        if (previousValue === undefined) tag.remove();
        else tag.setAttribute("content", previousValue);
      });
    };
  }, [content, course]);

  const relatedCourses = course.related.map((key) => courses[key]);

  return (
    <div dir={isRtl ? "rtl" : "ltr"} lang={language} className={`min-h-screen bg-zinc-950 text-zinc-100 ${isUrdu || isPashto ? "urdu-content" : ""}`}>
      <header className="border-b border-zinc-800/70 px-6 py-5 md:px-10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4">
          <nav aria-label="Main navigation" className="flex flex-wrap items-center gap-x-7 gap-y-3 text-sm text-zinc-300">
            <Link to="/" className="font-semibold text-white hover:text-amber-300">{labels.home}</Link>
            <Link to="/arabic-courses" className="hover:text-amber-300">{labels.arabic}</Link>
            <Link to="/quran-studies" className="hover:text-amber-300">{labels.quran}</Link>
            <Link to="/islamic-studies" className="hover:text-amber-300">{labels.islamic}</Link>
            <Link to="/english-courses" className="hover:text-amber-300">{labels.english}</Link>
            <Link to="/urdu-courses" className="hover:text-amber-300">{labels.urdu}</Link>
            <Link to="/pashto-courses" className="hover:text-amber-300">{labels.pashto}</Link>
            <Link to="/contact" className="hover:text-amber-300">{labels.contact}</Link>
          </nav>
          <select
            value={language}
            onChange={(event) => setLanguage(event.target.value)}
            aria-label={labels.languageLabel}
            className="rounded-full border border-zinc-700 bg-zinc-900/80 px-3 py-2 text-sm font-semibold text-zinc-100 transition hover:border-amber-300"
          >
            <option value="en">English</option>
            <option value="ar">العربية</option>
            <option value="ur">اردو</option>
            <option value="ps">پښتو</option>
          </select>
        </div>
      </header>

      <main>
        <section className="border-b border-zinc-800/70 px-6 py-16 md:px-10 md:py-20">
          <div className="mx-auto max-w-5xl">
            <nav aria-label="Breadcrumb" className="mb-8 text-sm text-zinc-400">
              <Link to="/" className="hover:text-amber-300">Home</Link>
              <span className="px-2" aria-hidden="true">/</span>
              {course.parentPath ? (
                <>
                  <Link to={course.parentPath} className="hover:text-amber-300">{content.group}</Link>
                  <span className="px-2" aria-hidden="true">/</span>
                </>
              ) : null}
              <span className="text-zinc-200">{content.title}</span>
            </nav>
            <p className="text-sm font-semibold text-amber-300">{content.group}</p>
            <h1 className="mt-4 max-w-4xl text-4xl font-semibold leading-tight sm:text-5xl">{content.title}</h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-zinc-300">{content.intro}</p>
            <Link to="/contact" className="mt-8 inline-flex items-center rounded-full bg-amber-400 px-6 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-amber-300">
              {labels.ask} <ChevronRight className={`${isArabic ? "mr-2 rotate-180" : "ml-2"} h-4 w-4`} />
            </Link>
          </div>
        </section>

        <section className="px-6 py-14 md:px-10 md:py-16">
          <div className="mx-auto grid max-w-5xl gap-12 lg:grid-cols-2">
            <article>
              <h2 className="text-2xl font-semibold">{labels.study}</h2>
              <ul className="mt-6 space-y-4 text-zinc-300">
                {content.curriculum.map((item) => <li key={item} className="border-b border-zinc-800 pb-4">{item}</li>)}
              </ul>
            </article>
            <article>
              <h2 className="text-2xl font-semibold">{labels.outcomes}</h2>
              <ul className="mt-6 space-y-4 text-zinc-300">
                {content.outcomes.map((item) => <li key={item} className="border-b border-zinc-800 pb-4">{item}</li>)}
              </ul>
              <h2 className="mt-10 text-2xl font-semibold">{labels.audience}</h2>
              <p className="mt-4 leading-7 text-zinc-400">{content.audience}</p>
            </article>
          </div>
        </section>

        {content.faqs?.length ? (
          <section className="border-t border-zinc-800/70 px-6 py-14 md:px-10">
            <div className="mx-auto max-w-5xl">
              <h2 className="text-2xl font-semibold">Frequently Asked Questions</h2>
              <div className="mt-6 space-y-4">
                {content.faqs.map((faq) => (
                  <article key={faq.question} className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-5">
                    <h3 className="font-semibold text-zinc-100">{faq.question}</h3>
                    <p className="mt-3 leading-7 text-zinc-400">{faq.answer}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>
        ) : null}

        <section className="border-t border-zinc-800/70 px-6 py-14 md:px-10">
          <div className="mx-auto max-w-5xl">
            <h2 className="text-2xl font-semibold">{labels.related}</h2>
            <div className="mt-6 flex flex-wrap gap-3">
              {relatedCourses.map((related) => (
                <Link key={related.path} to={related.path} className="rounded-full border border-zinc-700 px-4 py-2 text-sm text-zinc-200 transition hover:border-amber-300 hover:text-amber-300">
                  {isArabic ? arabicCourseContent[Object.keys(courses).find((key) => courses[key] === related)]?.title ?? related.title : related.title}
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-zinc-800/70 px-6 py-8 md:px-10">
        <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-4 text-sm text-zinc-400">
          <p>© 2026 Ihsan Ullah Fareed. {labels.footer}</p>
          <Link to="/contact" className="hover:text-amber-300">{labels.contactCourse}</Link>
        </div>
      </footer>
    </div>
  );
};

export default CoursePage;