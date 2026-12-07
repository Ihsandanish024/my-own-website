import { useState } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import {
  Menu,
  X,
  Sparkles,
  BookOpen,
  Feather,
  Linkedin,
  Facebook,
  ChevronRight,
} from "lucide-react";
import ThemeToggle from "../components/ThemeToggle";
import Seo from "../components/Seo";
import { courses } from "./CoursePage";

const courseHubs = ["arabic", "quran", "islamicStudies", "english", "urdu", "pashto"].map((key) => courses[key]);
const urduCourseLabels = {
  "/arabic-courses": {
    title: "عربی زبان کے کورسز",
    description: "بول چال کی خلیجی عربی، فصحی عربی، قواعد، شاعری اور تحریر کے منظم اسباق۔",
  },
  "/quran-reading-memorization-course": {
    title: "قرآن کی تعلیم",
    description: "قاعدہ، ناظرہ، تجوید اور حفظِ قرآن کی باقاعدہ رہنمائی۔",
  },
  "/islamic-studies": {
    title: "اسلامی علوم",
    description: "حدیث، فقہ، نکاح کی رہنمائی اور بنیادی اسلامی علوم کا مطالعہ۔",
  },
  "/english-courses": {
    title: "انگریزی کورسز",
    description: "بول چال، قواعد اور مؤثر انگریزی تحریر کی منظم تعلیم۔",
  },
  "/urdu-courses": {
    title: "اردو کورسز",
    description: "اردو زبان، قواعد اور شاعری کے آسان اور منظم اسباق۔",
  },
  "/pashto-courses": {
    title: "پښتو کورسونه",
    description: "د پښتو ژبې، لوستلو، خبرې کولو، قواعدو او شاعري منظم درسونه.",
  },
};

const pashtoCourseLabels = {
  "/arabic-courses": { title: "د عربي ژبې کورسونه", description: "د خلیجي عربي، معیاري عربي، قواعدو، شعر او لیکلو منظم درسونه." },
  "/quran-reading-memorization-course": { title: "د قرآن تعلیم", description: "د قواعدې، ناظرې، تجوید او حفظ منظم لارښوونه." },
  "/islamic-studies": { title: "اسلامي زده کړې", description: "د حدیث، فقې او اساسي اسلامي علومو مطالعه." },
  "/english-courses": { title: "د انګلیسي ژبې کورسونه", description: "د خبرو کولو، قواعدو او مؤثر انګلیسي لیکنې منظم آموزش." },
  "/urdu-courses": { title: "د اردو ژبې کورسونه", description: "د اردو ژبې، قواعدو او شعر آسان او منظم درسونه." },
  "/pashto-courses": { title: "د پښتو ژبې کورسونه", description: "د پښتو ژبې، لوستلو، خبرو کولو، شعر او لیکنې منظم درسونه." },
};

