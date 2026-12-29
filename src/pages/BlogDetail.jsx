import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { getSingleBlog } from "../services/blogApi";
import { ChevronLeft } from "lucide-react";
import Seo, { absoluteUrl } from "../components/Seo";
import NotFound from "./NotFound";
import { useLanguage } from "../context/LanguageContext";

const BlogDetail = () => {
  const { id } = useParams();
  const [blog, setBlog] = useState(null);
  const [loadError, setLoadError] = useState(false);
  const { language: uiLanguage, setLanguage: setUiLanguage } = useLanguage();

  useEffect(() => {
    let active = true;
    setBlog(null);
    setLoadError(false);
    getSingleBlog(id)
      .then((result) => {
        if (active) setBlog(result);
      })
      .catch((error) => {
        console.error("Failed to load blog article:", error);
        if (active) setLoadError(true);
      });

    return () => {
      active = false;
    };
  }, [id]);

  const isUrdu = blog?.language === "ur";
  const isPashto = blog?.language === "ps";
  const isArabic =
    blog &&
    (blog.language === "ar" || (!isUrdu && !isPashto && /[\u0600-\u06FF]/.test(blog.title + blog.content)));
  const isRtl = uiLanguage === "ar" || uiLanguage === "ur" || uiLanguage === "ps";
  const loadingText = uiLanguage === "ps" ? "مقاله بارېږی..." : uiLanguage === "ur" ? "مقالہ لوڈ ہو رہا ہے..." : uiLanguage === "ar" ? "جارٍ تحميل المقال..." : "Loading article...";
  const languageLabel = uiLanguage === "ps" ? "د ویب پاڼې ژبه" : uiLanguage === "ur" ? "ویب سائٹ کی زبان" : uiLanguage === "ar" ? "لغة الموقع" : "Website language";

  if (loadError) {
    return <NotFound />;
  }

  if (!blog) {
    return (
      <div dir={isRtl ? "rtl" : "ltr"} lang={uiLanguage} className="min-h-screen bg-zinc-950 flex items-center justify-center">
        <Seo
          title="Article | Ihsan Ullah Fareed"
          description="Read articles about Arabic language, Quran study, grammar, and poetry."
          path={`/blogs/${encodeURIComponent(id ?? "")}`}
        />
        <p className="text-zinc-400 text-sm">{loadingText}</p>
      </div>
    );
  }

  const articlePath = `/blogs/${encodeURIComponent(id ?? "")}`;
  const articleDescription = blog.content.slice(0, 160);
  const articleStructuredData = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: blog.title,
    description: articleDescription,
    articleBody: blog.content,
    mainEntityOfPage: absoluteUrl(articlePath),
    url: absoluteUrl(articlePath),
  };

  return (
    <div dir={isRtl ? "rtl" : "ltr"} lang={uiLanguage} className={`min-h-screen bg-zinc-950 text-zinc-100 ${uiLanguage === "ur" || uiLanguage === "ps" ? "urdu-content" : ""}`}>
      <Seo
        title={`${blog.title} | Ihsan Ullah Fareed`}
        description={articleDescription}
        path={articlePath}
        type="article"
        structuredData={articleStructuredData}
      />
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-zinc-800/60 bg-zinc-950/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 md:px-10">
          <Link to="/blogs" className="inline-flex items-center gap-3 text-xl font-semibold tracking-tight text-white hover:text-amber-300 transition">
            <ChevronLeft className={`h-5 w-5 ${isRtl ? "rotate-180" : ""}`} />
            <span>{uiLanguage === "ps" ? "بېرته مقالو ته" : uiLanguage === "ur" ? "مضامین کی طرف واپس" : uiLanguage === "ar" ? "العودة إلى المقالات" : "Back to Articles"}</span>
          </Link>

          <div className="flex items-center gap-4">
            <nav className="hidden items-center gap-8 md:flex">
              <Link to="/" className="text-sm text-zinc-300 transition hover:text-white">{uiLanguage === "ps" ? "کور" : uiLanguage === "ur" ? "صفحۂ اول" : uiLanguage === "ar" ? "الرئيسية" : "Home"}</Link>
              <Link to="/portfolio" className="text-sm text-zinc-300 transition hover:text-white">{uiLanguage === "ps" ? "پورټ فولیو" : uiLanguage === "ur" ? "پورٹ فولیو" : uiLanguage === "ar" ? "السيرة الذاتية" : "Portfolio"}</Link>
              <Link to="/about" className="text-sm text-zinc-300 transition hover:text-white">{uiLanguage === "ps" ? "زما په اړه" : uiLanguage === "ur" ? "تعارف" : uiLanguage === "ar" ? "من أنا" : "About"}</Link>
              <Link to="/contact" className="text-sm text-zinc-300 transition hover:text-white">{uiLanguage === "ps" ? "اړیکه" : uiLanguage === "ur" ? "رابطہ" : uiLanguage === "ar" ? "تواصل" : "Contact"}</Link>
            </nav>
            <select
              value={uiLanguage}
              onChange={(event) => setUiLanguage(event.target.value)}
              aria-label={languageLabel}
              className="rounded-full border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm font-semibold text-zinc-100"
            >
              <option value="en">English</option>
              <option value="ar">العربية</option>
              <option value="ur">اردو</option>
              <option value="ps">پښتو</option>
            </select>
          </div>
        </div>
      </header>

      <main className="px-6 md:px-10 py-16 lg:px-12">
        <div className="mx-auto max-w-4xl">
          {/* Article Container */}
          <article className="rounded-4xl border border-zinc-800 bg-zinc-900/80 p-10 md:p-14 shadow-2xl shadow-black/20">
            {/* Title */}
            <h1 className="text-4xl md:text-5xl font-semibold text-zinc-100 mb-6 leading-tight">
              {blog.title}
            </h1>

            {/* Meta info */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:gap-4 pb-8 border-b border-zinc-800/50 mb-8">
              <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/20 bg-amber-400/10 px-4 py-2 text-sm text-amber-200 shadow-sm shadow-amber-400/10">
                {uiLanguage === "ps" ? "مقاله" : uiLanguage === "ur" ? "مقالہ" : uiLanguage === "ar" ? "مقالة" : "Article"}
              </span>
              <span className="text-sm text-zinc-400">
                {uiLanguage === "ps" ? "تازه خپره شوې" : uiLanguage === "ur" ? "حال ہی میں شائع ہوا" : uiLanguage === "ar" ? "نُشر حديثًا" : "Recently published"}
              </span>
            </div>

            {/* Content */}
            <div className={`prose prose-invert max-w-none text-zinc-300 leading-8 ${isRtl ? "text-right" : "text-left"}`}>
              <p className="whitespace-pre-line text-base md:text-lg">
                {blog.content}
              </p>
            </div>

            {/* Call to Action */}
            <div className="mt-12 pt-8 border-t border-zinc-800/50">
              <p className="text-zinc-400 mb-6">{uiLanguage === "ps" ? "دا لیکنه درته ګټوره وه؟ راځئ اړیکه ونیسو!" : uiLanguage === "ur" ? "کیا یہ مفید لگا؟ رابطہ کریں!" : uiLanguage === "ar" ? "هل وجدت هذا مفيدًا؟ تواصل معنا!" : "Found this helpful? Let's connect!"}</p>
              <Link
                to="/contact"
                className="inline-flex items-center rounded-full bg-amber-400 px-6 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-amber-300"
              >
                {uiLanguage === "ps" ? "اړیکه ونیسئ" : uiLanguage === "ur" ? "رابطہ کریں" : uiLanguage === "ar" ? "تواصل معنا" : "Get in Touch"}
              </Link>
            </div>
          </article>

          {/* Related Articles Navigation */}
          <div className="mt-12 flex gap-4 justify-between">
            <Link
              to="/blogs"
              className="flex-1 rounded-3xl border border-zinc-800 bg-zinc-900/80 p-6 transition hover:-translate-y-1 hover:border-amber-300 text-center"
            >
              <p className="text-sm text-amber-300/80">{uiLanguage === "ps" ? "← مخکینۍ" : uiLanguage === "ur" ? "← پچھلا" : uiLanguage === "ar" ? "← السابق" : "← Previous"}</p>
              <p className="mt-2 text-zinc-300">{uiLanguage === "ps" ? "ټولې مقالې وګورئ" : uiLanguage === "ur" ? "تمام مضامین دیکھیں" : uiLanguage === "ar" ? "عرض جميع المقالات" : "View All Articles"}</p>
            </Link>
          </div>
        </div>
      </main>

      <footer className="border-t border-zinc-800/70 px-6 py-8 md:px-10 lg:px-12">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <p className="text-sm text-zinc-400">{uiLanguage === "ps" ? "© 2026 نور القلم. ټول حقونه خوندي دي." : uiLanguage === "ur" ? "© 2026 نور القلم۔ جملہ حقوق محفوظ ہیں۔" : uiLanguage === "ar" ? "© 2026 نور القلم. جميع الحقوق محفوظة." : "© 2026 Noor Al-Qalam. All rights reserved."}</p>
          <div className="flex flex-wrap gap-4 text-sm text-zinc-300">
            <Link to="/" className="transition hover:text-white">{uiLanguage === "ps" ? "کور" : uiLanguage === "ur" ? "صفحۂ اول" : uiLanguage === "ar" ? "الرئيسية" : "Home"}</Link>
            <Link to="/portfolio" className="transition hover:text-white">{uiLanguage === "ps" ? "پورټ فولیو" : uiLanguage === "ur" ? "پورٹ فولیو" : uiLanguage === "ar" ? "السيرة الذاتية" : "Portfolio"}</Link>
            <Link to="/blogs" className="transition hover:text-white">{uiLanguage === "ps" ? "بلاګونه" : uiLanguage === "ur" ? "مقالات" : uiLanguage === "ar" ? "المدونات" : "Blogs"}</Link>
            <Link to="/about" className="transition hover:text-white">{uiLanguage === "ps" ? "زما په اړه" : uiLanguage === "ur" ? "تعارف" : uiLanguage === "ar" ? "من أنا" : "About"}</Link>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default BlogDetail;
