import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import Seo, { absoluteUrl } from "../components/Seo";

const coursesFirst = {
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
    related: ["gulfArabic", "standardArabic", "arabicGrammar", "arabicPoetry"],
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
    parentPath: "/quran-reading-memorization-course",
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
    parentPath: "/quran-reading-memorization-course",
    related: ["quran", "qaida", "hifz"],
  },
};

const coursesExtended = {
  hifz: {
    path: "/quran-studies/hifz",
    group: "Quran Studies",
    title: "Quran Hifz Memorization and Revision",
    description: "Work toward Quran Hifz with a structured memorization plan, regular revision, recitation practice, and progress suited to your pace.",
    intro: "Build Quran memorization steadily with a manageable lesson plan and consistent revision. The focus is on accurate recitation, retention, and forming a routine that supports lasting progress.",
    curriculum: ["Setting an achievable memorization schedule", "New lesson preparation and recitation", "Daily and cumulative revision", "Progress review and retention strategies"],
    outcomes: ["Follow a consistent Hifz routine", "Strengthen retention through planned revision", "Recite memorized passages with growing confidence"],
    audience: "Students who can read Quran and are ready to begin or continue a guided memorization plan.",
    parentPath: "/quran-reading-memorization-course",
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

export const courses = {
  ...coursesFirst,
  ...coursesExtended,
};

const courseDetailsExtended = {
  hifz: {
    modules: [
      "Preparation and accuracy: review the new passage, identify difficult words, and recite it correctly before memorization begins.",
      "New lesson routine: divide a passage into manageable units, connect them in sequence, and recite the complete lesson from memory with controlled support.",
      "Revision system: schedule recent, weekly, and cumulative review, then use recitation checks to identify which portions need another cycle.",
    ],
    notFor: "This course is not for learners who cannot yet read Quran passages reliably. A learner who needs foundational reading support should begin with Qaida or Nazra.",
    format: "A lesson combines passage preparation, repeated recitation, memory checking, and revision. The teacher records the next review target and adjusts the plan after each session.",
    pacing: "The new-lesson amount is set by the learner's age, reading ability, and available practice time. Revision receives a fixed place in the plan so that progress does not weaken earlier memorization.",
    languageNotes: "The course follows a structured online Quran Hifz memorization and revision schedule, with quran hifz aur manzil dohrane ka asan tariqa for regular practice. Urdu learners can join آن لائن حفظِ قرآن اور منزل دہرانے کا کورس, while Arabic learners receive برنامج حفظ القرآن الكريم ومراجعته أونلاين. Pashto learners can use د قران کریم حفظ او دورې انلاین پروګرام.",
    faqs: [
      { question: "How much new Hifz should a learner take each day?", answer: "The amount should be small enough to recite accurately and review consistently. A placement discussion considers age, reading ability, schedule, and retention." },
      { question: "What happens when a memorized portion is forgotten?", answer: "The learner repeats the affected unit with controlled support, then adds it to a shorter review cycle until it can be recited accurately without prompting." },
      { question: "How is revision scheduled?", answer: "Revision includes recent lessons, weekly portions, and cumulative review. The schedule varies by the learner's volume, but no new lesson should replace all earlier review." },
    ],
  },
  hadith: {
    modules: [
      "Text foundations: learn the terminology used for narrations, chains, reports, and the basic structure of a selected Hadith collection.",
      "Context and meaning: read a selected narration, identify its situation, vocabulary, and key message, and distinguish the text from later explanation.",
      "Practical lessons: discuss authentic scholarly explanations, responsible application, and how to connect the narration to worship, character, and daily conduct.",
    ],
    notFor: "This course is not a shortcut to issuing legal rulings, a survey of every Hadith collection, or a substitute for advanced Hadith methodology and scholarly training.",
    format: "Lessons use a selected text, a vocabulary and context review, a guided explanation, and a discussion of practical lessons. Learners are encouraged to ask questions rather than memorize isolated translations.",
    pacing: "A learner begins with a small number of accessible narrations and progresses to more complex terminology and context only after demonstrating careful reading and understanding.",
    languageNotes: "This online Hadith studies course authentic Prophetic traditions uses guided reading and hadees e nabvi samajhne aur parhne ka course explanations. Urdu learners can study آن لائن درسِ حدیث کورس (مستند احادیث کی سمجھ), while Arabic learners receive دورة دراسة الحديث النبوي الشريف وفهمه. Pashto learners can follow د حدیث شریف زده کړې او فهم انلاین کورس.",
    faqs: [
      { question: "Which books are covered?", answer: "The course may use major authentic collections or foundational texts, with selections adapted to the learner's level, language, and study goals." },
      { question: "Does the course teach chains of narration?", answer: "Yes. Learners are introduced to basic chain terminology and the purpose of transmission, but advanced isnad analysis requires deeper specialized study." },
      { question: "How are practical applications handled?", answer: "Applications are discussed through authentic explanations and the text's context. Personal legal questions are referred to a qualified scholar." },
    ],
  },
  fiqh: {
    modules: [
      "Foundations: learn essential Fiqh terminology, the purpose of a ruling, and the difference between a general principle and a particular case.",
      "Worship: study purification, prayer, fasting, and Zakat through the sequence of an act, its conditions, and common practical questions.",
      "Daily dealings: examine transactions, family-related topics, and everyday choices, with attention to evidence, context, and the limits of general instruction.",
    ],
    notFor: "This course is not an individualized fatwa service, a complete madhhab encyclopedia, or a replacement for qualified scholarly advice in personal legal cases.",
    format: "Each topic begins with a clear principle, continues through examples and common mistakes, and ends with guided questions that reveal whether the learner can apply the rule correctly.",
    pacing: "The course moves from foundational worship topics to more detailed transactions and family questions. New rulings are introduced only after the learner can explain the basic principle.",
    languageNotes: "The practical Islamic Fiqh course for daily worship and rules covers rozmarrah zindagi ke masail aur fiqh course topics. Urdu learners can join اسلامی فقہ کورس (عبادات اور روزمرہ کے مسائل), while Arabic learners receive دورة الفقه الإسلامي الميسر للعبادات والمعاملات. Pashto learners can use د اسلامي فقهې اسانه کورس د ورځنیو مسایلو لپاره.",
    faqs: [
      { question: "Which topics are covered first?", answer: "The course usually begins with purification and prayer, then moves to fasting, Zakat, and selected daily dealings according to the learner's needs." },
      { question: "Does the course teach differences of scholarly opinion?", answer: "Where relevant, major differences are explained at a level appropriate to the learner, with emphasis on the reason for the difference rather than a list of labels." },
      { question: "Can I ask about my personal case?", answer: "General examples can be discussed, but personal rulings require a qualified scholar who knows the complete circumstances, evidence, and local context." },
    ],
  },
  urdu: {
    modules: [
      "Script and reading: recognize Urdu letters, forms, vowel marks, and common word patterns, then practice short passages at a controlled pace.",
      "Language and expression: build everyday vocabulary, sentence patterns, idioms, and the grammar needed for clear speaking and writing.",
      "Literary pathway: read selected poetry and prose, discuss imagery and tone, and choose a deeper route into Ghazal, Nazm, or creative writing.",
    ],
    notFor: "This overview is not a full Urdu language course or a substitute for a dedicated poetry program. It is intended to explain pathways and help learners choose a focused direction.",
    format: "The overview compares language foundations, literary reading, and writing practice, then identifies the level and study plan needed for the learner's goal.",
    pacing: "A learner can complete the overview in one session, then begin with script and reading support or move to a poetry pathway if they already have adequate Urdu reading ability.",
    languageNotes: "The overview introduces an online Urdu reading writing and speaking course for beginners, including urdu likhna parhna aur bolna seekhne ka course. Urdu learners can follow اردو زبان لکھنا، پڑھنا اور بولنا سیکھنے کا کورس, while Arabic learners receive دورة تعلم اللغة الأردية قراءة وكتابة ومحادثة. Pashto learners can use د اردو ژبې لوستلو او لیکلو انلاین کورس.",
    faqs: [
      { question: "Should I start with Urdu script or poetry?", answer: "A learner who cannot read Urdu comfortably should start with script and vocabulary. Poetry becomes useful after the learner can follow short lines and basic word patterns." },
      { question: "How is Urdu writing practice organized?", answer: "Writing begins with short sentences and controlled vocabulary, then expands to paragraphs, poetic forms, and creative expression as accuracy improves." },
      { question: "Is Urdu poetry suitable for beginners?", answer: "Yes, if the selected poems are accessible and vocabulary is explained. Advanced meter and classical forms should follow a basic reading foundation." },
    ],
  },
  urduPoetry: {
    modules: [
      "Ghazal reading: examine couplets, refrain, rhyme, and the relationship between a poem's independent lines and its recurring theme.",
      "Nazm and expression: study continuous poetic structure, imagery, metaphor, tone, and the way a unified theme develops across a poem.",
      "Meter and composition: understand Behr, Qafiya, and Radif through selected examples, then write short couplets with guided correction.",
    ],
    notFor: "This course is not a beginner Urdu script course or a general survey of Urdu history. Learners should be able to read basic Urdu or receive separate reading support.",
    format: "Lessons combine a model poem, vocabulary annotation, rhythm and rhyme analysis, recitation, and a short composition task with direct feedback.",
    pacing: "The course begins with accessible couplets and clear imagery. More complex meter, classical diction, and complete Ghazals are introduced after the learner can identify basic patterns.",
    languageNotes: "Learners can learn Urdu poetry Ghazal Nazm and Behr meter rules through urdu shayari ghazal aur behr wazn seekhne ka course. Urdu support is اردو شاعری، غزل، نظم اور بحر و وزن کورس, while Arabic learners receive دورة تعلم الشعر الأردي والغزل والأوزان الشعرية. Pashto learners can follow د اردو شعر، غزل او بحر زده کړې کورس.",
    faqs: [
      { question: "What is the difference between Ghazal and Nazm?", answer: "A Ghazal uses independent rhyming couplets with a recurring refrain, while a Nazm develops a unified theme in a more continuous composition." },
      { question: "Can beginners learn Behr?", answer: "Yes. Beginners start by hearing and counting simple patterns, then move to more complete meter rules after they can recognize rhythm in a selected couplet." },
      { question: "How is creative writing assessed?", answer: "Feedback examines clarity, natural vocabulary, imagery, rhyme, meter, and the learner's ability to revise a line without losing its intended meaning." },
    ],
  },
  pashto: {
    modules: [
      "Pashto script and orthography: recognize Pashto letters, letter forms, vowel marks, and the spelling choices that distinguish Pashto from Urdu and Arabic.",
      "Language skills: build everyday vocabulary, sentence patterns, pronunciation, listening, and speaking through practical topics and guided dialogue.",
      "Literary pathway: read selected Tappa, Ghazal, or Nazam examples, compare their forms, and choose a route toward poetry or creative writing.",
    ],
    notFor: "This overview is not a complete Pashto language or poetry course. It is for learners choosing a pathway and does not replace a focused script, conversation, or literature program.",
    format: "The overview explains Pashto script, spoken language, and literary study, then helps the learner choose a sequence based on reading ability and communication goals.",
    pacing: "A learner with no script knowledge begins with orthography and controlled reading. A learner with reading ability can move directly to conversation or a literary pathway.",
    languageNotes: "The program provides an online Pashto language course for reading writing and speaking, including pashto bolna aur likhna seekhne ki online classes. Urdu learners can join آن لائن پشتو زبان کورس (بول چال اور لکھائی), while Arabic learners receive دورة تعلم اللغة البشتوية للمبتدئين أونلاين. Pashto learners can use د پښتو ژبې لوستلو، لیکلو او خبرو انلاین کورس.",
    faqs: [
      { question: "How is Pashto script different from Urdu?", answer: "Pashto has distinct letters and orthographic conventions, including sounds and spelling patterns that are not represented in the same way in Urdu." },
      { question: "Which skill should a beginner study first?", answer: "A beginner should first establish script recognition and pronunciation, then move to vocabulary and conversation. Poetry should follow a stable reading foundation." },
      { question: "Does this hub teach Pashto poetry?", answer: "It explains the poetry pathway but does not provide the complete literature course. The dedicated Pashto Poetry page gives the detailed syllabus and practice plan." },
    ],
  },
  pashtoPoetry: {
    modules: [
      "Tappa and oral rhythm: hear short traditional forms, identify repetition and rhythm, and practice recitation with attention to Pashto pronunciation.",
      "Ghazal and Nazam: compare rhyme, refrain, imagery, and the way a longer poem develops a theme across its lines.",
      "Composition: use simple rhythm and imagery patterns to write original lines, then revise vocabulary, pronunciation, and the shape of the poem.",
    ],
    notFor: "This course is not a beginner Pashto script class or a general history of Pashto literature. Learners need basic reading ability or a separate foundation plan.",
    format: "Lessons combine recitation, vocabulary explanation, rhythm analysis, and guided composition. Feedback addresses both literary choices and Pashto pronunciation.",
    pacing: "The course begins with short Tappa and accessible Ghazal examples, then introduces longer Nazam and more complex imagery after the learner can read and recite steadily.",
    languageNotes: "The Pashto poetry course covering Ghazal Tappa and Nazam includes pashto shayari tappa aur ghazal seekhne ka course guidance. Urdu learners can study پشتو شاعری کورس (غزل، ٹپہ اور نظم کی تفہیم), while Arabic learners receive دورة الشعر البشتوي وفنون الغزل والتبا. Pashto learners can follow د پښتو شعر کورس (غزل، ټپه او نظم زده کړه).",
    faqs: [
      { question: "What makes Pashto Tappa different from Ghazal?", answer: "Tappa is a short, highly rhythmic oral form, while Ghazal uses rhyming couplets and a recurring refrain. The course studies each form's pronunciation and structure." },
      { question: "Do I need to know classical Pashto vocabulary?", answer: "No. The course begins with accessible language and explains unfamiliar literary terms, then introduces more classical diction only when it supports the selected poem." },
      { question: "Can I compose in Pashto without advanced meter?", answer: "Yes. Beginners can start with clear imagery and short rhythm patterns, then add formal meter and more complex rhyme as their reading improves." },
    ],
  },
  englishGrammar: {
    modules: [
      "Sentence structure: identify subjects, verbs, objects, clauses, and the relationships that make a sentence clear and complete.",
      "Verb systems: practice present, past, future, perfect, and progressive forms, with attention to subject-verb agreement and time meaning.",
      "Editing and application: correct common errors, improve punctuation and word choice, and apply grammar to short speaking and writing tasks.",
    ],
    notFor: "This course is not a beginner phonics program or a full spoken-conversation course. It is intended for learners who can read simple English and want stronger sentence accuracy.",
    format: "Each lesson explains one rule, demonstrates it in a short example, and then uses controlled practice followed by an editing or speaking task.",
    pacing: "Learners begin with a diagnostic review and move through a small number of rules per lesson. Review continues until the rule appears correctly in new sentences.",
    languageNotes: "The step-by-step English grammar course explained in Urdu uses clear examples and asan english grammar tenses course urdu mein practice. Urdu learners can follow آسان انگریزی گرائمر اور ٹینسز کورس اردو میں, while Arabic learners receive دورة قواعد اللغة الإنجليزية للمبتدئين خطوة بخطوة. Pashto learners can use د انګلیسي ګرامر اسانه کورس په پښتو او اردو کې.",
    faqs: [
      { question: "How is grammar practice connected to speaking?", answer: "Learners use the same structures in short spoken responses, which shows whether they can produce a rule naturally rather than only recognize it in a worksheet." },
      { question: "Which tenses are covered?", answer: "The course covers the main present, past, future, perfect, and progressive forms, with emphasis on when to use each tense and how to form it accurately." },
      { question: "How do you check improvement?", answer: "Progress is checked through sentence construction, error correction, short writing, and the learner's ability to explain and reuse a rule in a new context." },
    ],
  },
  english: {
    modules: [
      "Pathway review: compare grammar, spoken communication, and learner goals, then identify the starting level for reading, sentence accuracy, listening, or speaking.",
      "Foundation skills: build essential vocabulary, sentence patterns, listening comprehension, and the grammar needed for clear everyday communication.",
      "Focused next step: choose a grammar course for accuracy or a spoken English course for fluency, interviews, workplace communication, and real-time practice.",
    ],
    notFor: "This overview is not a complete English course or a test-preparation program. It helps learners choose a focused route and does not replace a detailed syllabus.",
    format: "The hub explains the available pathways through short examples and a level-check discussion, then directs the learner to the course that matches the selected goal.",
    pacing: "The overview can be completed in one session. A learner then begins a focused course at a pace based on prior English ability and the amount of weekly practice available.",
    languageNotes: "The hub offers online English language courses for Urdu and Pashto speakers, including urdu aur pashto bolne walon ke liye english course. Urdu learners can choose اردو اور پشتو بولنے والوں کے لیے انگریزی کورس, while Arabic learners receive دورات تعلم اللغة الإنجليزية أونلاين للمبتدئين. Pashto learners can use د انګلیسي ژبې انلاین کورس د پښتنو لپاره.",
    faqs: [
      { question: "Should I choose grammar or spoken English?", answer: "Choose grammar when sentence accuracy and writing are the main need. Choose spoken English when the priority is real-time communication, fluency, and confidence." },
      { question: "Can I study grammar and conversation together?", answer: "Yes. A focused plan can use grammar for accuracy and conversation for production, with practice tasks that connect the two skills." },
      { question: "How is the starting level determined?", answer: "A short review of reading, sentence construction, listening, and speaking identifies which foundations need attention and which pathway is appropriate." },
    ],
  },
  englishConversation: {
    modules: [
      "Everyday communication: practice introductions, requests, opinions, small talk, directions, appointments, and the phrases needed to keep a conversation moving.",
      "Work and study: develop interview answers, workplace requests, presentations, follow-up questions, and clear explanations for professional or academic situations.",
      "Pronunciation and fluency: use listening, stress, rhythm, and controlled repetition to reduce hesitation and improve the clarity of connected speech.",
    ],
    notFor: "This course is not a grammar-only textbook program, a pronunciation-only clinic, or a substitute for formal academic English and exam preparation.",
    format: "Lessons use a short model, vocabulary review, guided speaking, role-play, and feedback on clarity, grammar, pronunciation, and natural phrasing.",
    pacing: "Beginners begin with short phrases and predictable prompts. Learners with more experience move to longer exchanges, spontaneous questions, and timed speaking tasks.",
    languageNotes: "This spoken English fluency and daily conversation practice online pathway includes english bol chal aur rawani ke liye online classes. Urdu learners can join انگریزی بول چال اور روانی کا آن لائن کورس, while Arabic learners receive كورس المحادثة باللغة الإنجليزية والطلاقة اليومية. Pashto learners can use د انګلیسي خبرو اترو او روانۍ انلاین کورس.",
    faqs: [
      { question: "How do you help shy beginners speak?", answer: "The course begins with manageable phrases and rehearsed situations, then gradually adds spontaneous prompts and supportive correction as confidence increases." },
      { question: "Can lessons focus on interviews or workplace English?", answer: "Yes. The learner's goals can shape the role-play, vocabulary, and feedback so that practice reflects real interviews, meetings, or professional requests." },
      { question: "How is fluency measured?", answer: "Progress is checked through hesitation, sentence completion, response time, clarity, and the learner's ability to continue a conversation without relying on a script." },
    ],
  },
};

const courseDetailsFirst = {
  arabic: {
    modules: [
      "Foundations module: identify the Arabic script, vowel marks, and basic word patterns, then practice accurate reading and simple sentence construction.",
      "Skills module: develop useful vocabulary, listening comprehension, pronunciation, and guided speaking through everyday topics and short reading selections.",
      "Pathway module: compare conversation, Modern Standard Arabic, grammar, poetry, and writing so learners can choose a focused next course.",
    ],
    notFor: "This overview is not a replacement for a complete language course or for advanced learners seeking a detailed syllabus in one specific Arabic skill.",
    format: "The overview uses short explanations, learner-level questions, and a guided course-selection discussion. It is designed to clarify options before a learner begins a focused program.",
    pacing: "A learner can complete the overview in one short session, then use the related-course links to choose a pathway that matches their current level and goals.",
    languageNotes: "We welcome learners looking for online Arabic language courses for Urdu and Pashto speakers, including those who prefer ghar baithe online arbi seekhne ka course. The available pathway is described as آن لائن عربی زبان کورس برائے اردو بولنے والے, while Arabic learners may recognize it as دورات تعلم اللغة العربية أونلاين للمبتدئين. Pashto learners can use the course as an انلاین عربي ژبې کورس د پښتنو لپاره.",
    faqs: [
      { question: "How do I choose between Arabic conversation and Modern Standard Arabic?", answer: "Choose conversation for everyday Gulf communication, and Modern Standard Arabic for formal reading, writing, news, education, and cross-regional study." },
      { question: "Can one learner study several Arabic pathways?", answer: "Yes. A learner can combine a foundation course with grammar, conversation, poetry, or writing, but the sequence should follow their current reading and speaking level." },
      { question: "Is this hub page a complete course?", answer: "No. It explains the available pathways and helps learners select a focused course with a defined syllabus, practice plan, and progress checks." },
    ],
  },
  gulfArabic: {
    modules: [
      "Daily-life language: greetings, introductions, shopping, travel, family, and workplace phrases, with attention to the expressions most often heard in Gulf conversation.",
      "Pronunciation and listening: hear regional rhythm, reduced forms, and common vowel patterns, then repeat short dialogues at a controlled pace.",
      "Real-world speaking: use role-play for appointments, restaurants, directions, phone calls, and professional requests, with correction focused on clarity.",
    ],
    notFor: "This course is not intended for learners seeking only formal written Arabic, classical literature, or a broad survey of every regional dialect.",
    format: "Lessons combine a short model dialogue, vocabulary review, listening repetition, and guided speaking. Learners receive corrections on pronunciation, word choice, and natural phrasing.",
    pacing: "New learners usually begin with short phrases and one or two topics per lesson. Faster learners can move to longer dialogues and spontaneous responses after demonstrated accuracy.",
    languageNotes: "This pathway is designed for learners who want to learn spoken Khaleeji Arabic for Saudi Arabia and Gulf jobs, including saudi aur gulf job ke liye khaleeji arbi bol chal. The course is presented in Urdu as سعودی عرب میں کام کے لیے خلیجی عربی بول چال کورس and in Arabic as كورس اللهجة الخليجية للمقيمين والأجانب (تحدث بطلاقة). Pashto learners can find it under د سعودي عرب لپاره خلیجي عربي خبرې زده کول.",
    faqs: [
      { question: "Will this course teach all Gulf dialects?", answer: "The focus is practical Khaleeji communication, especially patterns widely useful across Saudi Arabia and the UAE. Regional pronunciation and vocabulary differences are explained when relevant." },
      { question: "Do I need to know Modern Standard Arabic first?", answer: "No. Beginners can start with spoken patterns, while learners with formal Arabic knowledge can use that background to understand explanations more quickly." },
      { question: "How is speaking practice assessed?", answer: "Progress is checked through role-play, listening response, pronunciation drills, and the learner's ability to complete realistic conversations without memorized scripts." },
    ],
  },
  standardArabic: {
    modules: [
      "Reading foundations: Arabic letters, short vowels, word endings, and sentence boundaries, with short texts selected to build accuracy before speed.",
      "Language structure: noun and verb patterns, agreement, case-sensitive endings, and the grammar needed to read and form clear Standard Arabic sentences.",
      "Comprehension and expression: summarize passages, answer questions, write structured paragraphs, and use formal vocabulary in guided conversation.",
    ],
    notFor: "This course is not a casual dialect program, a rapid memorization plan, or a substitute for advanced literary criticism and classical philology.",
    format: "Each lesson explains a focused rule, demonstrates it in a short text, and then applies it through reading, writing, listening, and speaking practice.",
    pacing: "Beginners move from letter recognition to controlled texts, while continuing learners begin with a placement review and progress through increasingly independent reading.",
    languageNotes: "The syllabus supports a Modern Standard Arabic Fusha course for reading and writing, with fusha arbi seekhne ki online classes beginners ke liye available through guided practice. Urdu learners can join to جدید معیاری عربی (الفصحیٰ) لکھنا اور پڑھنا سیکھیں, while Arabic study is described as دورة اللغة العربية الفصحى للمبتدئين (قراءة وكتابة ومحادثة). Pashto learners can select د فصیح عربي ژبې کورس (لوستل او لیکل).",
    faqs: [
      { question: "How is Standard Arabic different from the Quran overview?", answer: "The Standard Arabic course develops general reading, writing, vocabulary, grammar, and formal speaking. The Quran overview instead organizes recitation, Tajweed, and memorization pathways." },
      { question: "Can I use this course for Quran or academic reading?", answer: "Yes. It builds the general language foundation needed for many texts, but Quran recitation and Hifz require separate, specialized practice." },
      { question: "How do you check progress?", answer: "Progress is checked through reading accuracy, sentence construction, vocabulary recall, short written responses, and a learner's ability to explain a text in Standard Arabic." },
    ],
  },
  arabicGrammar: {
    modules: [
      "Word categories: identify nouns, verbs, particles, and inflected forms, then connect each category to its role in a sentence.",
      "Nahw in context: study subject-predicate patterns, prepositional phrases, verbal sentences, and the relationships that affect grammatical endings.",
      "Sarf and analysis: examine root patterns, verb forms, derived nouns, and the changes that produce different meanings and grammatical functions.",
    ],
    notFor: "This course is not a beginner alphabet course or a general conversation class. Learners should have basic Arabic reading ability or be ready to add foundational reading support.",
    format: "Lessons use a short rule explanation, annotated examples, and sentence-analysis drills. Learners then create and correct their own examples.",
    pacing: "The sequence moves from recognition to application. A learner stays with each pattern until they can identify it correctly in a new sentence rather than only repeat a textbook example.",
    languageNotes: "The Arabic grammar Nahw and Sarf course explained in Urdu uses clear examples and is also described as asan arabic grammar nahw aur sarf course. Urdu learners can study آسان عربی گرائمر کورس (نحو اور صرف) اردو میں, while Arabic learners are offered دورة قواعد اللغة العربية النحو والصرف للمبتدئين. Pashto and Urdu support is included through د عربي ګرامر کورس نحو او صرف په پښتو او اردو کې.",
    faqs: [
      { question: "What is the difference between Nahw and Sarf?", answer: "Nahw explains sentence structure and the relationships between words. Sarf studies how roots and patterns produce verbs, nouns, and changes in word form." },
      { question: "Do I need to know every Arabic verb form?", answer: "No. The course introduces the most useful patterns first and expands them gradually, with enough review to support Quran, Hadith, and reading study." },
      { question: "How do grammar lessons improve reading?", answer: "Learners practice identifying relationships, endings, and word functions in real sentences, which makes unfamiliar texts easier to parse and interpret." },
    ],
  },
  arabicPoetry: {
    modules: [
      "Close reading: examine a poem's theme, imagery, vocabulary, and figurative language before discussing its historical or literary context.",
      "Meter and rhyme: recognize Al-Arud patterns, rhyme, refrain, and the rhythm choices that shape classical and modern verse.",
      "Creative practice: adapt selected structures for short compositions, then revise diction, imagery, and meter with guided feedback.",
    ],
    notFor: "This course is not a quick introduction to Arabic script or a general history of Arabic literature. It is intended for learners who can read at least short Arabic passages with support.",
    format: "A lesson usually begins with a selected poem, followed by vocabulary annotation, line-by-line analysis, recitation, and a short writing or discussion task.",
    pacing: "The course begins with accessible poems and shorter forms, then introduces more complex meter and classical examples only after the learner can identify basic patterns.",
    languageNotes: "This classical and modern Arabic poetry meter and rhyme course helps learners continue through arbi shayari aur arooz seekhne ka course. Urdu learners can study عربی شاعری اور علمِ عروض کا آن لائن کورس, while Arabic learners receive دورة تعلم الشعر العربي والعروض والقوافي. Pashto learners can follow د عربي شعر او عروضو زده کړې کورس.",
    faqs: [
      { question: "Do I need advanced grammar before studying poetry?", answer: "A basic reading foundation is enough to begin. The teacher can explain key grammar and vocabulary within the selected poem rather than delay all study." },
      { question: "Will I learn to write Arabic verse?", answer: "Yes. Learners practice short lines and then move toward complete structures, with attention to natural vocabulary, imagery, rhyme, and meter." },
      { question: "Which poets are studied?", answer: "Selections vary by level and goal. The course may use major classical and modern traditions, but the primary emphasis is on understanding and applying poetic techniques." },
    ],
  },
  quran: {
    modules: [
      "Foundation pathway: assess Arabic letter recognition and pronunciation, then choose a Qaida-based review or begin direct Quran reading practice.",
      "Recitation pathway: apply Tajweed rules while reading selected passages, with repeated correction of articulation, vowels, elongation, and stopping.",
      "Memorization pathway: set a manageable new-lesson target, recite it accurately, and schedule daily, weekly, and cumulative revision.",
    ],
    notFor: "This overview is not a substitute for the specialized Qaida, Nazra, or Hifz pages. It does not provide a complete memorization timetable or a full Tajweed curriculum.",
    format: "The overview explains how reading, Tajweed, and memorization are connected, and helps a learner choose a starting point based on reading ability and goals.",
    pacing: "A placement discussion determines whether the learner begins with letter foundations, guided recitation, or memorization. Each pathway has its own lesson rhythm and review schedule.",
    languageNotes: "Learners can arrange one-on-one online Quran classes with Tajweed and Hifz, including online quran classes urdu aur pashto teacher ke sath. The Urdu offering is آن لائن قرآن کلاسز تجوید اور حفظ کے ساتھ, while Arabic learners can join حلقات تحفيظ وتلاوة القرآن الكريم أونلاين. Pashto learners can choose انلاین قران کریم زده کړه د تجوید او حفظ سره.",
    faqs: [
      { question: "Should I begin with Qaida or direct Quran reading?", answer: "A learner who cannot confidently recognize letters, vowels, or joined words should begin with Qaida. A learner who can read basic passages can start with guided Nazra." },
      { question: "How are Hifz and revision separated?", answer: "Hifz lessons add a small new portion, while revision revisits earlier passages at daily, weekly, and cumulative intervals to protect retention." },
      { question: "Can a learner work on Tajweed and memorization together?", answer: "Yes, but accuracy comes first. A memorization plan should include correction of articulation and recitation rules before the learner increases the volume of new text." },
    ],
  },
  islamicStudies: {
    modules: [
      "Study orientation: identify the learner's current knowledge, preferred language, and goals, then choose a Hadith, Fiqh, or Nikah-guidance pathway.",
      "Text-reading skills: practice foundational terminology, context, and careful reading so that a selected text is understood before it is discussed or applied.",
      "Practical reflection: connect study to responsible everyday decisions, identify questions requiring qualified scholarly guidance, and build a review routine.",
    ],
    notFor: "This hub is not a complete Hadith, Fiqh, or marriage course and does not provide individualized legal rulings, fatwas, or emergency counseling.",
    format: "The hub provides a short orientation to each subject and explains the level, language, and type of guided study available in a focused pathway.",
    pacing: "Learners can review the pathways in one session, then begin a focused course at a pace based on prior study, reading ability, and the amount of weekly practice available.",
    languageNotes: "These practical online Islamic studies courses for adults and youth include online islami taleem aur bunyadi deeni course options. Urdu learners can explore آن لائن اسلامی تعلیمات اور بنیادی دینی کورسز, while Arabic learners can use دورات العلوم الإسلامية والشرعية المبسطة أونلاين. Pashto learners can join د اسلامي علومو او دیني زده کړو انلاین کورسونه.",
    faqs: [
      { question: "Which course should I choose first?", answer: "Choose Hadith for guided text study, Fiqh for practical worship and daily rulings, or Nikah guidance for structured marriage preparation and family questions." },
      { question: "Are these courses a substitute for scholarly fatwa?", answer: "No. Study builds knowledge and useful questions, but personal legal matters should be discussed with a qualified scholar who can consider the full context." },
      { question: "Can study be arranged in English, Urdu, or Arabic?", answer: "Instruction may be arranged in a learner's preferred language where the selected text and level support it. The exact language plan is confirmed before study begins." },
    ],
  },
  nikahGuidance: {
    modules: [
      "Foundations: discuss the purpose of marriage, mutual respect, responsibilities, and the Sunnah principles that guide preparation for Nikah.",
      "Communication and expectations: practice respectful conversations about family roles, finances, boundaries, conflict, and the responsibilities each partner brings.",
      "Practical preparation: organize questions for families and scholars, clarify realistic expectations, and create a plan for healthy communication after marriage.",
    ],
    notFor: "This course is not crisis counseling, a substitute for qualified family therapy, or a source of individualized legal rulings for every marital situation.",
    format: "Sessions combine a short teaching point, guided discussion, and practical questions. Individual or family arrangements can adapt the examples to the learner's stage.",
    pacing: "The course moves from foundational principles to more specific preparation. Sensitive topics are discussed at a pace that allows questions and avoids rushed conclusions.",
    languageNotes: "The Islamic pre-marriage preparation and Nikah guidance course includes shadi se pehle nikah aur huqooq ki islami rahnumai in Roman Urdu. The Urdu pathway is نکاح اور شادی سے پہلے کی اسلامی رہنمائی کورس, while Arabic learners can study دورة التأهيل للزواج وفقه النكاح والأسرة في الإسلام. Pashto learners can follow د نکاح او واده څخه مخکې اسلامي لارښوونې کورس.",
    faqs: [
      { question: "Who should take this course?", answer: "Engaged individuals, newly married couples, and families seeking structured Islamic preparation can use the course to organize questions and expectations." },
      { question: "Does the course provide legal rulings?", answer: "It explains general principles and preparation, but personal cases should be discussed with a qualified scholar who can consider the full circumstances." },
      { question: "Can a couple discuss private concerns?", answer: "Private concerns can be addressed respectfully within a suitable arrangement, while urgent safety or therapy needs are referred to an appropriate professional." },
    ],
  },
  qaida: {
    modules: [
      "Letter recognition: identify isolated and connected Arabic letter forms, distinguish similar shapes, and practice them in a consistent left-to-right reading sequence.",
      "Sound and articulation: learn correct letter sounds, short vowels, sukun, tanween, and the basic differences between similar articulation points.",
      "Joining and reading: combine letters into words, apply simple reading rules, and move from controlled syllables to short passages before Nazra study.",
    ],
    notFor: "This course is not intended for learners who already read Quran passages fluently, or for advanced Tajweed and memorization students who need a specialized recitation plan.",
    format: "The lesson uses visual letter examples, repeated sound practice, reading drills, and immediate correction. Learners read aloud so that errors are noticed before they become habits.",
    pacing: "A complete beginner may spend several lessons on letters and articulation. Learners with prior knowledge begin with a diagnostic review and move directly to the weak skill.",
    languageNotes: "The foundation pathway offers online Noorani Qaida classes for kids and adults, including bachon aur baron ke liye noorani qaida course. Urdu learners can join آن لائن نورانی قاعدہ کورس برائے بچے اور بڑے, while Arabic learners receive دورة القاعدة النورانية لتأسيس قراءة القرآن. Pashto learners can use د نوراني قاعدې انلاین کورس د ماشومانو او لویانو لپاره.",
    faqs: [
      { question: "How do I know when I am ready for Nazra?", answer: "You are ready when you can recognize joined letters, read short vowels and common combinations, and follow a short passage with reasonable accuracy." },
      { question: "How often should a beginner practice?", answer: "Short daily reading practice is more useful than one long weekly session. Repetition should include both review of previous letters and new controlled reading." },
      { question: "Does Qaida cover Tajweed?", answer: "It introduces the foundation needed for recitation, but detailed Tajweed application belongs in the Nazra course and should be practiced while reading full passages." },
    ],
  },
  nazra: {
    modules: [
      "Reading accuracy: practice selected passages with careful attention to letter sounds, vowels, elongation, and the transitions between words.",
      "Tajweed application: identify and apply key rules in context, including articulation points, madd, qalqalah, and stopping without disrupting meaning.",
      "Fluency and correction: repeat passages at a controlled pace, reduce hesitation, and use a targeted error log to prevent repeated mistakes.",
    ],
    notFor: "This course is not for a learner who cannot yet recognize joined Arabic letters. Those learners should begin with Qaida before moving to continuous Quran reading.",
    format: "A lesson includes a brief rule review, model recitation, learner reading, and correction. The learner then repeats the passage and explains the rule that affected the recitation.",
    pacing: "The course begins with short passages and a small number of rules. Later lessons increase the passage length and combine several rules in one reading session.",
    languageNotes: "Learners practice Quran Nazra reading with proper Makharij and Tajweed rules, using sahih tajweed ke sath quran nazra parhna seekhein as a practical guide. Urdu support is تجوید اور صحیح مخارج کے ساتھ ناظرہ قرآن کورس, while Arabic learners receive تعليم قراءة القرآن نظراً مع أحكام التجويد والمخارج. Pashto learners can join د تجوید او صحیح مخارجو سره ناظره قران کورس.",
    faqs: [
      { question: "How is Nazra different from Qaida?", answer: "Qaida builds letter recognition and foundational reading. Nazra applies those skills to continuous Quran passages and develops fluency, Tajweed, and correction." },
      { question: "How does the course handle Tajweed rules?", answer: "Rules are introduced only when they appear in a selected passage, then practiced through repeated recitation so the learner applies them rather than memorizes definitions." },
      { question: "How is reading progress measured?", answer: "Progress is measured through accuracy, fluency, rule application, hesitation, and the learner's ability to read a new passage with fewer repeated corrections." },
    ],
  },
};

const courseDetails = {
  ...courseDetailsFirst,
  ...courseDetailsExtended,
};

const courseExtraSections = {
  arabic: [
    {
      heading: "Choosing the Right Arabic Track",
      items: [
        "Gulf Arabic (Khaleeji): Best for living, working, and daily conversation in Saudi Arabia, UAE, Qatar, Kuwait, Bahrain, and Oman.",
        "Modern Standard Arabic (Al-Fusha): Best for reading news, books, formal speeches, emails, and academic study.",
        "Arabic Grammar (Nahw & Sarf): Best for understanding sentence structure, verb conjugation, and Quranic/classical texts.",
        "Arabic Poetry: Best for exploring meter (Al-Arud), rhyme (Qafiyah), and classical literary expression.",
      ],
    },
  ],
  gulfArabic: [
    {
      heading: "10 Most Used Daily Gulf Arabic Sentences",
      items: [
        "1. شلونك؟ / شخبارك؟ (Shlonak? / Shakhbarak?) — How are you? / What's the news?",
        "2. الحمد لله، زين. (Alhamdulillah, zain.) — Praise be to God, I am good.",
        "3. وين رايح؟ (Wain rayeh?) — Where are you going?",
        "4. بكم هذا؟ (Bikam hadha?) — How much is this?",
        "5. أبي / أبغى هذا لو سمحت. (Abi / Abgha hadha law samaht.) — I want this, please.",
        "6. ما في مشكلة. (Ma fi mushkilah.) — No problem.",
        "7. إن شاء الله بكرة. (Inshallah bukrah.) — God willing, tomorrow.",
        "8. أنا مشغول الحين. (Ana mashghool alheen.) — I am busy right now.",
        "9. تفضل، حياك الله. (Tafaddal, hayyak Allah.) — Please come in / You're welcome.",
        "10. يعطيك العافية. (Ya'teek al-'afiyah.) — May God give you strength / Thank you for your effort.",
      ],
    },
  ],
  standardArabic: [
    {
      heading: "10 Most Used Modern Standard Arabic (Fusha) Sentences",
      items: [
        "1. كيف حالك؟ (Kayfa haluk?) — How are you?",
        "2. أنا بخير، شكراً لك. (Ana bikhayr, shukran lak.) — I am fine, thank you.",
        "3. ما اسمك؟ (Ma ismuk?) — What is your name?",
        "4. من أين أنت؟ (Min ayna ant?) — Where are you from?",
        "5. هل يمكنك مساعدتي؟ (Hal yumkinuka musa'adati?) — Can you help me?",
        "6. أريد أن أتعلم اللغة العربية. (Ureedu an ata'allama al-lughata al-'arabiyyah.) — I want to learn the Arabic language.",
        "7. من فضلك، تحدث ببطء. (Min fadlik, tahaddath bibut'.) — Please speak slowly.",
        "8. أين يقع هذا المكان؟ (Ayna yaqa'u hadha al-makan?) — Where is this place located?",
        "9. سأتصل بك لاحقاً. (Sa-attasilu bika lahiqan.) — I will contact you later.",
        "10. أتمنى لك يوماً سعيداً. (Atamanna laka yawman sa'eedan.) — I wish you a happy day.",
      ],
    },
  ],
  arabicGrammar: [
    {
      heading: "Core Pillars of Nahw & Sarf",
      items: [
        "Ism, Fi'l, Harf: Every Arabic word falls into one of three categories: Noun (Ism), Verb (Fi'l), or Particle (Harf).",
        "Nominal vs. Verbal Sentences: Jumlah Ismiyyah starts with a noun (e.g., العلمُ نورٌ — Knowledge is light), while Jumlah Fi'liyyah starts with a verb (e.g., ذهبَ الطالبُ — The student went).",
        "I'rab (Case Endings): The ending vowel changes (Raf', Nasb, Jarr) show whether a word is the subject, object, or possessive.",
        "Root System (Sarf): Most Arabic words derive from a 3-letter root, such as ك ت ب (K-T-B): Kataba (he wrote), Kitab (book), Maktab (office/desk), Katib (writer).",
      ],
    },
  ],
  arabicPoetry: [
    {
      heading: "Famous Classical Arabic Verses",
      items: [
        "\"على قدرِ أهلِ العزمِ تأتي العزائمُ … وتأتي على قدرِ الكرامِ المكارمُ\" — Al-Mutanabbi (\"Great resolves come in proportion to the people of resolve, and noble deeds match the noble.\")",
        "\"وإذا كانت النفوسُ كباراً … تعبتْ في مرادِها الأجسامُ\" — Al-Mutanabbi (\"When souls are great, bodies tire in pursuing their lofty goals.\")",
        "\"ليسَ الجمالُ بأثوابٍ تزيِّنُنا … إنَّ الجمالَ جمالُ العقلِ والأدبِ\" — Attributed to Imam Ali (RA) (\"Beauty is not in garments that adorn us; true beauty is in intellect and character.\")",
      ],
    },
  ],
  quran: [
    {
      heading: "Learning Methods: Kids vs. Adults",
      items: [
        "Methods for Kids (Ages 5–12):",
        "* Short, high-energy sessions (20–30 minutes): Prevents fatigue and keeps attention sharp.",
        "* Visual & auditory repetition: Repeating letters and verses aloud with teacher-led melody (Tarteel).",
        "* Positive reinforcement & small milestones: Celebrating each completed Takhti or Surah to build love for the Quran.",
        "Methods for Adults (18+):",
        "* Rule-based logic: Explaining why a letter sounds a certain way using tongue/throat articulation points (Makharij).",
        "* Self-paced revision plans: Flexible morning or evening slots tailored around work and family schedules.",
        "* Meaning-linked reading: Connecting common Quranic words to daily life to strengthen retention and khushu'.",
      ],
    },
  ],
  qaida: [
    {
      heading: "5-Step Noorani Qaida Progression",
      items: [
        "1. Individual Letters (Mufradat): Accurate pronunciation of all 29 Arabic letters from their exact Makharij.",
        "2. Compound Letters (Murakkabat): Recognizing how letter shapes change at the beginning, middle, and end of a word.",
        "3. Short Vowels (Harakat): Mastering Fatha (Zabar), Kasra (Zer), and Damma (Pesh).",
        "4. Tanween & Sukoon (Jazm): Double vowels and silent letter stops.",
        "5. Tashdeed & Madd: Emphasized double consonants and elongated vowel stretches before starting the Quran.",
      ],
    },
  ],
  nazra: [
    {
      heading: "4 Key Tajweed Focus Areas",
      items: [
        "Makharij al-Huruf: Differentiating heavy letters (Tafkheem) from light letters (Tarqeeq), especially tricky pairs like س/ص, ت/ط, and ح/ه.",
        "Noon Sakinah & Tanween: Applying Izhar, Idgham, Iqlab, and Ikhfa naturally while reading.",
        "Meem Sakinah Rules: Clear nasalization (Ghunnah) during Ikhfa Shafawi and Idgham Shafawi.",
        "Waqf (Stopping Rules): Knowing where to pause safely and restart without breaking the verse's meaning.",
      ],
    },
  ],
  hifz: [
    {
      heading: "The 3-Part Daily Hifz Revision System",
      items: [
        "1. Sabaq (New Lesson): Memorizing 3 lines to 1 page of fresh verses with accurate recitation first.",
        "2. Sabqi (Recent Revision): Reviewing the previous 7 days' memorized portion to lock it into short-term memory.",
        "3. Manzil (Old Revision): Cycling through older Juz daily (typically 1/4 to 1 Juz) so nothing memorized is forgotten.",
      ],
    },
  ],
  islamicStudies: [
    {
      heading: "Core Pillars Covered in This Track",
      items: [
        "Aqeedah (Belief): Clear, authentic foundations of Tawheed, Prophethood, and the Hereafter.",
        "Ibadah (Worship): Practical step-by-step mastery of Salah, Wudu, Zakah, and Sawm.",
        "Akhlaq (Character): Honesty, patience, family respect, and ethical conduct in everyday life.",
        "Seerah (Prophetic Biography): Timeless leadership and personal lessons from the life of the Prophet ﷺ.",
      ],
    },
  ],
  hadith: [
    {
      heading: "Foundational Hadith Concepts",
      items: [
        "Matn & Isnad: Understanding the difference between the text of the Hadith (Matn) and its chain of narrators (Isnad).",
        "Authenticity Grades: How scholars classify reports into Sahih (authentic), Hasan (good), and Da'if (weak).",
        "Practical Application: Moving beyond translation to understand context, fiqh implications, and everyday ethics.",
      ],
    },
  ],
  fiqh: [
    {
      heading: "Everyday Fiqh Modules",
      items: [
        "Taharah (Purification): Rules of Wudu, Ghusl, Tayammum, and wiping over socks (Masah).",
        "Salah (Prayer): Conditions, pillars, Sunnah acts, and how to fix mistakes with Sajdah Sahw.",
        "Mu'amalat (Transactions): Basic Islamic guidelines for honest trade, contracts, and avoiding Riba.",
      ],
    },
  ],
  nikahGuidance: [
    {
      heading: "4 Pillars of Pre-Marriage Preparation",
      items: [
        "Pillars of a Valid Nikah: Ijab-o-Qubool (offer and acceptance), witnesses, Wali considerations, and Mahr (dower).",
        "Mutual Rights & Duties: Balancing financial responsibility, emotional care, privacy, and kindness.",
        "Communication & Conflict Resolution: Healthy listening habits, anger management, and family boundaries before disagreements escalate.",
        "Sunnah Etiquettes: Building a home anchored in gratitude, shared worship, and mutual consultation (Shura).",
      ],
    },
  ],
  english: [
    {
      heading: "Skill Roadmap",
      items: [
        "Reading: Understanding emails, articles, and instructions without translating every word.",
        "Grammar: Building clean sentences with natural word order and accurate verb tenses.",
        "Listening: Following everyday accents, workplace meetings, and conversational pace.",
        "Speaking: Shifting from thinking in Urdu/Pashto to speaking clearly and confidently in English.",
      ],
    },
  ],
  englishGrammar: [
    {
      heading: "5 Common Mistakes Urdu/Pashto Speakers Fix",
      items: [
        "1. Using \"is/am/are\" with action verbs: Incorrect: \"I am go.\" → Correct: \"I go\" or \"I am going.\"",
        "2. Preposition mix-ups: Using \"on\" instead of \"at\" or \"in\" for times and places (\"at 5 PM\", \"in Monday\" → \"on Monday\").",
        "3. Dropping articles (a / an / the): \"I bought car\" → \"I bought a car.\"",
        "4. Question word order: \"Where you are going?\" → \"Where are you going?\"",
        "5. Tense consistency: Mixing past and present verbs inside the same story.",
      ],
    },
  ],
  englishConversation: [
    {
      heading: "10 Everyday Spoken English Expressions",
      items: [
        "1. \"Could you repeat that, please?\" — Polite way to ask someone to say something again.",
        "2. \"I'm looking forward to it.\" — Showing excitement for an upcoming event or meeting.",
        "3. \"That makes sense.\" — Confirming you understand someone's point.",
        "4. \"Let me get back to you.\" — Buying time to check an answer before replying.",
        "5. \"It's up to you.\" — Leaving the decision to the other person.",
        "6. \"Take your time.\" — Telling someone there is no rush.",
        "7. \"I appreciate your help.\" — Professional, warm way to say thank you.",
        "8. \"By the way...\" — Smoothly shifting to a related topic.",
        "9. \"Keep me posted.\" — Asking someone to send updates.",
        "10. \"Have a great day ahead.\" — Friendly closing for calls and conversations.",
      ],
    },
  ],
  urdu: [
    {
      heading: "10 Most Used Daily Urdu Sentences",
      items: [
        "1. آپ کیسے ہیں؟ (Aap kaise hain?) — How are you?",
        "2. میں ٹھیک ہوں، شکریہ۔ (Main theek hoon, shukriya.) — I am fine, thank you.",
        "3. آپ کا نام کیا ہے؟ (Aap ka naam kya hai?) — What is your name?",
        "4. میں اردو سیکھ رہا ہوں۔ (Main Urdu seekh raha hoon.) — I am learning Urdu.",
        "5. براہِ کرم ذرا آہستہ بولیں۔ (Barah-e-karam zara aahista bolein.) — Please speak a little slowly.",
        "6. اس کی قیمت کیا ہے؟ (Is ki qeemat kya hai?) — What is the price of this?",
        "7. مجھے سمجھ نہیں آیا۔ (Mujhe samajh nahi aaya.) — I did not understand.",
        "8. کیا آپ میری مدد کر سکتے ہیں؟ (Kya aap meri madad kar sakte hain?) — Can you help me?",
        "9. کوئی بات نہیں۔ (Koi baat nahi.) — No problem / Never mind.",
        "10. اللہ حافظ، پھر ملیں گے۔ (Allah Hafiz, phir milenge.) — Goodbye, see you again.",
      ],
    },
  ],
  urduPoetry: [
    {
      heading: "Famous Classical Urdu Verses (Ash'ar)",
      items: [
        "\"ہزاروں خواہشیں ایسی کہ ہر خواہش پہ دم نکلے / بہت نکلے مرے ارمان لیکن پھر بھی کم نکلے\" — Mirza Ghalib",
        "\"خودی کو کر بلند اتنا کہ ہر تقدیر سے پہلے / خدا بندے سے خود پوچھے بتا تیری رضا کیا ہے\" — Allama Muhammad Iqbal",
        "\"پتہ پتہ بوٹا بوٹا حال ہمارا جانے ہے / جانے نہ جانے گل ہی نہ جانے باغ تو سارا جانے ہے\" — Mir Taqi Mir",
      ],
    },
  ],
  pashto: [
    {
      heading: "10 Most Used Daily Pashto Sentences",
      items: [
        "1. تاسو څنګه یاست؟ (Taso tsanga yast?) — How are you?",
        "2. زه ښه یم، مننه. (Za kha yam, manana.) — I am fine, thank you.",
        "3. ستاسو نوم څه دی؟ (Staso nom tsa day?) — What is your name?",
        "4. زه پښتو زده کوم. (Za Pashto zda kawam.) — I am learning Pashto.",
        "5. مهرباني وکړئ، لږ کرار وغږیږئ. (Meharbani wokrai, lag karar waghazhegai.) — Please speak a little slowly.",
        "6. د دې بیه څو ده؟ (Da de bayah tso da?) — What is the price of this?",
        "7. زه پوه نه شوم. (Za poh na shwam.) — I did not understand.",
        "8. ایا تاسو ما سره مرسته کولی شئ؟ (Aya taso ma sara marasta kawalay shai?) — Can you help me?",
        "9. هېڅ خبره نه ده. (Hets khabara na da.) — No problem / It's nothing.",
        "10. د خدای په امان. (Da Khudai pa aman.) — Goodbye (In God's protection).",
      ],
    },
  ],
  pashtoPoetry: [
    {
      heading: "Famous Pashto Poetry (Ghazal & Tappa)",
      items: [
        "\"چې ښکلی نه وي، ښکلا څه پیژني؟ / د زړه په سترګو کتل بل شانته دي\" — Traditional Pashto Ghazal theme (Beauty is perceived through the eyes of the heart.)",
        "\"که غرونه لوړ دي، زما زړه ترې لوړ دی / زه پښتون یم، په غیرت ژوند کوم\" — Classical heroic Pashto couplet motif",
        "\"په تورو سترګو کې دې جادو دی / چې زما زړه یې په یوه کتو وړی دی\" — Traditional Pashto Tappa style (The timeless 2-line Tappa meter of Pashto folk literature.)",
      ],
    },
  ],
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
  pashto: {
    group: "دورات اللغة البشتونية",
    title: "دورات اللغة والأدب والشعر البشتوني",
    description: "تعلم البشتونية من خلال القراءة والمفردات والمحادثة والشعر والتذوق الأدبي والكتابة.",
    intro: "اختر مساراً منظماً لتعلم البشتونية أو التعبير الأدبي. تبني الدروس مهارات القراءة والتحدث والمفردات والشعر والكتابة.",
    curriculum: ["أساسيات كتابة البشتونية وقراءة النصوص", "المحادثة اليومية والنطق والمفردات", "الشعر والتعبير الأدبي", "الكتابة والتدريب الإبداعي"],
    outcomes: ["قراءة البشتونية والتحدث بها بثقة أكبر", "فهم لغة الشعر البشتوني والصور الأدبية", "التعبير بوضوح بالكتابة البشتونية"],
    audience: "للمهتمين باللغة والأدب والشعر والكتابة الإبداعية بالبشتونية.",
  },
  pashtoPoetry: {
    group: "دورات اللغة البشتونية",
    title: "دورة تعلم الشعر البشتوني",
    description: "تعلم الشعر البشتوني من خلال الغزل والتپا والنظم والإيقاع والصور والتلاوة والتكوين الموجه.",
    intro: "اكتشف جمال الشعر البشتوني من خلال الأشكال الكلاسيكية والحديثة، مع إرشاد في التلاوة والمعنى والإيقاع والكتابة الإبداعية.",
    curriculum: ["قراءة الغزل والتپا والنظم", "الإيقاع والصور الشعرية", "التلاوة والتفسير", "الكتابة الموجهة للشعر البشتوني"],
    outcomes: ["فهم أشكال الشعر البشتوني الرئيسية", "تمييز الإيقاع والصور والأسلوب الأدبي", "كتابة أبيات بشتونية بثقة متزايدة"],
    audience: "للمبتدئين والمهتمين بالأدب البشتوني والكتابة الإبداعية.",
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

const urduCourseContent = {
  arabic: {
    group: "عربی کورسز",
    title: "ہر سطح کے لیے عربی زبان کے کورسز",
    intro: "عمر، سطح اور مقصد کے مطابق رہنمائی یافتہ اسباق سے عملی عربی مہارتیں حاصل کریں۔ گفتگو، فصحی عربی، قواعد، شاعری یا تحریر کا راستہ منتخب کریں۔",
    curriculum: ["بول چال اور تحریری عربی کی بنیاد", "لفظ، تلفظ اور جملہ سازی", "قرأت، تحریر اور گفتگو کی رہنمائی یافتہ مشق"],
    outcomes: ["زیادہ اعتماد کے ساتھ بات چیت کریں", "اپنی سطح کے مطابق عربی پڑھیں اور سمجھیں", "مخصوص عربی کورس کی طرف پیش رفت کریں"],
    audience: "ہر عمر کے مبتدی اور مسلسل سیکھنے والے جو عربی سیکھنے کے لیے واضح اور معاون راستہ چاہتے ہیں۔",
  },
  gulfArabic: {
    group: "عربی کورسز",
    title: "ہر سطح کے لیے بول چال کی خلیجی عربی",
    intro: "کام، کاروباری ملاقاتوں اور خلیجی زندگی کے لیے روزمرہ کی خلیجی عربی کو مرحلہ وار سیکھیں۔",
    curriculum: ["روزمرہ سلام اور مفید عبارتیں", "عام الفاظ اور جملے کے نمونے", "تلفظ اور سماعت کی مشق", "حقیقی بات چیت کے لیے کردار ادا کرنا"],
    outcomes: ["عام روزمرہ کی بات چیت کریں", "خلیجی عبارتیں سمجھیں", "واضح تلفظ اور زیادہ اعتماد کے ساتھ بولیں"],
    audience: "خلیجی عربی بولنے والوں سے بات چیت کرنے کے خواہشمند مبتدی اور بنیادی عربی جاننے والے طلبہ۔",
  },
  standardArabic: {
    group: "عربی کورسز",
    title: "ہر سطح کے لیے معیاری عربی کورس",
    intro: "قرأت، تحریر، قواعد اور رسمی گفتگو کے منظم اسباق کے ساتھ فصحی عربی کی بنیاد سے سیکھیں۔",
    curriculum: ["معیاری عربی کے بنیادی الفاظ اور تلفظ", "قرأت اور جملہ سازی", "ضروری قواعد اور تحریری اظہار", "سماعت اور رہنمائی یافتہ گفتگو"],
    outcomes: ["اپنی سطح کے مطابق معیاری عربی سمجھیں", "درست جملے اور مضبوط لفظوں کا ذخیرہ بنائیں", "رسمی عربی میں واضح بات کریں"],
    audience: "مبتدی اور مسلسل سیکھنے والے جو معیاری عربی میں منظم بنیاد چاہتے ہیں۔",
  },
  arabicGrammar: {
    group: "عربی کورسز",
    title: "جامع عربی قواعد کورس",
    intro: "نحو اور صرف کے منظم اسباق کے ذریعے عربی زبان کی ساخت کو سمجھیں، خاص طور پر قرآن، حدیث اور ادب کے طلبہ کے لیے۔",
    curriculum: ["کلام کے اقسام اور جملے کے نمونے", "ضروری نحو اور صرف کے اصول", "قرأت اور تحریری مثالوں میں قواعد", "جملے بنانے اور درست کرنے کی مشق"],
    outcomes: ["عربی جملے کی بنیادی ساخت پہچانیں", "قواعد زیادہ درست طریقے سے استعمال کریں", "قرأت اور تحریر کی سمجھ بہتر کریں"],
    audience: "وہ عربی سیکھنے والے جو اپنی بنیاد مضبوط کرنا یا قواعد درست استعمال کرنا چاہتے ہیں۔",
  },
  arabicPoetry: {
    group: "عربی کورسز",
    title: "عربی شاعری سیکھنے کا کورس",
    intro: "کلاسیکی اور جدید عربی شاعری کی خوبصورتی، وزن، قافیہ اور ادبی اظہار کو پڑھنا، سمجھنا اور پسند کرنا سیکھیں۔",
    curriculum: ["کلاسیکی اور جدید عربی اشعار کی قرأت", "عربی بحر اور قافیہ", "ادبی صنایع، تصاویر اور الفاظ", "تلاوت، تشریح اور شعر لکھنا"],
    outcomes: ["عربی شعر کی ساخت سمجھیں", "ادبی صنایع اور تصاویر پہچانیں", "منتخب عربی اشعار پڑھیں اور سنائیں"],
    audience: "عربی ادب، شاعری، تلاوت یا تخلیقی تحریر میں دلچسپی رکھنے والے سیکھنے والے۔",
  },
  quran: {
    group: "قرآن کی تعلیم",
    title: "قرآن پڑھنا، تجوید اور حفظ کا کورس",
    intro: "بچوں اور بڑوں کے لیے درست تلفظ، روانی اور مرحلہ وار حفظ کے لیے ذاتی قرآن پڑھنے اور تجوید کے اسباق حاصل کریں۔",
    curriculum: ["عربی حروف اور نورانی قاعدہ کی بنیاد", "قرآن کی تلاوت اور تجوید کی مشق", "نئے سبق کی حفظ اور تلاوت", "روزانہ، ہفتہ وار اور مجموعی دہرائی"],
    outcomes: ["قرآن زیادہ درست پڑھیں", "ضروری تجوید کے اصول استعمال کریں", "پائیدار حفظ اور دہرائی کا معمول بنائیں"],
    audience: "قرآن پڑھنا شروع کرنے، تلاوت بہتر کرنے یا حفظ کی طرف کام کرنے والے بچے اور بڑے۔",
  },
  islamicStudies: {
    group: "اسلامی علوم",
    title: "اسلامی علوم کے کورسز",
    intro: "واضح رہنمائی یافتہ اسباق کے ذریعے بنیادی اسلامی مضامین پڑھیں۔ حدیث، فقہ اور نکاح کی رہنمائی کے راستے منتخب کریں۔",
    curriculum: ["منتخب حدیث کی رہنمائی یافتہ قرأت", "فقہ کی بنیادی اصطلاحات اور مفاہیم", "منظم موضوعات کا مطالعہ اور دہرائی"],
    outcomes: ["اسلامی علوم کی بنیاد بنائیں", "ہر مضمون کی بنیادی اصطلاحات سمجھیں", "مطالعہ کو سوچ سمجھ کر عملی غور سے جوڑیں"],
    audience: "حدیث یا بنیادی فقہ کے منظم تعارف کی تلاش کرنے والے سیکھنے والے۔",
  },
  nikahGuidance: {
    group: "اسلامی علوم",
    title: "اسلامی نکاح رہنمائی اور قبل از شادی تیاری",
    intro: "نکاح کی سنت، مشترکہ حقوق، مالی وضاحت اور صحت مند مواصلت کو سمجھتے ہوئے اسلامی اقدار پر قائم مضبوط شادی کی تیاری کریں۔",
    curriculum: ["نکاح کی سنت اور بنیادی اصول", "مشترکہ حقوق اور ذمہ داریاں", "مواصلت اور شادی کی تیاری", "مالی وضاحت اور خاندان کی رہنمائی"],
    outcomes: ["اسلامی شادی کے بنیادی اصول سمجھیں", "معلوماتی اور باعزت گفتگو سے تیاری کریں", "صحت مند ازدواجی مواصلت کی عادات بنائیں"],
    audience: "شادی سے پہلے یا بعد اسلامی رہنمائی چاہنے والے افراد اور خاندان۔",
  },
  qaida: {
    group: "قرآن کی تعلیم",
    title: "نورانی قاعدہ اور قرآن پڑھنے کی بنیاد",
    intro: "عربی حروف، آواز، حروف کا ملانا اور قرآن پڑھنے کی تیاری کی مرحلہ وار مشق کے ساتھ قرآن پڑھنا شروع کریں۔",
    curriculum: ["عربی حروف اور ان کی شکلیں", "درست آواز اور مخارج", "حروف کا ملانا اور الفاظ پڑھنا", "مختصر حرکات اور بنیادی قرأت کے اصول"],
    outcomes: ["عربی حروف پہچانیں اور بولیں", "جڑے ہوئے عربی الفاظ پڑھیں", "قرآن ناظرہ شروع کرنے کی تیاری کریں"],
    audience: "ہر عمر کے مبتدی جو عربی پڑھنا یا قرآن کا مطالعہ شروع کرنا چاہتے ہیں۔",
  },
  nazra: {
    group: "قرآن کی تعلیم",
    title: "تجوید کے ساتھ قرآن ناظرہ",
    intro: "باقاعدہ ناظرہ اور رہنمائی یافتہ تجوید کے ذریعے درست اور رواں قرآن تلاوت تیار کریں۔",
    curriculum: ["منتخب قرآن کے حصے پڑھنا", "روانی اور باقاعدہ قرأت", "ضروری تجوید کے اصول اور اطلاق", "عام تلفظی غلطیوں کی اصلاح"],
    outcomes: ["قرآن کے حصے زیادہ روانی سے پڑھیں", "تلاوت میں تجوید کے اصول استعمال کریں", "باقاعدہ مشق سے اعتماد بنائیں"],
    audience: "عربی پڑھنے کی بنیاد رکھنے والے سیکھنے والے جو قرآن کی تلاوت اور تجوید بہتر کرنا چاہتے ہیں۔",
  },
  hifz: {
    group: "قرآن کی تعلیم",
    title: "قرآن حفظ اور دہرائی",
    intro: "منظم سبق، باقاعدہ دہرائی اور مناسب رفتار کے ساتھ قرآن حفظ کا مستقل عمل بنائیں۔",
    curriculum: ["قابل حصول حفظ کا شیڈول", "نئے سبق کی تیاری اور تلاوت", "روزانہ اور مجموعی دہرائی", "پیش رفت کا جائزہ اور یادداشت کی حکمت"],
    outcomes: ["مستقل حفظ کا معمول قائم کریں", "منظم دہرائی سے یادداشت مضبوط کریں", "حفظ شدہ حصے زیادہ اعتماد سے سنائیں"],
    audience: "قرآن پڑھنے والے طلبہ جو رہنمائی یافتہ حفظ کا منصوبہ شروع یا جاری رکھنا چاہتے ہیں۔",
  },
  hadith: {
    group: "اسلامی علوم",
    title: "حدیث کی تعلیم اور نبوی روایات کی سمجھ",
    intro: "کلاسیکی متن، سیاق و سباق اور مستند علمی تشریحات کے ساتھ نبوی تعلیمات کا رہنمائی یافتہ مطالعہ کریں۔",
    curriculum: ["منتخب مستند حدیث کے متن", "بنیادی اصطلاحات اور سند", "سیاق، معنی اور عملی درس", "انگریزی، اردو یا عربی میں منظم قرأت"],
    outcomes: ["منتخب حدیث کا معنی سمجھیں", "بنیادی حدیث کی اصطلاحات سیکھیں", "ذمہ دار سیاق و اطلاق تیار کریں"],
    audience: "حدیث اور مستند نبوی روایات کے منظم تعارف کی تلاش کرنے والے سیکھنے والے۔",
  },
  fiqh: {
    group: "اسلامی علوم",
    title: "اسلامی فقہ اور روزمرہ زندگی کے عملی احکام",
    intro: "طہارت، نماز، روزہ، زکوٰۃ اور روزمرہ کے معاملات کو واضح اور قابل اعتماد طریقے سے سمجھیں۔",
    curriculum: ["طہارت اور نماز", "روزہ اور زکوٰۃ کی بنیاد", "روزمرہ معاملات کے اسلامی احکام", "رہنمائی یافتہ سوالات، دہرائی اور اطلاق"],
    outcomes: ["بنیادی فقہی مفاہیم سمجھیں", "قابل اعتماد عملی احکام پہچانیں", "روزمرہ زندگی میں بنیادی معلومات استعمال کریں"],
    audience: "اسلامی فقہ اور عملی عبادات کے منظم تعارف کی تلاش کرنے والے سیکھنے والے۔",
  },
  urdu: {
    group: "اردو کورسز",
    title: "اردو زبان اور شاعری کے کورسز",
    intro: "زبان کی تعلیم یا ادبی اظہار کے لیے منظم اردو راستہ منتخب کریں۔ اسباق لفظ، شاعری، تصویر کشی اور تحریر سمجھنے میں مدد دیتے ہیں۔",
    curriculum: ["اردو قرأت اور لفظوں کی بنیاد", "شاعری اور ادبی اظہار کی سمجھ", "رہنمائی یافتہ تشریح اور گفتگو", "تحریر اور تخلیقی مشق"],
    outcomes: ["اردو زیادہ اعتماد سے پڑھیں", "شاعری کی زبان اور تصاویر سمجھیں", "اردو تحریر میں واضح اظہار کریں"],
    audience: "اردو زبان، ادب، شاعری اور تخلیقی اظہار میں دلچسپی رکھنے والے سیکھنے والے۔",
  },
  urduPoetry: {
    group: "اردو کورسز",
    title: "اردو شاعری سیکھنے کا کورس",
    intro: "کلاسیکی غزل اور نظم سمجھنے سے لے کر اپنے اشعار بنانے تک اردو شاعری کا فن سیکھیں۔",
    curriculum: ["غزل اور نظم کی قرأت", "بحر، قافیہ اور ردّف کی بنیاد", "تصویر، استعارہ اور کلاسیکی تفہیم", "تلاوت اور رہنمائی یافتہ شعر لکھنا"],
    outcomes: ["بنیادی اردو شعری اصناف سمجھیں", "بحر، قافیہ اور ادبی تصاویر پہچانیں", "آزاد شعر زیادہ اعتماد سے لکھیں"],
    audience: "اردو غزل، نظم، ادب یا تخلیقی تحریر میں دلچسپی رکھنے والے مبتدی اور خواہشمند شاعر۔",
  },
  pashto: {
    group: "اردو کورسز",
    title: "پشتو زبان اور شاعری کے کورسز",
    intro: "پشتو زبان یا ادبی اظہار کے لیے منظم راستہ منتخب کریں۔ اسباق قرأت، گفتگو، لفظ، شاعری اور تحریر بناتے ہیں۔",
    curriculum: ["پشتو قرأت اور لفظوں کی بنیاد", "روزمرہ گفتگو اور تلفظ", "شاعری اور ادبی اظہار", "تحریر اور تخلیقی مشق"],
    outcomes: ["پشتو زیادہ اعتماد سے پڑھیں اور بولیں", "پشتو شاعری کی زبان اور تصاویر سمجھیں", "پشتو تحریر میں واضح اظہار کریں"],
    audience: "پشتو زبان، ادب، شاعری اور تخلیقی اظہار میں دلچسپی رکھنے والے سیکھنے والے۔",
  },
  pashtoPoetry: {
    group: "اردو کورسز",
    title: "پشتو شاعری سیکھنے کا کورس",
    intro: "کلاسیکی اور جدید پشتو شاعری کے ذریعے تلاوت، ادبی معنی، تال اور تخلیقی تحریر سیکھیں۔",
    curriculum: ["غزل، تپہ اور نظم کی قرأت", "تال اور شاعری کی تصاویر", "تلاوت اور تشریح", "رہنمائی یافتہ پشتو شعر لکھنا"],
    outcomes: ["بنیادی پشتو شعری اصناف سمجھیں", "تال، تصاویر اور ادبی انداز پہچانیں", "آزاد پشتو شعر زیادہ اعتماد سے لکھیں"],
    audience: "پشتو ادب اور تخلیقی تحریر میں دلچسپی رکھنے والے مبتدی اور خواہشمند شاعر۔",
  },
  englishGrammar: {
    group: "انگریزی کورسز",
    title: "انگریزی قواعد کا کورس",
    intro: "جملے کی ساخت، فعل کے زمانے اور روزمرہ تحریر کی عملی قواعد کے ساتھ انگریزی مضبوط کریں۔",
    curriculum: ["کلام کے اقسام اور جملہ ساخت", "فعل کے زمانے اور فاعل و فعل کا توافق", "سوال، نفی اور عام نمونے", "تحریر اور گفتگو کے لیے قواعد کی مشق"],
    outcomes: ["واضح اور درست جملے بنائیں", "عام فعل کے زمانے زیادہ اعتماد سے استعمال کریں", "روزمرہ مواصلت میں قواعد استعمال کریں"],
    audience: "انگریزی کی بنیاد بنانے یا بولنے اور لکھنے کی درستگی بہتر کرنے والے سیکھنے والے۔",
  },
  english: {
    group: "انگریزی کورسز",
    title: "قواعد اور گفتگو کے لیے انگریزی کورسز",
    intro: "انگریزی مواصلت بہتر کرنے کے لیے مخصوص راستہ منتخب کریں۔ درست جملے کے لیے قواعد یا روزمرہ اعتماد کے لیے بول چال سیکھیں۔",
    curriculum: ["ضروری قواعد اور جملہ ساخت", "روزمرہ لفظ اور عبارتیں", "رہنمائی یافتہ بولنے اور سننے کی مشق"],
    outcomes: ["انگریزی میں واضح بات کریں", "قواعد کی بنیاد مضبوط کریں", "زیادہ اعتماد سے بولنے کی مشق کریں"],
    audience: "روزمرہ، تعلیمی یا پیشہ ورانہ مواصلت کے لیے انگریزی بہتر کرنے والے سیکھنے والے۔",
  },
  englishConversation: {
    group: "انگریزی کورسز",
    title: "ہر سطح کے لیے بول چال اور مواصلت کا انگریزی کورس",
    intro: "انٹرویو، کام کی جگہ اور روزمرہ بات چیت میں واضح اور پراعتماد بولنے کے لیے عملی انگریزی کورس سیکھیں۔",
    curriculum: ["روزمرہ اور پیشہ ورانہ گفتگو", "درست بولنے کے لیے ضروری قواعد", "سننے اور تلفظ کی مشق", "انٹرویو، کام اور کردار ادا کرنے کی مشق"],
    outcomes: ["حقیقی حالات میں زیادہ آرام سے بولیں", "روانی اور جملے کی درستگی بہتر کریں", "کام اور تعلیم میں پراعتماد بات کریں"],
    audience: "طلبہ، نوکری کے متلاشی، پیشہ ور افراد اور عملی بول چال چاہتے ہوئے سیکھنے والے۔",
  },
};

const pashtoCourseContent = {
  arabic: {
    group: "د عربي کورسونه",
    title: "د ټولو کچو لپاره د عربي ژبې کورسونه",
    intro: "د عمر، کچې او هدف سره سم لارښود زده کړې سره عملي عربي مهارتونه ترلاسه کړئ. خبرې کولو، معیاري عربي، قواعدو، شعر یا لیکلو لاره وټاکئ.",
    curriculum: ["د خبري او لیکلي عربي بنسټ", "لغت، تلفظ او د جملې جوړونه", "لوستلو، لیکلو او خبرو کولو لارښود تمرین"],
    outcomes: ["د ډیر باور سره اړیکه ونیسئ", "د خپلې کچې سره سم عربي لوستل او پوهیدل", "د یو ځانګړي عربي کورس لوري مخکې لاړ شئ"],
    audience: "ټول عمرونه مبتدی او دوامداره زده کوونکي چې د عربي زده کړې واضح او مرسته کونکې لار غواړي.",
  },
  gulfArabic: {
    group: "د عربي کورسونه",
    title: "د ټولو کچو لپاره د خلیجي عربي خبرې کول",
    intro: "د کار، سوداګرۍ غونډو او د خلیج ورځني ژوند لپاره د خلیجي عربي خبرې کول په ګام ګام سره زده کړئ.",
    curriculum: ["ورځني سلام او ګټورې عبارتې", "عامې لغت او د جملو نمونې", "تلفظ او اوریدلو تمرین", "د حقیقي خبرې کولو لپاره رول لوبه"],
    outcomes: ["عامې ورځني خبرې وکړئ", "خلیجي عبارتې پوهیږئ", "د روښانه تلفظ او ډیر باور سره خبرې وکړئ"],
    audience: "هغه زده کوونکي چې د خلیجي عربي خبروونکو سره اړیکه غواړي، هم مبتدی او هم د عربي بنسټ لرونکي.",
  },
  standardArabic: {
    group: "د عربي کورسونه",
    title: "د ټولو کچو لپاره د معیاري عربي کورس",
    intro: "د لوستلو، لیکلو، قواعدو او رسمي خبرو کولو منظم درسونو سره د معیاري عربي بنسټ زده کړئ.",
    curriculum: ["د معیاري عربي بنسټیزې لغت او تلفظ", "لوستلو او د جملې جوړونه", "ضروري قواعد او لیکلي بیان", "اوریدلو او لارښود خبرې"],
    outcomes: ["د خپلې کچې سره معیاري عربي پوهیږئ", "سم جملې او قوي لغت جوړ کړئ", "رسمی عربي کې روښانه خبرې وکړئ"],
    audience: "مبتدی او دوامداره زده کوونکي چې د معیاري عربي منظم بنسټ غواړي.",
  },
  arabicGrammar: {
    group: "د عربي کورسونه",
    title: "د عربي قواعدو جامع کورس",
    intro: "د نحو او صرف منظم درسونو سره د عربي ژبې جوړښت پوهیږئ، خصوصاً د قرآن، حدیث او ادب زده کوونکو لپاره.",
    curriculum: ["د کلام اقسام او د جملو نمونې", "ضروري نحو او صرف اصول", "د لوستلو او لیکلو مثالونو کې قواعد", "د جملو جوړولو او سمولو تمرین"],
    outcomes: ["د عربي جملې بنسټیز جوړښت وپیژنی", "قواعد ډیر سم استعمال کړئ", "د لوستلو او لیکلو پوهه ښه کړئ"],
    audience: "هغه عربي زده کوونکي چې خپل بنسټ قوي یا قواعد سم استعمال کول غواړي.",
  },
  arabicPoetry: {
    group: "د عربي کورسونه",
    title: "د عربي شعر زده کړې کورس",
    intro: "د کلاسیک او تازه عربي شعر ښکلا، بحر، قافیه او ادبي بیان لوستل، پوهیدل او خوښول زده کړئ.",
    curriculum: ["د کلاسیک او تازه عربي شعر لوستلو", "د عربي شعر بحر او قافیه", "ادبي صنایع، انځور او لغت", "تلاوت، تشریح او شعر لیکل"],
    outcomes: ["د عربي شعر جوړښت پوهیږئ", "ادبي صنایع او انځور وپیژنی", "ټاکل شوی عربي شعر لوستل او تلاوت کړئ"],
    audience: "هغه زده کوونکي چې د عربي ادب، شعر، تلاوت یا تخلیقي لیکلو کې علاقه لري.",
  },
  quran: {
    group: "د قرآن زده کړې",
    title: "د قرآن لوستلو، تجوید او حفظ کورس",
    intro: "د ماشومانو او بزرگانو لپاره د درست تلفظ، روانۍ او ګام وار حفظ شخصي قرآن لوستلو او تجوید درسونه ترلاسه کړئ.",
    curriculum: ["د عربي حروف او نوراني قواعدې بنسټ", "د قرآن تلاوت او تجوید تمرین", "د نوي درس حفظ او تلاوت", "ورځني، اونۍ او مجموعي تکرار"],
    outcomes: ["قرآن ډیر سم لوستل", "ضروري تجوید اصول استعمال کړئ", "د دوامداره حفظ او تکرار معمول جوړ کړئ"],
    audience: "ماشومان او بزرگان چې د قرآن لوستلو پیل، تلاوت ښه یا حفظ ته حرکت غواړي.",
  },
  islamicStudies: {
    group: "اسلامي زده کړې",
    title: "د اسلامي علومو کورسونه",
    intro: "د واضح لارښود درسونو سره د اسلامي بنسټیزو مضامین مطالعه کړئ. حدیث، فقې او د نکاح لارښوونه وټاکئ.",
    curriculum: ["د منتخب حدیث لارښود لوستلو", "د فقې بنسټیزې اصطلاحات او مفاهیم", "منظم موضوعاتو مطالعه او تکرار"],
    outcomes: ["د اسلامي علومو بنسټ جوړ کړئ", "د هر مضمون بنسټیزې اصطلاحات پوهیږئ", "مطالعه د فکر لرونکي عملي غور سره وصل کړئ"],
    audience: "هغه زده کوونکي چې د حدیث یا د فقې منظم پېژندنه غواړي.",
  },
  nikahGuidance: {
    group: "اسلامي زده کړې",
    title: "د اسلامي نکاح لارښوونه او د شادی دمخه چمتووالی",
    intro: "د نکاح سنت، مشترک حقونه، مالي روښانتیا او سالمه اړیکه پوهیږئ او په اسلامي ارزښتونو قائم قوي ژوند جوړ کړئ.",
    curriculum: ["د نکاح سنت او بنسټیز اصول", "مشترک حقونه او مسؤلیتونه", "اړیکه او د شادی چمتووالی", "مالي روښانتیا او د کورنۍ لارښوونه"],
    outcomes: ["د اسلامي شادی بنسټیز اصول پوهیږئ", "د معلوماتو او درناوي خبرې سره چمتووالی", "د سالمې ازدواجې اړیکې عادتونه جوړ کړئ"],
    audience: "د شادی دمخه یا وروسته اسلامي لارښوونه غواړي اشخاص او کورنۍ.",
  },
  qaida: {
    group: "د قرآن زده کړې",
    title: "نوراني قواعده او د قرآن لوستلو بنسټ",
    intro: "د عربي حروف، غږ، د حروفو وصلولو او د قرآن لوستلو چمتووالي ګام وار تمرین سره د قرآن لوستلو پیل کړئ.",
    curriculum: ["د عربي حروف او شکلونه", "سم غږ او مخارج", "د حروفو وصلول او د لفظونو لوستلو", "لنډې حرکتونه او بنسټیز لوستلو اصول"],
    outcomes: ["عربي حروف وپیژنی او ووایئ", "وصل شوي عربي لفظونه لوستل", "د قرآن ناظرې پیل لپاره چمتووالی"],
    audience: "هر عمر مبتدی چې عربي لوستلو یا د قرآن مطالعه پیل غواړي.",
  },
  nazra: {
    group: "د قرآن زده کړې",
    title: "د تجوید سره د قرآن ناظرې لوستلو",
    intro: "د باقاعده ناظرې او لارښود تجوید تمرین سره درست او روانه د قرآن تلاوت رامینځته کړئ.",
    curriculum: ["د منتخب قرآن برخې لوستلو", "روانۍ او دوامداره تلاوت", "ضروري تجوید اصول او کارول", "د عام تلفظ غلطيو اصلاح"],
    outcomes: ["د قرآن برخې ډیر روانه لوستل", "د تلاوت کې تجوید اصول استعمال کړئ", "د دوامداره تمرین سره باور جوړ کړئ"],
    audience: "هغه زده کوونکي چې د عربي لوستلو بنسټ لري او د قرآن تلاوت او تجوید ښه کول غواړي.",
  },
  hifz: {
    group: "د قرآن زده کړې",
    title: "د قرآن حفظ او تکرار",
    intro: "د منظم درس، باقاعده تکرار او مناسب سرعت سره د قرآن حفظ دوامداره معمول جوړ کړئ.",
    curriculum: ["د ترلاسه کېدونکې حفظ جدول", "د نوي درس چمتووالی او تلاوت", "ورځني او مجموعي تکرار", "د پرمختګ بیاکتنه او د یادداشت ستراتیژۍ"],
    outcomes: ["د دوامداره حفظ معمول جوړ کړئ", "د منظم تکرار سره یادداشت قوي کړئ", "حفظ شوې برخې د ډیر باور سره تلاوت کړئ"],
    audience: "هغه زده کوونکي چې قرآن لوستل کېږي او د لارښود حفظ پلان پیل یا دوام غواړي.",
  },
  hadith: {
    group: "اسلامي زده کړې",
    title: "د حدیث زده کړې او د نبوي روایتونو پوهه",
    intro: "د کلاسیک متن، سیاق او مستند علمي تشریحات سره د نبوي تعليماتو لارښود مطالعه وکړئ.",
    curriculum: ["د منتخب مستند حدیث متن", "بنسټیزې اصطلاحات او سند", "سیاق، معنی او عملي درس", "په انګلیسي، اردو یا عربي کې منظم لوستلو"],
    outcomes: ["د منتخب حدیث معنی پوهیږئ", "د حدیث بنسټیزې اصطلاحات زده کړئ", "مسؤلانه سیاق او کارول رامینځته کړئ"],
    audience: "هغه زده کوونکي چې د حدیث او مستند نبوي روایتونو منظم پېژندنه غواړي.",
  },
  fiqh: {
    group: "اسلامي زده کړې",
    title: "د اسلامي فقې او د ورځني ژوند عملي احکام",
    intro: "طھارت، نماز، روزه، زکات او ورځني معاملې واضح او معتبر ډول پوهیږئ.",
    curriculum: ["طھارت او نماز", "د روزې او زکات بنسټ", "د ورځني معاملې اسلامي احکام", "لارښود پوښتنې، تکرار او کارول"],
    outcomes: ["د فقې بنسټیز مفاهیم پوهیږئ", "معتبر عملي احکام وپیژنی", "د ورځني ژوند کې بنسټیز معلومات استعمال کړئ"],
    audience: "هغه زده کوونکي چې د اسلامي فقې او عملي عباداتو منظم پېژندنه غواړي.",
  },
  urdu: {
    group: "د اردو کورسونه",
    title: "د اردو ژبې او شعر کورسونه",
    intro: "د ژبې زده کړې یا ادبي بیان لپاره منظم اردو لاره وټاکئ. درسونه د لغت، شعر، انځور او لیکلو پوهه کې مرسته کوي.",
    curriculum: ["د اردو لوستلو او لغت بنسټ", "د شعر او ادبي بیان پوهه", "لارښود تشریح او خبرې", "لیکلو او تخلیقي تمرین"],
    outcomes: ["اردو د ډیر باور سره لوستل", "د شعر ژبه او انځور پوهیږئ", "په اردو لیکلو کې روښانه بیان کړئ"],
    audience: "هغه زده کوونکي چې د اردو ژبې، ادب، شعر او تخلیقي بیان کې علاقه لري.",
  },
  urduPoetry: {
    group: "د اردو کورسونه",
    title: "د اردو شعر زده کړې کورس",
    intro: "د کلاسیک غزل او نظم پوهولو څخه تر خپل شعر جوړولو پورې د اردو شعر هنر زده کړئ.",
    curriculum: ["د غزل او نظم لوستلو", "د بحر، قافیه او رديف بنسټ", "انځور، استعاره او کلاسیک پوهه", "تلاوت او لارښود شعر لیکل"],
    outcomes: ["د اردو شعر بنسټیزې ډولونه پوهیږئ", "بحر، قافیه او ادبي انځور وپیژنی", "خپل شعر د ډیر باور سره لیکئ"],
    audience: "هغه مبتدی او غوښتونکي شاعر چې د اردو غزل، نظم، ادب یا تخلیقي لیکلو کې علاقه لري.",
  },
  pashto: {
    group: "د پښتو کورسونه",
    title: "د پښتو ژبې او شعر کورسونه",
    intro: "د ژبې زده کړې یا ادبي بیان لپاره منظم پښتو لاره وټاکئ. درسونه لوستلو، خبرو کولو، لغت، شعر او لیکل جوړوي.",
    curriculum: ["د پښتو لوستلو او لغت بنسټ", "ورځني خبرې او تلفظ", "شعر او ادبي بیان", "لیکلو او تخلیقي تمرین"],
    outcomes: ["پښتو د ډیر باور سره لوستل او خبرې کول", "د پښتو شعر ژبه او انځور پوهیږئ", "په پښتو لیکلو کې روښانه بیان کړئ"],
    audience: "هغه زده کوونکي چې د پښتو ژبې، ادب، شعر او تخلیقي بیان کې علاقه لري.",
  },
  pashtoPoetry: {
    group: "د پښتو کورسونه",
    title: "د پښتو شعر زده کړې کورس",
    intro: "د کلاسیک او تازه پښتو شعر له لارې تلاوت، ادبي معنی، تال او تخلیقي لیکل زده کړئ.",
    curriculum: ["د غزل، ټپه او نظم لوستلو", "تال او شاعري انځور", "تلاوت او تشریح", "لارښود پښتو شعر لیکل"],
    outcomes: ["د پښتو شعر بنسټیزې ډولونه پوهیږئ", "تال، انځور او ادبي سټایل وپیژنی", "خپل پښتو شعر د ډیر باور سره لیکئ"],
    audience: "هغه مبتدی او غوښتونکي شاعر چې د پښتو ادب او تخلیقي لیکلو کې علاقه لري.",
  },
  englishGrammar: {
    group: "د انګلیسي کورسونه",
    title: "د انګلیسي قواعدو کورس",
    intro: "د جملې جوړښت، د فعل زمانو او ورځني لیکلو عملي قواعدو سره انګلیسي قوي کړئ.",
    curriculum: ["د کلام اقسام او د جملې جوړښت", "د فعل زمانې او د فاعل او فعل توافق", "پوښتنې، نفی او عام نمونې", "د لیکلو او خبرو کولو قواعد تمرین"],
    outcomes: ["روښانه او سم جملې جوړ کړئ", "عام فعل زمانې د ډیر باور سره استعمال کړئ", "د ورځني اړیکې کې قواعد استعمال کړئ"],
    audience: "هغه زده کوونکي چې د انګلیسي بنسټ جوړ یا د خبرو کولو او لیکلو سموالی ښه کول غواړي.",
  },
  english: {
    group: "د انګلیسي کورسونه",
    title: "د قواعدو او خبرو کولو انګلیسي کورسونه",
    intro: "د انګلیسي اړیکې ښه کولو لپاره ځانګړي لاره وټاکئ. د درست جملو لپاره قواعد یا د ورځني باور لپاره خبرې کول زده کړئ.",
    curriculum: ["ضروري قواعد او د جملې جوړښت", "ورځني لغت او عبارتې", "لارښود خبرې او اوریدلو تمرین"],
    outcomes: ["په انګلیسي کې روښانه خبرې وکړئ", "د قواعدو بنسټ قوي کړئ", "د ډیر باور سره خبرو کولو تمرین"],
    audience: "هغه زده کوونکي چې د ورځني، تعلیمي یا کاري اړیکې لپاره انګلیسي ښه کول غواړي.",
  },
  englishConversation: {
    group: "د انګلیسي کورسونه",
    title: "د ټولو کچو لپاره د انګلیسي خبرې او اړیکې کورس",
    intro: "د انټرویو، د کار ځای او ورځني خبرو لپاره روښانه او باور لرونکی انګلیسي کورس زده کړئ.",
    curriculum: ["ورځني او مسلکي خبرې", "د درست خبرو لپاره ضروري قواعد", "اوریدلو او تلفظ تمرین", "د انټرویو، کار او رول لوبې تمرین"],
    outcomes: ["په حقیقي حالتونو کې آرام خبرې وکړئ", "روانۍ او د جملې سموالی ښه کړئ", "په کار او زده کړې کې باور لرونکي خبرې وکړئ"],
    audience: "زده کوونکي، د دندې غوښتونکي، مسلکي اشخاص او عملي انګلیسي غواړي زده کوونکي.",
  },
};

const localizedDetailText = {
  ar: {
    modules: [
      "الوحدة الأولى: راجع الأساسيات الأساسية، وحدد المهارة التي تحتاجها، ثم طبقها في مثال قصير وموجه.",
      "الوحدة الثانية: تدرب على القراءة أو الاستماع أو التحدث أو الكتابة، واحصل على تصحيح واضح في كل خطوة.",
      "الوحدة الثالثة: استخدم ما تعلمته في مهمة مستقلة، ثم راجع الخطوة الضعيفة قبل الانتقال إلى مثال أصعب.",
    ],
    notFor: "هذه الدورة ليست بديلاً عن دراسة متخصصة أكثر تقدمًا أو عن استشارة علمية شخصية في الحالات التي تتطلب رأياً مؤهلاً.",
    format: "تبدأ الجلسة بشرح قصير، ثم نموذج تطبيقي، ثم تمرين موجه وتصحيح مباشر. يكرر المتعلم المهمة حتى يستطيع أداءها بشكل مستقل.",
    pacing: "يبدأ المتعلم بخطوات صغيرة تناسب مستواه، ويزداد طول المهمة وتعقيدها بعد إثبات الفهم والدقة.",
    faqs: [
      { question: "كيف يُحدد مستوى المتعلم؟", answer: "يُحدد المستوى من خلال مراجعة قصيرة للقراءة أو الاستماع أو التحدث أو الكتابة، ثم اختيار نقطة بداية مناسبة." },
      { question: "كيف تُقاس التقدم؟", answer: "يُقاس التقدم من خلال مهام قصيرة تظهر القدرة على تطبيق المهارة بدقة، مع مراجعة الخطوات الضعيفة قبل الانتقال." },
      { question: "هل يمكن تعديل خطة الدراسة؟", answer: "نعم. تُعدل الخطة حسب مستوى المتعلم، ووقته، وأهدافه، مع الحفاظ على التكرار والتصحيح المنظم." },
    ],
  },
  ur: {
    modules: [
      "پہلا ماڈیول: بنیادی باتوں کا جائزہ لیں، اپنی ضرورت کی مہارت معلوم کریں، پھر مختصر رہنمائی یافتہ مثال میں اسے استعمال کریں۔",
      "دوسرا ماڈیول: قرأت، سماعت، گفتگو یا تحریر کی مشق کریں اور ہر مرحلے پر واضح اصلاح حاصل کریں۔",
      "تیسرا ماڈیول: سیکھے ہوئے کو آزاد کام میں استعمال کریں، پھر مشکل مثال کی طرف بڑھنے سے پہلے کمزور مرحلے کی دہرائی کریں۔",
    ],
    notFor: "یہ کورس زیادہ اعلیٰ تخصصی تعلیم یا کسی ذاتی علمی مسئلے کے لیے اہل مشیر کی رہنمائی کا متبادل نہیں ہے۔",
    format: "ہر سبق مختصر وضاحت، عملی نمونہ، رہنمائی یافتہ مشق اور براہ راست اصلاح سے شروع ہوتا ہے۔ سیکھنے والا کام دوبارہ کرتا ہے یہاں تک کہ آزاد طور پر انجام دے سکے۔",
    pacing: "سیکھنے والا اپنی سطح کے مطابق چھوٹے مراحل سے شروع کرتا ہے۔ سمجھ اور درستگی ثابت ہونے کے بعد کام کی لمبائی اور مشکل بڑھائی جاتی ہے۔",
    faqs: [
      { question: "سیکھنے والے کی سطح کیسے معلوم ہوتی ہے؟", answer: "قرأت، سماعت، گفتگو یا تحریر کا مختصر جائزہ لے کر مناسب آغاز کا نقطہ منتخب کیا جاتا ہے۔" },
      { question: "پیش رفت کیسے ناپی جاتی ہے؟", answer: "مختصر کاموں سے مہارت کی درست اطلاق چیک کی جاتی ہے، اور کمزور مرحلہ مشکل مثال سے پہلے دوبارہ پڑھایا جاتا ہے۔" },
      { question: "کیا مطالعہ کا منصوبہ بدل سکتا ہے؟", answer: "جی ہاں۔ سطح، وقت اور مقصد کے مطابق منصوبہ بدلا جاتا ہے، لیکن باقاعدہ دہرائی اور اصلاح برقرار رہتی ہے۔" },
    ],
  },
  ps: {
    modules: [
      "لومړی ماډول: بنسټیزې خبرې بیاکتنه وکړئ، خپلې اړتیا مهارت وپیژنی، او بیا په یوه لنډه لارښود مثال کې کارول کړئ.",
      "دویم ماډول: لوستلو، اوریدلو، خبرو کولو یا لیکلو تمرین وکړئ او په هر ګام کې روښانه اصلاح ترلاسه کړئ.",
      "دریم ماډول: زده شوی څه په خپلواک کار کې کارول کړئ، او د سخت مثال مخکې ضعيف ګام تکرار کړئ.",
    ],
    notFor: "دا کورس د ډیر پرمختللې تخصصي زده کړې یا د شخصي علمي مسئلې لپاره د اهل مشاورې لارښوونې ځای نه نیسي.",
    format: "هر درس د لنډ توضیح، عملي نمونه، لارښود تمرین او مستقیم اصلاح سره پیل کیږي. زده کوونکی کار تکرار کوي تر څو خپلواک ترسره کړي.",
    pacing: "زده کوونکی د خپلې کچې سره سم کوچني ګامونه پیل کوي. د فهم او سموالی ثابت کیدو وروسته د کار اوږدوالی او سختوالی زیاتېږي.",
    faqs: [
      { question: "د زده کوونکي کچه څنګه معلومېږي؟", answer: "د لوستلو، اوریدلو، خبرو کولو یا لیکلو لنډه بیاکتنه سره مناسب پیل نقطه ټاکل کیږي." },
      { question: "پرمختګ څنګه اندازه کیږي؟", answer: "د لنډ کارونو له لارې د مهارت سم کارول چک کیږي، او ضعيف ګام د سخت مثال مخکې بیا زده کیږي." },
      { question: "ایا د زده کړې پلان بدلیږی؟", answer: "هو. پلان د کچې، وخت او هدف سره سم بدلیږي، خو باقاعده تکرار او اصلاح پاتې کیږي." },
    ],
  },
};

const interfaceText = {
  en: {
    home: "Home", arabic: "Arabic", quran: "Quran", islamic: "Islamic Studies", english: "English", urdu: "Urdu", pashto: "Pashto", contact: "Contact",
    ask: "Ask about lessons", study: "What you will study", outcomes: "Learning outcomes", audience: "Who this course is for",
    related: "Explore related courses", footer: "All rights reserved.", contactCourse: "Contact about this course", toggle: "العربية", languageLabel: "Switch to Arabic",
    modules: "Course modules", notFor: "Who this course is not for", format: "Lesson format and pacing", practice: "Practice plan", progress: "Progress checks", faq: "Frequently Asked Questions", breadcrumbHome: "Home", navigation: "Main navigation",
  },
  ar: {
    home: "الرئيسية", arabic: "العربية", quran: "القرآن", islamic: "الدراسات الإسلامية", english: "الإنجليزية", urdu: "الأردية", pashto: "البشتونية", contact: "تواصل",
    ask: "استفسر عن الدروس", study: "ماذا ستتعلم", outcomes: "مخرجات التعلم", audience: "لمن هذه الدورة؟",
    related: "اكتشف الدورات ذات الصلة", footer: "جميع الحقوق محفوظة.", contactCourse: "تواصل للاستفسار عن الدورة", toggle: "English", languageLabel: "التبديل إلى الإنجليزية",
    modules: "وحدات الدورة", notFor: "لمن ليست هذه الدورة؟", format: "شكل الدروس وتدرجها", practice: "خطة الممارسة", progress: "مراجعة التقدم", faq: "الأسئلة الشائعة", breadcrumbHome: "الرئيسية", navigation: "التنقل الرئيسي",
  },
  ur: {
    home: "صفحۂ اول", arabic: "عربی", quran: "قرآن", islamic: "اسلامی علوم", english: "انگریزی", urdu: "اردو", pashto: "پشتو", contact: "رابطہ",
    ask: "اس سبق کے بارے میں پوچھیں", study: "آپ کیا سیکھیں گے", outcomes: "تعلیمی نتائج", audience: "یہ کورس کس کے لیے ہے",
    related: "متعلقہ کورسز دیکھیں", footer: "جملہ حقوق محفوظ ہیں۔", contactCourse: "کورس کے بارے میں رابطہ کریں", toggle: "English", languageLabel: "Website language",
    modules: "کورس کے ماڈیول", notFor: "یہ کورس کس کے لیے نہیں ہے", format: "اسباق کا انداز اور رفتار", practice: "مشق کا منصوبہ", progress: "پیش رفت کی جانچ", faq: "اکثر پوچھے جانے والے سوالات", breadcrumbHome: "صفحۂ اول", navigation: "مرکزی نیویگیشن",
  },
  ps: {
    home: "کور پاڼه", arabic: "عربي", quran: "قرآن", islamic: "اسلامي زده کړې", english: "انګلیسي", urdu: "اردو", pashto: "پښتو", contact: "اړیکه",
    ask: "د درسونو په اړه پوښتنه وکړئ", study: "تاسو څه به زده کړئ", outcomes: "د زده کړې پایلې", audience: "دا کورس د چا لپاره دی",
    related: "اړوند کورسونه وګورئ", footer: "ټول حقونه خوندي دي.", contactCourse: "د کورس په اړه اړیکه ونیسئ", toggle: "English", languageLabel: "د ویب پاڼې ژبه",
    modules: "د کورس ماډولونه", notFor: "دا کورس د چا لپاره نه دی", format: "د درسونو بڼه او سرعت", practice: "د تمرین پلان", progress: "د پرمختګ چک", faq: "ډیری پوښتل شوي پوښتنې", breadcrumbHome: "کور پاڼه", navigation: "اصلي نیویګیشن",
  },
};

const CoursePage = ({ course }) => {
  const { language, setLanguage } = useLanguage();
  const isArabic = language === "ar";
  const isUrdu = language === "ur";
  const isPashto = language === "ps";
  const isRtl = isArabic || isUrdu || isPashto;
  const courseKey = Object.keys(courses).find((key) => courses[key] === course);
  const content = isArabic
    ? arabicCourseContent[courseKey]
    : isUrdu
      ? urduCourseContent[courseKey]
      : isPashto
        ? pashtoCourseContent[courseKey]
        : course;
  const seoContent = isArabic ? arabicCourseContent[courseKey] : course;
  const bodyDetails = language === "en" ? courseDetails[courseKey] : localizedDetailText[language];
  const metaDescription = seoContent.intro ?? seoContent.description ?? course.descriptionAr;
  const labels = interfaceText[language];

  const relatedCourses = course.related.map((key) => courses[key]);
  const pageTitle = seoContent.metaTitle ?? `${seoContent.title} | Ihsan Ullah Fareed`;
  const practicePlan = isArabic
    ? `تبدأ كل جلسة بمراجعة قصيرة، ثم تطبق ${content.curriculum[0]} من خلال مهمة موجهة. يعيد المتعلم التدريب على ${content.curriculum[1]} ويستخدم ${content.curriculum[2]} لتحويل المعرفة إلى استجابة مستقلة.`
    : isUrdu
      ? `ہر سبق مختصر دہرائی سے شروع ہوتا ہے، پھر ${content.curriculum[0]} کو رہنمائی یافتہ کام میں استعمال کرتا ہے۔ سیکھنے والا ${content.curriculum[1]} کی مشق کرتا ہے اور ${content.curriculum[2]} سے معلومات کو آزاد جواب میں بدلتا ہے۔`
      : isPashto
        ? `هر درس د لنډ تکرار سره پیل کیږي، بیا ${content.curriculum[0]} په لارښود کار کې کارول کیږي. زده کوونکی ${content.curriculum[1]} تمرین کوي او ${content.curriculum[2]} له لارې معلومات خپلواک ځواب ته بدلوي.`
        : `Each lesson begins with a short review, then applies ${content.curriculum[0].toLowerCase()} through a guided task. The learner repeats ${content.curriculum[1].toLowerCase()} and uses ${content.curriculum[2].toLowerCase()} to turn knowledge into an independent response.`;
  const progressPlan = isArabic
    ? `ينفذ المتعلم مهمة قصيرة في القراءة أو الكتابة أو التحدث تثبت قدرته على ${content.outcomes[0]} و${content.outcomes[1]}. تعاد الخطوة الضعيفة قبل الانتقال إلى مثال أصعب.`
    : isUrdu
      ? `سیکھنے والا مختصر قرأت، تحریر، گفتگو یا تلاوت کا کام کرتا ہے جو ${content.outcomes[0]} اور ${content.outcomes[1]} کی صلاحیت ثابت کرتا ہے۔ مشکل مثال سے پہلے کمزور مرحلہ دوبارہ پڑھایا جاتا ہے۔`
      : isPashto
        ? `زده کوونکی لنډ لوستلو، لیکلو، خبرو کولو یا تلاوت کار ترسره کوي چې ${content.outcomes[0]} او ${content.outcomes[1]} توانايي ثابتوي. د سخت مثال څخه مخکې ضعيف ګام تکرار کیږي.`
        : `The learner completes a short reading, writing, speaking, or recitation task that demonstrates ${content.outcomes[0].toLowerCase()} and ${content.outcomes[1].toLowerCase()}. Any weak step is reviewed before the learner moves to a harder example.`;
  const courseStructuredData = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: seoContent.title,
    description: seoContent.intro,
    url: absoluteUrl(course.path),
    provider: {
      "@type": "Person",
      name: "Ihsan Ullah Fareed",
      url: absoluteUrl("/about"),
    },
  };
  const faqStructuredData = bodyDetails.faqs?.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: bodyDetails.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      }
    : null;

  return (
    <div dir={isRtl ? "rtl" : "ltr"} lang={language} className={`min-h-screen bg-zinc-950 text-zinc-100 ${isUrdu || isPashto ? "urdu-content" : ""}`}>
      <Seo
        title={pageTitle}
        description={metaDescription}
        path={course.path}
        structuredData={[courseStructuredData, faqStructuredData]}
      />
      <header className="border-b border-zinc-800/70 px-6 py-5 md:px-10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4">
          <nav aria-label={labels.navigation} className="flex flex-wrap items-center gap-x-7 gap-y-3 text-sm text-zinc-300">
            <Link to="/" className="font-semibold text-white hover:text-amber-300">{labels.home}</Link>
            <Link to="/arabic-courses" className="hover:text-amber-300">{labels.arabic}</Link>
            <Link to="/quran-reading-memorization-course" className="hover:text-amber-300">{labels.quran}</Link>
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
              <Link to="/" className="hover:text-amber-300">{labels.breadcrumbHome}</Link>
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
              <h3 className="mt-10 text-xl font-semibold">{labels.modules}</h3>
              <div className="mt-5 space-y-5">
                {bodyDetails.modules.map((module) => (
                  <p key={module} className="leading-7 text-zinc-400">{module}</p>
                ))}
              </div>
            </article>
            <article>
              <h2 className="text-2xl font-semibold">{labels.outcomes}</h2>
              <ul className="mt-6 space-y-4 text-zinc-300">
                {content.outcomes.map((item) => <li key={item} className="border-b border-zinc-800 pb-4">{item}</li>)}
              </ul>
              <h2 className="mt-10 text-2xl font-semibold">{labels.audience}</h2>
              <p className="mt-4 leading-7 text-zinc-400">{content.audience}</p>
              <h2 className="mt-10 text-2xl font-semibold">Languages &amp; Learner Notes</h2>
              <p className="mt-4 leading-7 text-zinc-400">{bodyDetails.languageNotes}</p>
              {courseExtraSections[courseKey]?.map((section) => (
                <div key={section.heading} className="mt-10">
                  <h2 className="text-2xl font-semibold">{section.heading}</h2>
                  <ul className="mt-4 space-y-3 text-zinc-400">
                    {section.items.map((item) => (
                      <li key={item} className="leading-7">{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
              <h2 className="mt-10 text-2xl font-semibold">{labels.notFor}</h2>
              <p className="mt-4 leading-7 text-zinc-400">{bodyDetails.notFor}</p>
              <h2 className="mt-10 text-2xl font-semibold">{labels.format}</h2>
              <p className="mt-4 leading-7 text-zinc-400">{bodyDetails.format}</p>
              <p className="mt-4 leading-7 text-zinc-400">{bodyDetails.pacing}</p>
              <h2 className="mt-10 text-2xl font-semibold">{labels.practice}</h2>
              <p className="mt-4 leading-7 text-zinc-400">{practicePlan}</p>
              <h2 className="mt-10 text-2xl font-semibold">{labels.progress}</h2>
              <p className="mt-4 leading-7 text-zinc-400">{progressPlan}</p>
            </article>
          </div>
        </section>

        {bodyDetails.faqs?.length ? (
          <section className="border-t border-zinc-800/70 px-6 py-14 md:px-10">
            <div className="mx-auto max-w-5xl">
              <h2 className="text-2xl font-semibold">{labels.faq}</h2>
              <div className="mt-6 space-y-4">
                {bodyDetails.faqs.map((faq) => (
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
                  {isArabic
                    ? arabicCourseContent[Object.keys(courses).find((key) => courses[key] === related)]?.title ?? related.title
                    : isUrdu
                      ? urduCourseContent[Object.keys(courses).find((key) => courses[key] === related)]?.title ?? related.title
                      : isPashto
                        ? pashtoCourseContent[Object.keys(courses).find((key) => courses[key] === related)]?.title ?? related.title
                        : related.title}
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