const translations = {
  en: {
    navItems: [
      { label: "Home", to: "/" },
      { label: "Portfolio", to: "/portfolio" },
      { label: "Blogs", to: "/blogs" },
      { label: "About", to: "/about" },
      { label: "Contact", to: "/contact" },
    ],
    admin: "Admin Login",
    hero: {
      roleTag: "Arabic Teacher · Quran · Grammar Mentor",
      heading: "Arabic teaching is my core service and the heart of everything I do.",
      description:
        "I teach spoken Gulf Arabic, Modern Standard Arabic, Arabic grammar, Quran with Nazra and Hifz, Arabic poetry, and Arabic content writing for students of all ages.",
      buttons: {
        portfolio: "Explore Portfolio",
        blogs: "Read Blogs",
        contact: "Contact Me",
      },
    },
    featured: {
      sectionLabel: "Featured Learning Areas",
      cards: [
        {
          title: "Spoken Gulf Arabic",
          description: "Daily conversation skills for confident communication.",
        },
        {
          title: "Modern Standard Arabic",
          description: "Reading, speaking, grammar, and clear expression.",
        },
      ],
      whyTitle: "Why learners choose me",
      whyDescription:
        "I focus on Arabic teaching for all ages, combining Quran reading and memorization, grammar, poetry, and content writing in a practical and inspiring learning experience.",
    },
    about: {
      label: "About",
      heading: "A teacher of Arabic language, Quran, grammar, and literary expression.",
      description:
        "With years of teaching experience, I help students grow in spoken Arabic, Modern Standard Arabic, grammar, Quran recitation, poetry, and Arabic writing with clarity and confidence.",
      cards: [
        {
          title: "Spoken Gulf Arabic",
          description:
            "Practical lessons for everyday conversation, pronunciation, and fluency.",
        },
        {
          title: "Modern Standard Arabic & Grammar",
          description:
            "Structured learning for reading, writing, and mastering essential grammar rules.",
        },
        {
          title: "Quran, Poetry & Writing",
          description:
            "Qaida, Nazra, Hifz, Arabic poetry, and content writing for learners of all ages.",
        },
      ],
    },
    services: {
      label: "Services",
      heading: "What I offer",
      description:
        "My core work is Arabic teaching, Quran study, grammar, poetry, and Arabic content writing for students of every age.",
    },
    portfolio: {
      label: "Featured Portfolio",
      heading: "Selected learning areas",
      button: "View Portfolio",
      featuredTag: "Featured",
      details: "View project",
    },
    blogs: {
      label: "Latest Blogs",
      heading: "Recent articles",
      button: "Explore blogs",
      readMore: "Read article",
    },
    testimonials: {
      label: "Testimonials",
      heading: "Trusted by learners and families.",
      description:
        "Feedback from students who experienced Arabic teaching, Quran learning, grammar coaching, and poetry guidance.",
    },
    contact: {
      label: "Contact",
      heading: "Start your Arabic journey with confidence.",
      description:
        "Reach out by email or connect through social channels for a tailored lesson plan.",
      emailLabel: "Email",
      socialLabel: "Social",
      connectTitle: "Let’s connect",
      connectDescription:
        "Send a message for Arabic lessons, Quran classes, grammar support, poetry guidance, or content writing and receive detailed guidance within one business day.",
      messageButton: "Message me",
    },
    footer: {
      copyright: "© 2026 Ihsan Ullah Fareed. All rights reserved.",
      links: ["Home", "Portfolio", "Blogs", "About", "Contact"],
    },
    languageButton: "العربیة",
  },
  ar: {
    navItems: [
      { label: "الصفحة الرئيسية", to: "/" },
      { label: "السیرة الذاتیة", to: "/portfolio" },
      { label: "المدونات", to: "/blogs" },
      { label: "من أنا", to: "/about" },
      { label: "تواصل", to: "/contact" },
    ],
    admin: "تسجيل دخول الإدارة",
    hero: {
      roleTag: "مدرس عربي · قرآن · قواعد",
      heading: "تدريس اللغة العربية هو خدمتي الأساسية وقلب ما أقدمه.",
      description:
        "أدرس العربية الخليجية المنطوقة، العربية الفصحى الحديثة، القواعد النحوية، القرآن مع الناظر والحفظ، الشعر العربي، وكتابة المحتوى العربي لطلاب من جميع الأعمار.",
      buttons: {
        portfolio: "استعرض الأعمال",
        blogs: "قراءة المدونات",
        contact: "تواصل معي",
      },
    },
    featured: {
      sectionLabel: "مجالات التعلم المميزة",
      cards: [
        {
          title: "العربية الخليجية المنطوقة",
          description: "مهارات المحادثة اليومية للتواصل بثقة.",
        },
        {
          title: "العربية الفصحى الحديثة",
          description: "القراءة، التحدث، القواعد، والتعبير الواضح.",
        },
      ],
      whyTitle: "لماذا يختارني المتعلمون",
      whyDescription:
        "أركز على تدريس اللغة العربية لجميع الأعمار، مع تعليم القرآن بالحفظ والنظر، والقواعد، والشعر، وكتابة المحتوى في تجربة عملية ومشجعة.",
    },
    about: {
      label: "من أنا",
      heading: "مدرس اللغة العربية، القرآن، القواعد، والتعبير الأدبي.",
      description:
        "بخبرة في التعليم، أساعد الطلاب على النمو في المحادثة العربية، العربية الفصحى الحديثة، القواعد، قراءات القرآن، الشعر، والكتابة العربية بثقة ووضوح.",
      cards: [
        {
          title: "العربية الخليجية المنطوقة",
          description:
            "دروس عملية للمحادثة اليومية والنطق والطلاقة.",
        },
        {
          title: "العربية الفصحى الحديثة والقواعد",
          description:
            "تعلم منظم للقراءة والكتابة وإتقان قواعد اللغة الأساسية.",
        },
        {
          title: "القرآن، الشعر، والكتابة",
          description:
            "القيادة، الناظر، الحفظ، الشعر العربي، وكتابة المحتوى للمتعلمين من جميع الأعمار.",
        },
      ],
    },
    services: {
      label: "الخدمات",
      heading: "ما أقدمه",
      description:
        "عملنا الأساسي هو تدريس اللغة العربية، تعليم القرآن، القواعد، الشعر، وكتابة المحتوى العربي لطلاب من جميع الأعمار.",
    },
    portfolio: {
      label: "أعمال مختارة",
      heading: "مجالات التعلم المختارة",
      button: "عرض المحفظة",
      featuredTag: "مميز",
      details: "عرض العمل",
    },
    blogs: {
      label: "أحدث المقالات",
      heading: "مقالات حديثة",
      button: "استكشف المدونات",
      readMore: "اقرأ المقال",
    },
    testimonials: {
      label: "آراء العملاء",
      heading: "يثق بي الطلاب والعائلات.",
      description:
        "آراء من جربوا تدريس اللغة العربية، تعليم القرآن، القواعد، وإرشاد الشعر.",
    },
    contact: {
      label: "تواصل",
      heading: "ابدأ رحلتك في اللغة العربية بثقة.",
      description:
        "تواصل عبر البريد الإلكتروني أو وسائل التواصل للحصول على خطة دروس مخصصة.",
      emailLabel: "البريد الإلكتروني",
      socialLabel: "التواصل",
      connectTitle: "هيا نتواصل",
      connectDescription:
        "أرسل رسالة للدروس العربية، صفوف القرآن، دعم القواعد، إرشاد الشعر، أو كتابة المحتوى، وسأرسل لك توجيهات مفصلة خلال يوم عمل واحد.",
      messageButton: "أرسل رسالة",
    },
    footer: {
      copyright: "© 2026 أكاديمية عبيد. جميع الحقوق محفوظة.",
      links: ["الرئيسية", "المحفظة", "المدونات", "من أنا", "تواصل"],
    },
    languageButton: "English",
  },
  ur: {
    navItems: [
      { label: "صفحۂ اول", to: "/" },
      { label: "پورٹ فولیو", to: "/portfolio" },
      { label: "مقالات", to: "/blogs" },
      { label: "تعارف", to: "/about" },
      { label: "رابطہ", to: "/contact" },
    ],
    admin: "ایڈمن لاگ ان",
    hero: {
      roleTag: "عربی زبان کے استاد · قرآن · قواعد کی رہنمائی",
      heading: "عربی زبان کی تدریس میری بنیادی خدمت اور میرے تمام کام کا مرکز ہے۔",
      description:
        "میں تمام عمر کے طلبہ و طالبات کو بول چال کی خلیجی عربی، عصری فصحی عربی، عربی گرائمر، تجوید کے ساتھ ناظرہ اور حفظِ قرآن، عربی شاعری اور عربی تحریر سکھاتا ہوں۔",
      buttons: {
        portfolio: "پورٹ فولیو دیکھیں",
        blogs: "مقالات پڑھیں",
        contact: "رابطہ کریں",
      },
    },
    featured: {
      sectionLabel: "اہم شعبۂ تعلم",
      cards: [
        {
          title: "بول چال کی خلیجی عربی",
          description: "روزمرہ بات چیت میں اعتماد اور روانی کے لیے عملی اسباق۔",
        },
        {
          title: "عصری فصحی عربی",
          description: "قرأت، مکالمہ، قواعد اور واضح اظہار کی تربیت۔",
        },
      ],
      whyTitle: "سیکھنے والے میری رہنمائی کیوں پسند کرتے ہیں",
      whyDescription:
        "میں تمام عمر کے طلبہ کے لیے عربی تعلیم کو عملی اور متاثرکن تجربے کے طور پر پیش کرتا ہوں۔ اس میں قرآن پڑھنا، حفظ کرنا، قواعد، شاعری اور عربی تحریر شامل ہیں۔",
    },
    about: {
      label: "تعارف",
      heading: "عربی زبان، قرآن، قواعد اور ادبی اظہار کا استاد",
      description:
        "سالہا سال کے تدریسی تجربے کی مدد سے میں طلبہ کو بول چال کی عربی، فصحی عربی، قواعد، قرآن کی تجوید، شاعری اور عربی تحریر میں واضح انداز سے ترقی میں مدد دیتا ہوں۔",
      cards: [
        {
          title: "بول چال کی خلیجی عربی",
          description: "روزمرہ مکالمہ، صحیح تلفظ اور روانی کے لیے عملی اسباق۔",
        },
        {
          title: "عصری فصحی عربی اور قواعد",
          description: "قرأت، تحریر اور بنیادی قواعد کو سمجھنے کے لیے منظم تعلیم۔",
        },
        {
          title: "قرآن، شاعری اور تحریر",
          description: "قاعدہ، ناظرہ، حفظ، عربی شاعری اور ہر عمر کے سیکھنے والوں کے لیے تحریری رہنمائی۔",
        },
      ],
    },
    services: {
      label: "خدمات",
      heading: "میں کیا فراہم کرتا ہوں",
      description:
        "میرا بنیادی کام ہر عمر کے طلبہ کے لیے عربی تدریس، قرآن کی تعلیم، قواعد، شاعری اور عربی تحریر ہے۔",
    },
    portfolio: {
      label: "منتخب پورٹ فولیو",
      heading: "منتخب شعبۂ تعلم",
      button: "پورٹ فولیو دیکھیں",
      featuredTag: "نمایاں",
      details: "کام دیکھیں",
    },
    blogs: {
      label: "تازہ ترین مقالات",
      heading: "حالیہ مضامین",
      button: "مقالات دیکھیں",
      readMore: "مضمون پڑھیں",
    },
    contact: {
      label: "رابطہ",
      heading: "اعتماد کے ساتھ عربی سیکھنے کا آغاز کریں",
      description:
        "ذاتی نصابی منصوبے کے لیے ای میل یا سوشل چینلز کے ذریعے رابطہ کریں۔",
      emailLabel: "ای میل",
      socialLabel: "سوشل میڈیا",
      connectTitle: "آئیے رابطے میں رہیں",
      connectDescription:
        "عربی اسباق، قرآن کی تعلیم، قواعد کی مدد، شاعری یا تحریری رہنمائی کے لیے پیغام بھیجیں۔ تفصیلی جواب ایک کاروباری دن کے اندر دیا جائے گا۔",
      messageButton: "پیغام بھیجیں",
    },
    footer: {
      copyright: "© 2026 احسان اللہ فرید۔ جملہ حقوق محفوظ ہیں۔",
      links: ["صفحۂ اول", "پورٹ فولیو", "مقالات", "تعارف", "رابطہ"],
    },
    languageButton: "English",
  },
  ps: {
    navItems: [
      { label: "کور", to: "/" },
      { label: "پورټ فولیو", to: "/portfolio" },
      { label: "بلاګونه", to: "/blogs" },
      { label: "زموږ په اړه", to: "/about" },
      { label: "اړیکه", to: "/contact" },
    ],
    admin: "د مدیر ننوتل",
    hero: {
      roleTag: "د عربي ژبې استاد · قرآن · د ژبپوهنې لارښود",
      heading: "د عربي ژبې تدریس زما اصلی خدمت او زما د ټول کار قلب دی.",
      description:
        "زه د ټولو عمرونو زده کوونکو ته د خلیجي عربي ژبې خبرې، عصري معیاري عربي، عربي قواعد، د تجوید سره قرائت او حفظ، عربي شعر او عربي متن لیکل ښووم.",
      buttons: {
        portfolio: "پورټ فولیو وګورئ",
        blogs: "بلاګونه ولولئ",
        contact: "اړیکه ونیسئ",
      },
    },
    featured: {
      sectionLabel: "مهمې زده کړې",
      cards: [
        { title: "د خلیجي عربي ژبې خبرې", description: "د لوړ اعتماد او رواني لپاره ورځني مکالمې." },
        { title: "عصري معیاري عربي", description: "لوستل، خبرې کول، قواعد او روښانه بیان." },
      ],
      whyTitle: "ولې زده کوونکي زه انتخاب کوم",
      whyDescription:
        "زه د ټولو عمرونو زده کوونکو لپاره عملي او الهامي زده کړې وړاندې کوم، چې پکې قرائت، حفظ، قواعد، شعر او لیکنه شامل دي.",
    },
    about: {
      label: "زموږ په اړه",
      heading: "د عربي ژبې، قرآن، قواعد او ادبي بیان ښوونکی",
      description:
        "د کلونو زده کړې تجربه سره، زه زده کوونکو ته په عربي ژبې، قرائت، حفظ، قواعد، شعر او لیکنه کې واضح او بااعتماد پرمختګ کې مرسته کوم.",
      cards: [
        { title: "د خلیجي عربي ژبې خبرې", description: "د ورځنیو مکالمو، تلفظ او رواني عملي درسونه." },
        { title: "معیاري عربي او قواعد", description: "د لوستلو، لیکلو او قواعدو منظم زده کړه." },
        { title: "قرآن، شعر او لیکنه", description: "د قواعدې، ناظرې، حفظ، شعر او متن لیکلو لارښوونه." },
      ],
    },
    services: {
      label: "خدمات",
      heading: "زه څه وړاندې کوم",
      description: "زما اصلي کار د ټولو عمرونو زده کوونکو لپاره عربي تدریس، قرآن، قواعد، شعر او عربي متن لیکنه دی.",
    },
    portfolio: {
      label: "منتخب پورټ فولیو",
      heading: "منتخبې زده کړې",
      button: "پورټ فولیو وګورئ",
      featuredTag: "مهم",
      details: "د کار بېلګه وګورئ",
    },
    blogs: {
      label: "وروستي بلاګونه",
      heading: "وروستي مقالې",
      button: "بلاګونه وګورئ",
      readMore: "مقاله ولولئ",
    },
    contact: {
      label: "اړیکه",
      heading: "عربي ژبې زده کړه په اعتماد سره پیل کړئ",
      description: "د شخصي زده کړو پلان لپاره زما سره ایمیل یا ټولنیزو شبکه ګانو له لارې اړیکه ونیسئ.",
      emailLabel: "ایمیل",
      socialLabel: "ټولنیزې شبکې",
      connectTitle: "راځئ چې اړیکه ونهیسو",
      connectDescription: "د عربي درسونو، قرآن، قواعدو، شعر یا متن لیکلو په اړه پیغام واستوئ.",
      messageButton: "پیغام واستوئ",
    },
    footer: {
      copyright: "© 2026 احسان الله فرید. ټول حقونه خوندي دي.",
      links: ["کور", "پورټ فولیو", "بلاګونه", "زموږ په اړه", "اړیکه"],
    },
    languageButton: "English",
  },
};

