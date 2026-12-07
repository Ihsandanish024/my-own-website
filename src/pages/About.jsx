import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import VideosActivitiesSection from "../components/VideosActivitiesSection";
import Seo from "../components/Seo";

const translations = {
  en: {
    nav: {
      home: "Home",
      portfolio: "Portfolio",
      blogs: "Blogs",
      contact: "Contact",
    },
    headerTitle: "About Me",
    HomepageLink:"Home",
    headerSubtitle:
      "A deeper look into my academic journey, expertise, and professional experience in Arabic language teaching, Quran learning, grammar, and literary expression.",
    back: "← Back to Home",
    introLabel: "Introduction",
    introHeading: "Who I am",
    introText: `About Me

Educator & Islamic Scholar

I am **Ihsan Ullah Fareed**, a dedicated educator and Islamic scholar with more than **5 years of teaching experience** in Arabic language and Islamic studies. My mission is to make Arabic and Islamic knowledge accessible, practical, and inspiring for students of all levels.


 Academic Background

 Master's Degree in Arabic Language and Islamic studies
 full command on arabic speaking and writing
 Academic affiliation with Al-Rasheed University, Karachi


 Teaching Experience

 4+ years of teaching Arabic Language
 6+ years of teaching Islamic Studies
 Lecturer and academic mentor at Itqan academy
 Experience teaching students from diverse educational backgrounds


 Arabic Teaching & Quran Education

I specialize in helping students learn spoken Gulf Arabic, Modern Standard Arabic, Arabic grammar, Quran reading, Nazra, and Hifz in a structured and encouraging environment.

 Key Focus Areas

 Spoken Gulf Arabic
 Modern Standard Arabic
 Arabic Grammar
 Qaida and Quran Nazra
 Quran Hifz
 Arabic Poetry
 Arabic Content Writing


 Publications & Authorship


 Literary & Academic Activities

 Poetry presentations at national academic seminars
 Participant in literary events and university conferences
 Contributor to educational and cultural initiatives

 Selected Events

 Punjab University Literary Participation (2024)


 Educational Content Series

Regular creator of educational content, including:

 Hadith of the Day
 Wisdom of the Day
 Expression of the Day
 Proverb of the Day
 Historical Events of the Day

 Areas of Expertise

 Arabic Language Teaching
 Islamic Studies
 Quran Teaching and Hifz
 Arabic Grammar
 Arabic Poetry
 Arabic Content Writing
 Academic Writing


 Teaching Philosophy

Knowledge becomes meaningful when it is understood, practiced, and shared. My goal is to combine authentic scholarship with effective teaching methods to help students achieve both academic excellence and personal growth`,
    educationLabel: "Education",
    educationHeading: "Academic Background",
    education1Title: "Islamic Studies",
    education1Subtitle: "jamiaturrashid karachi",
    education2Title: "Arabic Language and Literature",
    education2Subtitle: "jamiaturrashid karachi",
    skillsLabel: "Skills",
    skillsHeading: "Core Competencies",
    skill1: "Arabic Language Poet",
    skill2: "Arabic Language Teacher",
    skill3: "Quran & Grammar Mentor",
    activitiesLabel: "Activities",
    activitiesHeading: "Professional Engagements",
    activity1: "Academic Conference Participation",
    activity2: "Research Projects",
    activity3: "Community and Educational Programs",
    videosLabel: "Lessons & Activities",
    videosHeading: "Lessons, Speeches & Activities",
    videosIntro:
      "A curated collection of lectures, teachings, and community presentations highlighting faith-based learning, language education, and public speaking.",
    ctaLabel: "Ready to Learn?",
    ctaHeading: "Start Your Arabic Journey",
    ctaText:
      "Connect with me to start personalized Arabic lessons, Quran classes, grammar coaching, poetry guidance, and content writing support.",
    ctaButton: "Get in Touch",
    footerCopyright: "© 2026 Ihsan Ullah Fareed. All rights reserved.",
    languageToggle: "العربية",
    languageLabel: "Switch to Arabic",
  },
  ar: {
    nav: {
      home: "الرئيسية",
      portfolio: "السيرة الذاتية",
      blogs: "المدونة",
      contact: "تواصل",
    },
    headerTitle: "من أنا",
    headerSubtitle:
      "نظرة أعمق على رحلتي الأكاديمية وخبرتي في تدريس اللغة العربية، تعليم القرآن، القواعد، والتعبير الأدبي.",
    back: "← العودة إلى الرئيسية",
    introLabel: "مقدمة",
    introHeading: "من أكون",
    introText: `عنّي

معلم ومفكر إسلامي

أنا **إحسان الله فريد**، معلم متخصص وعالم إسلامي متحمس لأكثر من **5 سنوات من الخبرة التعليمية** في اللغة العربية والدراسات الإسلامية. رسالتي هي جعل المعرفة العربية والإسلامية متاحة، عملية، ومُلهمة للطلاب من جميع المستويات.

المؤهلات الأكاديمية

- ماجستير في اللغة العربية والدراسات الإسلامية
- إتقان كامل في التحدث والكتابة بالعربية
- الانتساب الأكاديمي بجامعة الرشيد، كراتشي

الخبرة التدريسية

- أكثر من 4 سنوات في تدريس اللغة العربية
- أكثر من 6 سنوات في تدريس الدراسات الإسلامية
- محاضر ومرشد أكاديمي في أكاديمية إتقان
- خبرة في تدريس طلاب من خلفيات تعليمية متنوعة

تعليم اللغة العربية والقرآن

أعمل على مساعدة الطلاب على تعلم العربية الخليجية المنطوقة، العربية الفصحى الحديثة، قواعد اللغة العربية، قراءة القرآن، النظم، والحفظ في بيئة منظمة ومشجعة.

المجالات المركزية

- العربية الخليجية المنطوقة
- العربية الفصحى الحديثة
- قواعد اللغة العربية
- القاعدة وقراءة القرآن
- حفظ القرآن
- الشعر العربي
- كتابة المحتوى العربي

المنشورات والتأليف

الأنشطة الأدبية والأكاديمية

- عروض شعرية في الندوات الأكاديمية الوطنية
- مشارك في الفعاليات الأدبية ومؤتمرات الجامعات
- مساهم في المبادرات التعليمية والثقافية

الأحداث المختارة

- مشاركة جامعة البنجاب في الأدب (2024)

سلسلة المحتوى التعليمي

أقوم بإنشاء محتوى تعليمي منتظم، بما في ذلك:

- حديث اليوم
- حكمة اليوم
- تعبير اليوم
- مثل اليوم
- الحدث التاريخي اليوم

مجالات الخبرة

- تدريس اللغة العربية
- الدراسات الإسلامية
- تعليم القرآن والحفظ
- قواعد اللغة العربية
- الشعر العربي
- كتابة المحتوى العربي
- الكتابة الأكاديمية

فلسفة التعليم

تتحول المعرفة إلى معنى عندما تُفهم، وتُمارس، وتُشارك. هدفي هو الجمع بين العلم الأصيل والطرق التعليمية الفعّالة لمساعدة الطلاب على تحقيق التفوق الأكاديمي والنمو الشخصي.`,
    educationLabel: "التعليم",
    educationHeading: "الخلفية الأكاديمية",
    education1Title: "الدراسات الإسلامية",
    education1Subtitle: "جامعة الرشيد - كراتشي",
    education2Title: "اللغة العربية وآدابها",
    education2Subtitle: "جامعة الرشيد - كراتشي",
    skillsLabel: "المهارات",
    skillsHeading: "الكفاءات الأساسية",
    skill1: "شاعر باللغة العربية",
    skill2: "مدرس اللغة العربية",
    skill3: "مرشد القرآن والقواعد",
    activitiesLabel: "الأنشطة",
    activitiesHeading: "الأنشطة المهنية",
    activity1: "مشاركة في المؤتمرات الأكاديمية",
    activity2: "المشاريع البحثية",
    activity3: "البرامج المجتمعية والتعليمية",
    videosLabel: "الدروس والفعاليات",
    videosHeading: "الدروس والخطابات والأنشطة",
    videosIntro:
      "مجموعة مختارة من المحاضرات والدروس والعروض المجتمعية التي تسلط الضوء على التعليم القيم، تعليم اللغة، والخطابة العامة.",
    ctaLabel: "هل أنت مستعد للتعلم؟",
    ctaHeading: "ابدأ رحلتك في اللغة العربية",
    ctaText:
      "تواصل معي لبدء دروس عربية مخصصة، صفوف قرآن، تدريب على القواعد، إرشاد في الشعر، ودعم في كتابة المحتوى.",
    ctaButton: "تواصل الآن",
    footerCopyright: "© 2026 إحسان الله فريد. جميع الحقوق محفوظة.",
    languageToggle: "English",
    languageLabel: "التبديل إلى الإنجليزية",
  },
  ur: {
    nav: {
      home: "صفحۂ اول",
      portfolio: "پورٹ فولیو",
      blogs: "مقالات",
      contact: "رابطہ",
    },
    headerTitle: "تعارف",
    HomepageLink: "اول",
    headerSubtitle:
      "عربی زبان کی تدریس، قرآن کی تعلیم، قواعد اور ادبی اظہار کے متعلق میری علمی زندگی، مہارت اور تدریسی تجربے کا مختصر تعارف۔",
    back: "← واپس",
    introLabel: "تعارف",
    introHeading: "میں کون ہوں",
    introText: `تعلیم و تربیت کے میدان میں **احسان اللہ فرید**، عربی اور اسلامی علوم کے ماہر استاد ہوں۔ مجھے عربی زبان، قرآن، قواعد اور ادبی اظہار کی تدریس کا پانچ سالوں سے زائد تجربہ حاصل ہے۔

تعلیمی پس منظر

- عربی زبان و اسلامیات میں ماسٹرز کی تعلیم
- عربی بولنے اور لکھنے پر مکمل عبور
- جامعہ الرشید، کراچی سے علمی وابستگی

تدریسی تجربہ

- عربی زبان کی چار سالہ تدریس
- اسلامیات کی چھ سالہ تدریس
- اتفاق اکیڈمی میں لیکچرار اور تعلیمی رہنماء
- مختلف تعلیمی پس منظر کے طلبہ کو تدریس کا تجربہ

تدریسی اختصاص

- بول چال کی خلیجی عربی
- عصری فصحی عربی
- عربی قواعد
- قاعدہ، ناظرہ اور حفظِ قرآن
- عربی شاعری
- عربی زبان میں مواد نویسی

تدریس کا نظریہ

علم تبھی جامع اور بامقصد بنتا ہے جب اسے سمجھا، عمل میں لایا اور دوسروں تک منتقل کیا جائے۔ میرا مقصد اصیل علمی تعلیم کو مؤثر تدریسی طریقوں کے ساتھ جوڑنا ہے، تاکہ طلبہ علمی کمال اور شخصی ترقی حاصل کر سکیں۔`,
    educationLabel: "تعلیم",
    educationHeading: "تعلیمی پس منظر",
    education1Title: "اسلامیات",
    education1Subtitle: "جامعۃ الرشید، کراچی",
    education2Title: "عربی زبان و ادب",
    education2Subtitle: "جامعۃ الرشید، کراچی",
    skillsLabel: "مہارتیں",
    skillsHeading: "بنیادی صلاحیتیں",
    skill1: "عربی زبان کا شاعر",
    skill2: "عربی زبان کا استاد",
    skill3: "قرآن اور قواعد کا رہنما",
    activitiesLabel: "سرگرمیاں",
    activitiesHeading: "پیشہ ورانہ مشغولیات",
    activity1: "تعلیمی کانفرنسوں میں شرکت",
    activity2: "تحقیقی منصوبے",
    activity3: "اجتماعی اور تعلیمی پروگرام",
    videosLabel: "اسباب اور سرگرمیاں",
    videosHeading: "اسباق، خطابات اور سرگرمیاں",
    videosIntro:
      "مذہبی تعلیم، زبان کی تدریس اور عوامی خطاب سے متعلق لیکچرز، تدریسی نشستیں اور سماجی پیشکشوں کا منتخب مجموعہ۔",
    ctaLabel: "تعلیم کا آغاز؟",
    ctaHeading: "عربی سیکھنے کا سفر شروع کریں",
    ctaText:
      "ذاتی نوعیت کے عربی اسباق، قرآن کی کلاسز، قواعد کی رہنمائی، شاعری اور مواد نویسی کے لیے رابطہ کریں۔",
    ctaButton: "رابطہ کریں",
    footerCopyright: "© 2026 احسان اللہ فرید۔ جملہ حقوق محفوظ ہیں۔",
    languageToggle: "English",
    languageLabel: "Website language",
  },
  ps: {
    nav: {
      home: "کور",
      portfolio: "پورټ فولیو",
      blogs: "بلاګونه",
      contact: "اړیکه",
    },
    HomepageLink: "کور",
    headerTitle: "زما په اړه",
    headerSubtitle:
      "د عربي ژبې د تدریس، قرآن زده کړې، قواعدو او ادبي بیان په برخه کې زما د علمي سفر، مهارتونو او مسلکي تجربې لنډه کتنه.",
    back: "← بېرته کور ته",
    introLabel: "پېژندنه",
    introHeading: "زه څوک یم",
    introText: `زما په اړه

ښوونکی او اسلامي عالم

زه **احسان الله فرید** یم، یو ژمن ښوونکی او اسلامي عالم چې د عربي ژبې او اسلامي زده کړو په تدریس کې له **پنځو کلونو ډېرې تجربې** لرم. زما موخه دا ده چې عربي او اسلامي پوهه د ټولو کچو زده کوونکو ته اسانه، عملي او الهام‌بښونکې کړم.

زده کړې

- د عربي ژبې او اسلامي زده کړو ماسټري
- په عربي خبرو او لیکلو بشپړ برلاسی
- په کراچۍ کې له جامعة الرشید سره علمي اړیکه

د تدریس تجربه

- د عربي ژبې له څلورو کلونو ډېره تدریسي تجربه
- د اسلامي زده کړو له شپږو کلونو ډېره تدریسي تجربه
- په اتقان اکاډمۍ کې استاد او علمي لارښود
- د بېلابېلو تعلیمي شالیدونو لرونکو زده کوونکو د تدریس تجربه

د عربي ژبې او قرآن زده کړه

زه زده کوونکو سره د خلیجي عربي مکالمې، عصري معیاري عربي، عربي قواعدو، د قرآن لوستلو، ناظرې او حفظ په زده کړه کې په منظم او هڅوونکي چاپېریال کې مرسته کوم.

مهمې برخې

- د خلیجي عربي مکالمه
- عصري معیاري عربي
- عربي قواعد
- قاعده او د قرآن ناظره
- د قرآن حفظ
- عربي شاعري
- په عربي ژبه د منځپانګې لیکل

ادبي او علمي فعالیتونه

- په ملي علمي سیمینارونو کې د شعر وړاندې کول
- په ادبي غونډو او پوهنتوني کنفرانسونو کې ګډون
- په تعلیمي او کلتوري نوښتونو کې ونډه

غوره پروګرامونه

- د پنجاب پوهنتون ادبي پروګرام (۲۰۲۴)

د تعلیمي منځپانګې لړۍ

زه په منظم ډول تعلیمي منځپانګه چمتو کوم، لکه:

- د ورځې حدیث
- د ورځې حکمت
- د ورځې وینا
- د ورځې متل
- د ورځې تاریخي پېښه

د تخصص برخې

- د عربي ژبې تدریس
- اسلامي زده کړې
- د قرآن تدریس او حفظ
- عربي قواعد
- عربي شاعري
- په عربي ژبه د منځپانګې لیکل
- علمي لیکنه

د تدریس فلسفه

پوهه هغه وخت ارزښتمنه کېږي چې درک، عملي او له نورو سره شریکه شي. زما موخه د کره علم او اغېزمنو تدریسي لارو یوځای کول دي، څو زده کوونکي علمي پرمختګ او شخصي وده ترلاسه کړي.`,
    educationLabel: "زده کړې",
    educationHeading: "علمي شالید",
    education1Title: "اسلامي زده کړې",
    education1Subtitle: "جامعة الرشید، کراچۍ",
    education2Title: "عربي ژبه او ادبیات",
    education2Subtitle: "جامعة الرشید، کراچۍ",
    skillsLabel: "مهارتونه",
    skillsHeading: "اصلي وړتیاوې",
    skill1: "عربي شاعر",
    skill2: "د عربي ژبې ښوونکی",
    skill3: "د قرآن او قواعدو لارښود",
    activitiesLabel: "فعالیتونه",
    activitiesHeading: "مسلکي بوختیاوې",
    activity1: "په علمي کنفرانسونو کې ګډون",
    activity2: "څېړنیزې پروژې",
    activity3: "ټولنیز او تعلیمي پروګرامونه",
    videosLabel: "درسونه او فعالیتونه",
    videosHeading: "درسونه، ویناوې او فعالیتونه",
    videosIntro:
      "د ویناوو، درسونو او ټولنیزو پروګرامونو غوره ټولګه چې د دیني زده کړو، ژبې ښوونې او وینا کولو بېلګې وړاندې کوي.",
    ctaLabel: "زده کړې ته چمتو یاست؟",
    ctaHeading: "د عربي ژبې زده کړه پیل کړئ",
    ctaText:
      "د عربي ژبې د شخصي درسونو، قرآن، قواعدو، شعر او لیکنې د لارښوونې لپاره راسره اړیکه ونیسئ.",
    ctaButton: "اړیکه ونیسئ",
    footerCopyright: "© 2026 احسان الله فرید. ټول حقونه خوندي دي.",
    languageToggle: "English",
    languageLabel: "د وېبپاڼې ژبه",
  },
};