const services = [
  {
    title: {
      en: "Spoken Gulf Arabic",
      ar: "العربية الخليجية المنطوقة",
      ur: "بول چال کی خلیجی عربی",
      ps: "د خلیجي عربي ژبې خبرې",
    },
    description: {
      en: "Everyday speaking practice for confidence, fluency, and real communication.",
      ar: "تمارين يومية في المحادثة لبناء الثقة والطلاقة والتواصل الواقعي.",
      ur: "اعتماد، روانی اور حقیقی بات چیت کے لیے روزمرہ مکالمے کی مشق۔",
      ps: "د اعتماد، روانۍ او واقعې خبرې لپاره ورځني مکالمې.",
    },
    icon: BookOpen,
  },
  {
    title: {
      en: "Modern Standard Arabic",
      ar: "العربية الفصحى الحديثة",
      ur: "عصری فصحی عربی",
      ps: "عصري معیاري عربي",
    },
    description: {
      en: "Reading, writing, speaking, and grammar skills for clear expression.",
      ar: "مهارات القراءة والكتابة والتحدث والقواعد للتعبير الواضح.",
      ur: "واضح اظہار کے لیے قرأت، تحریر، گفتگو اور قواعد کی مہارت۔",
      ps: "د روښانه بیان لپاره لوستل، لیکنه، خبرې او قواعد.",
    },
    icon: Sparkles,
  },
  {
    title: {
      en: "Arabic Grammar",
      ar: "القواعد العربية",
      ur: "عربی قواعد",
      ps: "عربي قواعد",
    },
    description: {
      en: "Step-by-step guidance in sentence structure, rules, and accuracy.",
      ar: "شرح تدريجي في تركيب الجمل والقواعد والدقة اللغوية.",
      ur: "جملوں کی ساخت، قواعد اور درستگی کے لیے مرحلہ وار رہنمائی۔",
      ps: "د جملو جوړښت، قواعدو او دقیقې لپاره مرحله وار لارښوونه.",
    },
    icon: Sparkles,
  },
  {
    title: {
      en: "Qaida & Quran",
      ar: "القيادة والقرآن",
      ur: "قاعدہ اور قرآن",
      ps: "قاعده او قرآن",
    },
    description: {
      en: "Qaida, Nazra, and Hifz for confident Quran reading and memorization.",
      ar: "القيادة، الناظر، والحفظ لتعلم القرآن بثقة ومعرفة.",
      ur: "اعتماد کے ساتھ قرآن کی قرأت اور حفظ کے لیے قاعدہ، ناظرہ اور حفظ۔",
      ps: "د اعتماد سره د قرآن لوستل او حفظ لپاره قاعده، ناظره او حفظ.",
    },
    icon: BookOpen,
  },
  {
    title: {
      en: "Arabic Poetry",
      ar: "الشعر العربي",
      ur: "عربی شاعری",
      ps: "عربي شعر",
    },
    description: {
      en: "Creative guidance in Arabic poetry and literary expression.",
      ar: "إرشاد إبداعي في الشعر العربي والتعبير الأدبي.",
      ur: "عربی شاعری اور ادبی اظہار کے لیے تخلیقی رہنمائی۔",
      ps: "د عربي شعر او ادبي بیان تخلیقي لارښوونه.",
    },
    icon: Feather,
  },
  {
    title: {
      en: "Arabic Content Writing",
      ar: "كتابة المحتوى العربي",
      ur: "عربی مواد نویسی",
      ps: "د عربي متن لیکنه",
    },
    description: {
      en: "Writing for students of all ages, from simple paragraphs to meaningful Arabic content.",
      ar: "كتابة مناسبة للطلاب من جميع الأعمار، من الفقرات البسيطة إلى المحتوى العربي المعني.",
      ur: "ہر عمر کے طلبہ کے لیے سادہ پیراگراف سے لے کر بامعنی عربی مواد کی تحریر۔",
      ps: "د ټولو عمرونو زده کوونکو لپاره ساده پراګرافو څخه تر معنی دار عربي متن پورې.",
    },
    icon: Sparkles,
  },
];

const portfolioItems = [
  {
    title: {
      en: "Arabic Language Foundation",
      ar: "أساسيات اللغة العربية",
      ur: "عربی زبان کی بنیاد",
      ps: "د عربي ژبې بنسټ",
    },
    description: {
      en: "A complete path for spoken Gulf Arabic, Modern Standard Arabic, and grammar development.",
      ar: "مسار كامل للعربية الخليجية المنطوقة، العربية الفصحى الحديثة، وتطوير القواعد.",
      ur: "بول چال کی خلیجی عربی، عصری فصحی عربی اور قواعد کی ترقی کا مکمل راستہ۔",
      ps: "د خلیجي عربي، معیاري عربي او قواعدو لپاره بشپړ زده کړې لار.",
    },
  },
  {
    title: {
      en: "Quran Learning Path",
      ar: "مسار تعلم القرآن",
      ur: "قرآن کے سیکھنے کا راستہ",
      ps: "د قرآن زده کړې لار",
    },
    description: {
      en: "Focused learning for Qaida, Nazra, and Hifz with clear understanding and consistency.",
      ar: "تعليم موجه للقيادة، الناظر، والحفظ مع فهم واضح وثبات في الأداء.",
      ur: "واضح فہم اور مسلسل مشق کے ساتھ قاعدہ، ناظرہ اور حفظ کی مرکزیت۔",
      ps: "د روښانه فهم او دوامداره تمرین سره د قاعدې، ناظرې او حفظ تمرکز.",
    },
  },
  {
    title: {
      en: "Poetry & Writing Mentorship",
      ar: "إرشاد الشعر والكتابة",
      ur: "شاعری اور تحریری رہنمائی",
      ps: "د شعر او لیکنې لارښوونه",
    },
    description: {
      en: "Creative guidance for Arabic poetry, writing, and expressive content creation.",
      ar: "إرشاد إبداعي للشعر العربي، الكتابة، وصياغة المحتوى التعبيري.",
      ur: "عربی شاعری، تحریر اور مؤثر مواد کی تخلیق کے لیے تخلیقی رہنمائی۔",
      ps: "د عربي شعر، لیکنې او مؤثر متن تخلیق لپاره تخلیقي لارښوونه.",
    },
  },
];