const About = () => {
  const { language, setLanguage } = useLanguage();
  const isArabic = language === "ar";
  const isUrdu = language === "ur";
  const isPashto = language === "ps";
  const isRtl = isArabic || isUrdu || isPashto;
  const t = translations[language];
  const sectionAlign = isRtl ? "text-right" : "text-left";
  const layoutDirection = isRtl ? "sm:flex-row-reverse" : "sm:flex-row";
  const tileTextAlign = isRtl ? "text-right" : "text-left";

  return (
    <div dir={isRtl ? "rtl" : "ltr"} lang={language} className={`min-h-screen overflow-x-hidden bg-zinc-950 text-zinc-100 ${isUrdu || isPashto ? "urdu-content" : ""}`}>
      <Seo
        title="About Ihsan Ullah Fareed | Arabic and Quran Teacher"
        description="Learn about Ihsan Ullah Fareed's teaching experience, education, and work in Arabic language, Quran learning, grammar, and literary expression."
        path="/about"
      />
      <header className="sticky top-0 z-40 border-b border-zinc-800/60 bg-zinc-950/95 backdrop-blur-none md:bg-zinc-950/90 md:backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 md:px-10">
          <Link to="/" className="inline-flex items-center gap-3 text-xl font-semibold tracking-tight text-white">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-amber-400/10 text-amber-300 shadow-sm shadow-amber-400/10">
              {t.HomepageLink}
            </span>
            {/* {t.headerTitle} */}
          </Link>

          <div className="flex items-center gap-4">
            <nav className="hidden items-center gap-8 md:flex">
              <Link to="/" className="text-sm text-zinc-300 transition hover:text-white">{t.nav.home}</Link>
              <Link to="/portfolio" className="text-sm text-zinc-300 transition hover:text-white">{t.nav.portfolio}</Link>
              <Link to="/blogs" className="text-sm text-zinc-300 transition hover:text-white">{t.nav.blogs}</Link>
              <Link to="/contact" className="text-sm text-zinc-300 transition hover:text-white">{t.nav.contact}</Link>
            </nav>
            <select
              value={language}
              onChange={(event) => setLanguage(event.target.value)}
              aria-label={t.languageLabel}
              className="rounded-full border border-zinc-700 bg-zinc-900/80 px-3 py-2 text-sm font-semibold text-zinc-100 transition hover:border-amber-300"
            >
              <option value="en">English</option>
              <option value="ar">العربية</option>
              <option value="ur">اردو</option>
              <option value="ps">پښتو</option>
            </select>
          </div>
        </div>
      </header>

      <main>
        <section className="relative px-6 pt-12 pb-16 md:px-10 lg:pb-20">
          <div className="pointer-events-none absolute inset-x-0 top-0 hidden h-80 bg-linear-to-b from-amber-500/10 to-transparent blur-3xl md:block" />
          <div className="mx-auto max-w-7xl relative z-10">
            <Link
              to="/"
              className={`inline-flex items-center text-sm text-zinc-400 hover:text-amber-300 transition ${sectionAlign}`}
            >
              {t.back}
            </Link>

            <div className={`mt-8 flex flex-col items-start gap-6 ${layoutDirection} sm:items-center`}>
              <img
                src="/WhatsApp%20Image%202026-02-01%20at%209.09.28%20AM.jpeg"
                alt="Ihsan Ullah Fareed"
                width="128"
                height="128"
                loading="lazy"
                decoding="async"
                className="h-28 w-28 rounded-full border border-amber-400/20 object-cover shadow-xl shadow-black/20 sm:h-32 sm:w-32"
              />
              <h1 className={`text-5xl md:text-6xl font-semibold tracking-tight text-zinc-100 ${sectionAlign}`}>
                {t.headerTitle}
              </h1>
            </div>

            <p className={`text-zinc-400 mt-6 max-w-2xl text-base leading-8 ${sectionAlign}`}>
              {t.headerSubtitle}
            </p>
          </div>
        </section>

        <section className="px-6 py-16 md:px-10 lg:px-12 border-t border-zinc-800/70">
          <div className="mx-auto max-w-7xl">
            <div className="mb-20">
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-amber-300/80 mb-10">{t.introLabel}</p>
              <div className="p-10 rounded-3xl border border-zinc-800 bg-zinc-900/90 shadow-lg shadow-black/20 backdrop-blur-none md:bg-zinc-900/80 md:backdrop-blur-xl md:shadow-2xl">
                <h2 className={`text-3xl font-semibold mb-6 text-zinc-100 ${sectionAlign}`}>{t.introHeading}</h2>
                <p className={`text-zinc-400 leading-8 whitespace-pre-line ${sectionAlign}`}>
                  {t.introText}
                </p>
              </div>
            </div>

            <div className="mb-20">
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-amber-300/80 mb-10">{t.educationLabel}</p>
              <h2 className={`text-3xl font-semibold mb-10 text-zinc-100 ${sectionAlign}`}>{t.educationHeading}</h2>

              <div className="grid md:grid-cols-2 gap-8">
                <div className={`rounded-3xl border border-zinc-800 bg-zinc-900/90 p-8 shadow-md shadow-black/10 text-zinc-200 backdrop-blur-none transition-none md:bg-zinc-900/80 md:backdrop-blur-xl md:shadow-xl md:transition-transform md:duration-300 md:hover:-translate-y-1 ${tileTextAlign}`}>
                  <h3 className="text-xl font-semibold mb-3 text-zinc-100">{t.education1Title}</h3>
                  <p className="text-zinc-400">{t.education1Subtitle}</p>
                </div>

                <div className={`rounded-3xl border border-zinc-800 bg-zinc-900/90 p-8 shadow-md shadow-black/10 text-zinc-200 backdrop-blur-none transition-none md:bg-zinc-900/80 md:backdrop-blur-xl md:shadow-xl md:transition-transform md:duration-300 md:hover:-translate-y-1 ${tileTextAlign}`}>
                  <h3 className="text-xl font-semibold mb-3 text-zinc-100">{t.education2Title}</h3>
                  <p className="text-zinc-400">{t.education2Subtitle}</p>
                </div>
              </div>
            </div>

            <div className="mb-20">
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-amber-300/80 mb-10">{t.skillsLabel}</p>
              <h2 className={`text-3xl font-semibold mb-10 text-zinc-100 ${sectionAlign}`}>{t.skillsHeading}</h2>

              <div className="grid md:grid-cols-3 gap-6">
                <div className="rounded-3xl border border-zinc-800 bg-zinc-900/90 p-6 shadow-md shadow-black/10 text-zinc-200 backdrop-blur-none transition-none md:bg-zinc-900/80 md:backdrop-blur-xl md:shadow-lg md:transition-transform md:duration-300 md:hover:-translate-y-1">
                  {t.skill1}
                </div>

                <div className="rounded-3xl border border-zinc-800 bg-zinc-900/90 p-6 shadow-md shadow-black/10 text-zinc-200 backdrop-blur-none transition-none md:bg-zinc-900/80 md:backdrop-blur-xl md:shadow-lg md:transition-transform md:duration-300 md:hover:-translate-y-1">
                  {t.skill2}
                </div>

                <div className="rounded-3xl border border-zinc-800 bg-zinc-900/90 p-6 shadow-md shadow-black/10 text-zinc-200 backdrop-blur-none transition-none md:bg-zinc-900/80 md:backdrop-blur-xl md:shadow-lg md:transition-transform md:duration-300 md:hover:-translate-y-1">
                  {t.skill3}
                </div>
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-amber-300/80 mb-10">{t.activitiesLabel}</p>
              <h2 className={`text-3xl font-semibold mb-10 text-zinc-100 ${sectionAlign}`}>{t.activitiesHeading}</h2>

              <div className="space-y-6">
                <div className={`rounded-3xl border border-zinc-800 bg-zinc-900/90 p-8 shadow-md shadow-black/10 text-zinc-200 backdrop-blur-none transition-none md:bg-zinc-900/80 md:backdrop-blur-xl md:shadow-xl md:transition-transform md:duration-300 md:hover:-translate-y-1 ${tileTextAlign}`}>
                  {t.activity1}
                </div>

                <div className={`rounded-3xl border border-zinc-800 bg-zinc-900/90 p-8 shadow-md shadow-black/10 text-zinc-200 backdrop-blur-none transition-none md:bg-zinc-900/80 md:backdrop-blur-xl md:shadow-xl md:transition-transform md:duration-300 md:hover:-translate-y-1 ${tileTextAlign}`}>
                  {t.activity2}
                </div>

                <div className={`rounded-3xl border border-zinc-800 bg-zinc-900/90 p-8 shadow-md shadow-black/10 text-zinc-200 backdrop-blur-none transition-none md:bg-zinc-900/80 md:backdrop-blur-xl md:shadow-xl md:transition-transform md:duration-300 md:hover:-translate-y-1 ${tileTextAlign}`}>
                  {t.activity3}
                </div>
              </div>
            </div>
          </div>
        </section>

        <VideosActivitiesSection isArabic={isRtl} t={t} />

        <section className="border-t border-zinc-800/70 px-6 py-16 md:px-10 lg:px-12">
          <div className="mx-auto max-w-7xl rounded-4xl border border-zinc-800 bg-linear-to-br from-zinc-900/80 via-zinc-900/50 to-zinc-900/80 p-12 shadow-2xl shadow-black/20">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-amber-300/80">{t.ctaLabel}</p>
              <h2 className={`mt-4 text-3xl font-semibold text-zinc-100 sm:text-4xl ${sectionAlign}`}>{t.ctaHeading}</h2>
              <p className={`mt-6 text-base leading-8 text-zinc-400 ${sectionAlign}`}>
                {t.ctaText}
              </p>
              <Link
                to="/contact"
                className={`mt-8 inline-flex items-center rounded-full bg-amber-400 px-6 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-amber-300 ${isRtl ? "flex-row-reverse" : ""}`}
              >
                {t.ctaButton}
                <ChevronRight className={`${isRtl ? "mr-2" : "ml-2"} h-4 w-4`} />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-zinc-800/70 px-6 py-8 md:px-10 lg:px-12">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <p className={`text-sm text-zinc-400 ${sectionAlign}`}>{t.footerCopyright}</p>
          <div className="flex flex-wrap gap-4 text-sm text-zinc-300">
            <Link to="/" className="transition hover:text-white">{t.nav.home}</Link>
            <Link to="/portfolio" className="transition hover:text-white">{t.nav.portfolio}</Link>
            <Link to="/blogs" className="transition hover:text-white">{t.nav.blogs}</Link>
            <Link to="/contact" className="transition hover:text-white">{t.nav.contact}</Link>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default About;