const blogPreviews = [
  {
    title: {
      en: "How to Learn Spoken Gulf Arabic",
      ar: "كيف تتعلم العربية الخليجية المنطوقة",
      ur: "بول چال کی خلیجی عربی کیسے سیکھیں",
      ps: "د خلیجي عربي ژبې خبرې څنګه زده کړو",
    },
    excerpt: {
      en: "A practical path to speaking clearly, confidently, and naturally in everyday Arabic.",
      ar: "مسار عملي للتحدث بوضوح وثقة وطبيعية في العربية اليومية.",
      ur: "روزمرہ عربی میں صاف، اعتماد کے ساتھ اور فطری انداز میں بولنے کا عملی راستہ۔",
      ps: "د ورځنیو عربي مکالمو لپاره عملي لار چې په واضح او بااعتماد ډول خبرې وکړئ.",
    },
  },
  {
    title: {
      en: "Building Strong Arabic Grammar",
      ar: "بناء قواعد عربية قوية",
      ur: "قوی عربی قواعد کی تعمیر",
      ps: "پیاوړي عربي قواعد جوړول",
    },
    excerpt: {
      en: "A guide to understanding grammar patterns and developing confident sentence-building skills.",
      ar: "دليل لفهم أنماط القواعد وتطوير مهارات بناء الجمل بثقة.",
      ur: "گرامری نمونوں کو سمجھنے اور اعتماد کے ساتھ جملے بنانے کی ہدایت۔",
      ps: "د قواعدو نمونو فهم او د بااعتماد جملو جوړولو لارښود.",
    },
  },
];

const socialLinks = [
  {
    label: {
      en: "Facebook",
      ar: "فيسبوك",
      ur: "فیس بک",
      ps: "فیسبوک",
    },
    icon: Facebook,
    href: "https://web.facebook.com/ihsan.ullah.fareed",
  },
  {
    label: {
      en: "LinkedIn",
      ar: "لينكدإن",
      ur: "لنکڈ ان",
      ps: "لينکډان",
    },
    icon: Linkedin,
    href: "https://www.linkedin.com/in/ihsan-danish-213749321",
  },
];

const Home = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { language, setLanguage } = useLanguage();
  const isArabic = language === "ar";
  const isUrdu = language === "ur";
  const isPashto = language === "ps";
  const isRtl = isArabic || isUrdu || isPashto;
  const lang = language;
  const t = translations[lang];

  const footerLinkPath = (link) => {
    if (["Home", "الصفحة الرئيسية", "الرئيسية", "صفحۂ اول", "کور"].includes(link)) return "/";
    if (["Portfolio", "السیرة الذاتیة", "المحفظة", "پورٹ فولیو", "پورټ فولیو"].includes(link)) return "/portfolio";
    if (["Blogs", "المدونات", "مقالات", "بلاګونه"].includes(link)) return "/blogs";
    if (["About", "من أنا", "تعارف", "زموږ په اړه"].includes(link)) return "/about";
    return "/contact";
  };

  return (
    <div dir={isRtl ? "rtl" : "ltr"} lang={language} className={`min-h-screen bg-zinc-950 text-zinc-100 ${isUrdu || isPashto ? "urdu-content" : ""}`}>
      <Seo
        title="Arabic, Quran and Language Courses | Ihsan Ullah Fareed"
        description="Learn Arabic, Quran recitation, grammar, poetry, and English with Ihsan Ullah Fareed through guided lessons for learners of all ages."
        path="/"
        structuredData={{
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Ihsan Ullah Fareed",
          url: "https://my-own-website-seven-eta.vercel.app/",
          image: "https://my-own-website-seven-eta.vercel.app/WhatsApp%20Image%202026-02-01%20at%209.09.28%20AM.jpeg",
          jobTitle: "Arabic Teacher",
          description: "Arabic teaching is my core service and the heart of everything I do.",
        }}
      />
      <header className="sticky top-0 z-40 border-b border-zinc-800/60 bg-zinc-950/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-5 md:px-10">
          <Link to="/" className="inline-flex items-center gap-3 text-xl font-semibold tracking-tight text-white">
            {/* <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-amber-400/10 text-amber-300 shadow-sm shadow-amber-400/10">
              A
            </span> */}
            Ihsan Ullah Fareed
          </Link>

          <div className="flex items-center gap-3">
            <select
              value={language}
              onChange={(event) => setLanguage(event.target.value)}
              aria-label="Website language"
              className="rounded-full border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm text-zinc-200 transition hover:border-amber-300"
            >
              <option value="en">English</option>
              <option value="ar">العربية</option>
              <option value="ur">اردو</option>
              <option value="ps">پښتو</option>
            </select>
            <div className="hidden items-center gap-3 md:flex">
              <Link
                to="/admin/login"
                className="rounded-full border border-zinc-700 bg-white/5 px-4 py-2 text-sm text-zinc-200 transition hover:border-amber-300 hover:text-amber-300"
              >
                {t.admin}
              </Link>
              <ThemeToggle />
            </div>
            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-zinc-800 bg-zinc-900 text-zinc-300 transition hover:border-amber-300 hover:text-amber-300 md:hidden"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>

          <nav className="hidden items-center gap-8 md:flex">
            {t.navItems.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                className="text-sm text-zinc-300 transition hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        {menuOpen && (
          <div className="border-t border-zinc-800 bg-zinc-950/95 px-6 py-5 md:hidden">
            <nav className="space-y-4">
              {t.navItems.map((item) => (
                <Link
                  key={item.label}
                  to={item.to}
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-2xl border border-zinc-800 bg-zinc-900/80 px-4 py-3 text-sm text-zinc-200 transition hover:border-amber-400 hover:bg-zinc-800"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                to="/admin/login"
                onClick={() => setMenuOpen(false)}
                className="block rounded-2xl border border-zinc-800 bg-white/5 px-4 py-3 text-sm text-zinc-200 transition hover:border-amber-400 hover:text-amber-300"
              >
                {t.admin}
              </Link>
              <ThemeToggle className="w-full rounded-2xl border border-zinc-800 bg-zinc-900/80 px-4 py-3 text-left text-sm text-zinc-200 transition hover:border-amber-400 hover:text-amber-300" />
              <select
                value={language}
                onChange={(event) => {
                  setLanguage(event.target.value);
                  setMenuOpen(false);
                }}
                aria-label="Website language"
                className="w-full rounded-2xl border border-zinc-800 bg-zinc-900/80 px-4 py-3 text-left text-sm text-zinc-200 transition hover:border-amber-400"
              >
                <option value="en">English</option>
                <option value="ar">العربية</option>
                <option value="ur">اردو</option>
                <option value="ps">پښتو</option>
              </select>
            </nav>
          </div>
        )}
      </header>

      <main>
        <section className="relative overflow-hidden px-6 pt-12 pb-20 md:px-10 lg:pb-28">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-gradient-to-b from-amber-500/10 to-transparent blur-3xl" />
          <div className="mx-auto flex max-w-7xl flex-col gap-12 lg:flex-row lg:items-center lg:gap-16">
            <div className="relative z-10 flex-1">
              <img
                src="/WhatsApp%20Image%202026-02-01%20at%209.09.28%20AM.jpeg"
                alt="Ihsan Ullah Fareed"
                width="128"
                height="128"
                fetchPriority="high"
                decoding="async"
                className={`mb-6 h-28 w-28 rounded-full border border-amber-400/20 object-cover shadow-xl shadow-black/20 sm:h-32 sm:w-32 ${isRtl ? "ml-auto" : ""}`}
              />
              <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/20 bg-amber-400/10 px-4 py-2 text-sm text-amber-200 shadow-sm shadow-amber-400/10">
                {t.hero.roleTag}
              </span>

              <h1 className="mt-8 max-w-3xl text-4xl font-semibold tracking-tight text-zinc-50 sm:text-5xl lg:text-6xl">
                {t.hero.heading}
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-8 text-zinc-400 sm:text-lg">
                {t.hero.description}
              </p>

              <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
                <Link
                  to="/portfolio"
                  className="inline-flex items-center justify-center rounded-full bg-amber-400 px-6 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-amber-300"
                >
                  {t.hero.buttons.portfolio}
                  <ChevronRight className="ml-2 h-4 w-4" />
                </Link>
                <Link
                  to="/blogs"
                  className="inline-flex items-center justify-center rounded-full border border-zinc-700 bg-white/5 px-6 py-3 text-sm font-semibold text-zinc-100 transition hover:border-amber-300 hover:text-amber-300"
                >
                  {t.hero.buttons.blogs}
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center rounded-full border border-zinc-700 bg-zinc-900/90 px-6 py-3 text-sm font-semibold text-zinc-100 transition hover:border-amber-300 hover:text-amber-300"
                >
                  {t.hero.buttons.contact}
                </Link>
              </div>
            </div>

            <div className="relative flex-1 rounded-4xl border border-zinc-800 bg-zinc-900/70 p-8 shadow-2xl shadow-amber-500/5 backdrop-blur-xl sm:p-10">
              <div className="absolute inset-x-0 -top-8 h-24 rounded-4xl bg-gradient-to-r from-amber-400/15 via-transparent to-sky-400/10 blur-3xl" />
              <div className="relative space-y-6">
                <div className="rounded-3xl border border-zinc-800 bg-zinc-950/90 p-6 shadow-lg shadow-black/20">
                  <p className="text-sm uppercase tracking-[0.3em] text-amber-300/80">{t.featured.sectionLabel}</p>
                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    {t.featured.cards.map((card) => (
                      <div key={card.title} className="rounded-3xl bg-zinc-900/90 p-4 text-sm text-zinc-300 ring-1 ring-white/5 transition hover:-translate-y-1 hover:border-amber-400/20 hover:bg-zinc-800/90">
                        <p className="font-semibold text-zinc-100">{card.title}</p>
                        <p className="mt-2 text-sm text-zinc-400">{card.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="rounded-3xl border border-zinc-800 bg-zinc-900/90 p-6 text-zinc-300 shadow-inner shadow-black/20">
                  <h2 className="text-xl font-semibold text-zinc-50">{t.featured.whyTitle}</h2>
                  <p className="mt-4 text-sm leading-7 text-zinc-400">
                    {t.featured.whyDescription}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

    
        <section className="border-t border-zinc-800/70 px-6 py-16 md:px-10 lg:px-12">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-amber-300/80">{t.about.label}</p>
              <h2 className="mt-4 text-3xl font-semibold text-zinc-100 sm:text-4xl">{t.about.heading}</h2>
              <p className="mt-5 max-w-2xl text-base leading-8 text-zinc-400">
                {t.about.description}
              </p>
            </div>

            <div className="mt-12 grid gap-6 lg:grid-cols-3">
              {t.about.cards.map((card) => (
                <div key={card.title} className="rounded-3xl border border-zinc-800 bg-zinc-900/80 p-7 shadow-xl shadow-black/10 transition hover:-translate-y-1">
                  <h3 className="text-xl font-semibold text-zinc-100">{card.title}</h3>
                  <p className="mt-4 text-zinc-400 leading-7">{card.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="px-6 py-16 md:px-10 lg:px-12">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.35em] text-amber-300/80">{t.services.label}</p>
                <h2 className="mt-4 text-3xl font-semibold text-zinc-100 sm:text-4xl">{t.services.heading}</h2>
              </div>
              <p className="max-w-xl text-sm leading-7 text-zinc-400">{t.services.description}</p>
            </div>

            <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {services.map((service) => {
                const Icon = service.icon;
                return (
                  <div key={service.title.en} className="group rounded-4xl border border-zinc-800 bg-zinc-900/80 p-7 transition hover:-translate-y-1 hover:border-amber-400/30 hover:bg-zinc-800/90">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-amber-400/10 text-amber-300 transition group-hover:bg-amber-300/15">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="mt-6 text-xl font-semibold text-zinc-100">{service.title[lang]}</h3>
                    <p className="mt-3 text-zinc-400 leading-7">{service.description[lang]}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="border-t border-zinc-800/70 px-6 py-16 md:px-10 lg:px-12">
          <div className="mx-auto max-w-7xl">
            <h2 className="text-3xl font-semibold text-zinc-100 sm:text-4xl">
              {isPashto ? "د زده کړې برخې" : isUrdu ? "تعلیمی کورسز" : isArabic ? "الدورات التعليمية" : "Explore Course Areas"}
            </h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
              {courseHubs.map((course) => (
                <Link
                  key={course.path}
                  to={course.path}
                  className="group rounded-3xl border border-zinc-800 bg-zinc-900/80 p-6 transition hover:border-amber-300/60 hover:bg-zinc-900"
                >
                  <h3 className="text-lg font-semibold text-zinc-100 group-hover:text-amber-300">
                    {isPashto
                      ? pashtoCourseLabels[course.path]?.title
                      : isUrdu
                        ? urduCourseLabels[course.path]?.title
                        : isArabic
                          ? course.titleAr
                          : course.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-zinc-400">
                    {isPashto
                      ? pashtoCourseLabels[course.path]?.description
                      : isUrdu
                        ? urduCourseLabels[course.path]?.description
                        : isArabic
                          ? course.descriptionAr
                          : course.description}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-zinc-800/70 px-6 py-16 md:px-10 lg:px-12">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col gap-4 md:flex-row md:justify-between md:items-end">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.35em] text-amber-300/80">{t.portfolio.label}</p>
                <h2 className="mt-4 text-3xl font-semibold text-zinc-100 sm:text-4xl">{t.portfolio.heading}</h2>
              </div>
              <Link
                to="/portfolio"
                className="inline-flex items-center rounded-full border border-zinc-700 bg-white/5 px-5 py-3 text-sm text-zinc-200 transition hover:border-amber-300 hover:text-amber-300"
              >
                {t.portfolio.button}
              </Link>
            </div>

            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              {portfolioItems.map((item) => (
                <div key={item.title.en} className="group overflow-hidden rounded-4xl border border-zinc-800 bg-zinc-900/80 p-7 transition hover:-translate-y-1 hover:border-amber-400/30 hover:bg-zinc-800/90">
                  <p className="text-sm uppercase tracking-[0.35em] text-amber-300/80">{t.portfolio.featuredTag}</p>
                  <h3 className="mt-4 text-2xl font-semibold text-zinc-100">{item.title[lang]}</h3>
                  <p className="mt-4 text-zinc-400 leading-7">{item.description[lang]}</p>
                  <button className="mt-8 inline-flex items-center text-sm font-semibold text-amber-300 transition group-hover:text-amber-200">
                    {t.portfolio.details}
                    <ChevronRight className="ml-2 h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="px-6 py-16 md:px-10 lg:px-12">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col gap-4 md:flex-row md:justify-between md:items-end">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.35em] text-amber-300/80">{t.blogs.label}</p>
                <h2 className="mt-4 text-3xl font-semibold text-zinc-100 sm:text-4xl">{t.blogs.heading}</h2>
              </div>
              <Link
                to="/blogs"
                className="inline-flex items-center rounded-full border border-zinc-700 bg-white/5 px-5 py-3 text-sm text-zinc-200 transition hover:border-amber-300 hover:text-amber-300"
              >
                {t.blogs.button}
              </Link>
            </div>

            <div className="mt-10 grid gap-6 xl:grid-cols-2">
              {blogPreviews.map((blog) => (
                <article key={blog.title.en} className="rounded-4xl border border-zinc-800 bg-zinc-900/80 p-8 transition hover:-translate-y-1 hover:border-amber-400/30 hover:bg-zinc-800/90">
                  <h3 className="text-2xl font-semibold text-zinc-100">{blog.title[lang]}</h3>
                  <p className="mt-4 text-zinc-400 leading-7">{blog.excerpt[lang]}</p>
                  <Link
                    to="/blogs"
                    className="mt-6 inline-flex items-center text-sm font-semibold text-amber-300 transition hover:text-amber-200"
                  >
                    {t.blogs.readMore}
                    <ChevronRight className="ml-2 h-4 w-4" />
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="px-6 pb-20 pt-16 md:px-10 lg:px-12">
          <div className="mx-auto max-w-7xl rounded-4xl border border-zinc-800 bg-zinc-900/80 p-10 shadow-2xl shadow-black/20">
            <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.35em] text-amber-300/80">{t.contact.label}</p>
                <h2 className="mt-4 text-3xl font-semibold text-zinc-100 sm:text-4xl">{t.contact.heading}</h2>
                <p className="mt-5 max-w-xl text-sm leading-7 text-zinc-400">{t.contact.description}</p>

                <div className="mt-10 space-y-5">
                  <div className="rounded-3xl border border-zinc-800 bg-zinc-950/90 p-6">
                    <p className="text-sm text-amber-300/90">{t.contact.emailLabel}</p>
                    <a href="mailto:ihsandanish096@gmail.com" className="mt-2 block text-lg font-semibold text-zinc-100 hover:text-amber-300">
                      ihsandanish096@gmail.com
                    </a>
                  </div>

                  <div className="rounded-3xl border border-zinc-800 bg-zinc-950/90 p-6">
                    <p className="text-sm text-amber-300/90">{t.contact.socialLabel}</p>
                    <div className="mt-4 flex flex-wrap gap-3">
                      {socialLinks.map((social) => {
                        const Icon = social.icon;
                        return (
                          <a
                            key={social.label.en}
                            href={social.href}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/80 px-4 py-3 text-sm text-zinc-200 transition hover:border-amber-300 hover:text-amber-300"
                          >
                            <Icon className="h-4 w-4" />
                            {social.label[lang]}
                          </a>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-4xl bg-linear-to-br from-amber-400/10 via-transparent to-sky-400/5 p-8 shadow-inner shadow-black/20">
                <div className="rounded-3xl border border-zinc-800 bg-zinc-950/95 p-8">
                  <p className="text-sm uppercase tracking-[0.35em] text-amber-300/80">{t.contact.connectTitle}</p>
                  <p className="mt-6 text-lg leading-8 text-zinc-300">{t.contact.connectDescription}</p>
                  <Link
                    to="/contact"
                    className="mt-8 inline-flex items-center rounded-full bg-amber-400 px-6 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-amber-300"
                  >
                    {t.contact.messageButton}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-zinc-800/70 px-6 py-8 md:px-10 lg:px-12">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <p className="text-sm text-zinc-400">{t.footer.copyright}</p>
          <div className="flex flex-wrap gap-4 text-sm text-zinc-300">
            {t.footer.links.map((link) => (
              <Link key={link} to={footerLinkPath(link)} className="transition hover:text-white">
                {link}
              </Link>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
