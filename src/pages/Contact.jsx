import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import Seo from "../components/Seo";

const Contact = () => {
  const { language, setLanguage } = useLanguage();
  const isUrdu = language === "ur";
  const isPashto = language === "ps";
  const isRtl = language === "ar" || isUrdu || isPashto;
  const translate = (pashtoText, fallback) => isPashto ? pashtoText : fallback;

  return (
    <div dir={isRtl ? "rtl" : "ltr"} lang={language} className={`min-h-screen bg-zinc-950 text-zinc-100 ${isUrdu || isPashto ? "urdu-content" : ""}`}>
      <Seo
        title="Contact Ihsan Ullah Fareed | Arabic and Quran Lessons"
        description="Contact Ihsan Ullah Fareed about Arabic lessons, Quran study, grammar classes, poetry sessions, and Arabic content writing."
        path="/contact"
      />
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-zinc-800/60 bg-zinc-950/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 md:px-10">
          <Link to="/" className="inline-flex items-center gap-3 text-xl font-semibold tracking-tight text-white">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-amber-400/10 text-amber-300 shadow-sm shadow-amber-400/10">
              {translate("کور", "Home")}
            </span>
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            <Link to="/" className="text-sm text-zinc-300 transition hover:text-white">{translate("کور", language === "ur" ? "صفحۂ اول" : language === "ar" ? "الرئيسية" : "Home")}</Link>
            <Link to="/portfolio" className="text-sm text-zinc-300 transition hover:text-white">{translate("پورټ فولیو", language === "ur" ? "پورٹ فولیو" : language === "ar" ? "السيرة الذاتية" : "Portfolio")}</Link>
            <Link to="/blogs" className="text-sm text-zinc-300 transition hover:text-white">{translate("بلاګونه", language === "ur" ? "مقالات" : language === "ar" ? "المدونات" : "Blogs")}</Link>
            <Link to="/about" className="text-sm text-zinc-300 transition hover:text-white">{translate("زما په اړه", language === "ur" ? "تعارف" : language === "ar" ? "من أنا" : "About")}</Link>
          </nav>
          <select
            value={language}
            onChange={(event) => setLanguage(event.target.value)}
            aria-label={translate("د وېبپاڼې ژبه", "Website language")}
            className="rounded-full border border-zinc-700 bg-zinc-900/80 px-3 py-2 text-sm font-semibold text-zinc-100"
          >
            <option value="en">English</option>
            <option value="ar">العربية</option>
            <option value="ur">اردو</option>
            <option value="ps">پښتو</option>
          </select>
        </div>
      </header>

      <main>
        <div className="px-6 md:px-10 py-16 lg:px-12">
          <div className="mx-auto max-w-5xl">
            <div className="mb-10 rounded-4xl border border-zinc-800 bg-zinc-900/80 p-10 shadow-2xl shadow-black/20">
              <h1 className="text-4xl font-semibold text-zinc-100 sm:text-5xl">{translate("اړیکه", language === "ur" ? "رابطہ" : language === "ar" ? "تواصل" : "Contact")}</h1>
              <p className="mt-4 max-w-2xl text-base leading-8 text-zinc-400">
                {translate(
                  "د هر عمر زده کوونکو لپاره د عربي ژبې درسونو، قرآن، قواعدو، شعر او د عربي منځپانګې لیکلو د پیل لپاره اړیکه ونیسئ.",
                  language === "ur"
                    ? "ہر عمر کے طلبہ کے لیے عربی اسباق، قرآن کی تعلیم، قواعد، شاعری اور عربی مواد نویسی کی شروع کے لیے رابطہ کریں۔"
                    : language === "ar"
                      ? "تواصل لبدء دروس العربية وقراءة القرآن والقواعد والشعر وكتابة المحتوى العربي للطلاب من جميع الأعمار."
                      : "Reach out to start Arabic lessons, Quran study, grammar classes, poetry sessions, and Arabic content writing for students of all ages.",
                )}
              </p>
            </div>

            <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
              <div className="space-y-8 rounded-4xl border border-zinc-800 bg-zinc-900/80 p-10 shadow-xl shadow-black/10">
                <div>
                  <p className="text-sm uppercase tracking-[0.35em] text-amber-300/80">{translate("پیغام", "Message")}</p>
                  <p className="mt-4 text-zinc-300 leading-8">
                    {translate(
                      "د عربي ژبې د شخصي درسونو، قرآن، قواعدو، تخلیقي لیکنې او شعر د لارښوونې لپاره مستقیم ایمیل وکړئ یا دلته پیغام پرېږدئ.",
                      "For personalized Arabic lessons, Quran classes, grammar coaching, creative writing, and poetry guidance, email directly or leave a message here.",
                    )}
                  </p>
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  <div className="rounded-3xl border wrap-break-word border-zinc-800 bg-zinc-950/90 p-6 transition hover:-translate-y-1">
                    <p className="text-sm text-amber-300/90">{translate("برېښنالیک", "Email")}</p>
                    <a href="mailto:ihsandanish096@gmail.com" className="mt-3 block text-lg font-semibold text-zinc-100 hover:text-amber-300 transition">
                    ihsandanish096@gmail.com
                    </a>
                  </div>
                  <div className="rounded-3xl border border-zinc-800 bg-zinc-950/90 p-6 transition hover:-translate-y-1">
                    <p className="text-sm text-amber-300/90">{translate("د شتون وخت", "Availability")}</p>
                    <p className="mt-3 text-lg font-semibold text-zinc-100">{translate("دوشنبه تر جمعې ۰۹:۰۰–۱۹:۰۰", "Weekdays 09:00–19:00")}</p>
                  </div>
                </div>

                <div className="rounded-3xl border border-zinc-800 bg-zinc-950/90 p-6 transition hover:-translate-y-1">
                  <p className="text-sm text-amber-300/90">{translate("ټیلیفون", "Phone")}</p>
                  <p className="mt-3 text-lg font-semibold text-zinc-100">03259024536</p>
                  <div className="mt-6">
                      <p className="text-sm text-amber-300/90">{translate("د واټس‌اپ شمېره:", "WhatsApp number:")}</p>
                      <p className="mt-3 text-lg font-semibold text-zinc-100">03259024536</p>
                    
                  </div>
                </div>

                <div className="rounded-3xl border border-zinc-800 bg-zinc-950/90 p-6 transition hover:-translate-y-1">
                  <p className="text-sm uppercase tracking-[0.35em] text-amber-300/80">{translate("اړیکه", "Connect")}</p>
                  <div className="mt-4 space-y-3">
                    <a href="https://web.facebook.com/ihsan.ullah.fareed" target="_blank" rel="noreferrer" className="block text-lg font-semibold text-zinc-100 hover:text-amber-300 transition">
                      {translate("د فېسبوک پاڼه", "Facebook Page")}
                    </a>
                    <a href="https://www.linkedin.com/in/ihsan-danish-213749321" target="_blank" rel="noreferrer" className="block text-lg font-semibold text-zinc-100 hover:text-amber-300 transition">
                      {translate("د لینکډاین پروفایل", "LinkedIn Profile")}
                    </a>
                  </div>
                </div>
              </div>

              <div className="rounded-4xl border border-zinc-800 bg-gradient-to-br from-amber-400/10 via-transparent to-sky-400/5 p-10 shadow-inner shadow-black/20">
                <div className="rounded-3xl border border-zinc-800 bg-zinc-950/95 p-8">
                  <h2 className="text-2xl font-semibold text-zinc-100">{translate("غوښتنه واستوئ", "Send a Request")}</h2>
                  <p className="mt-4 text-zinc-400 leading-7">
                    {translate(
                      "د هر عمر لپاره د عربي ژبې درسونو، قرآن، قواعدو، شعر او منځپانګې لیکلو په اړه راسره اړیکه نیولی شئ.",
                      "You can contact me for Arabic lessons, Quran instruction, grammar support, poetry guidance, and content writing for any age group.",
                    )}
                  </p>
                  <div className="mt-8 space-y-4">
                    <div className="rounded-3xl bg-zinc-900/95 p-4 text-zinc-300 transition hover:bg-zinc-800/95">
                      <p className="text-sm text-zinc-500">{translate("ډول", "Type")}</p>
                      <p className="mt-2 text-zinc-100">{translate("د عربي ژبې درس", "Arabic lesson")}</p>
                    </div>
                    <div className="rounded-3xl bg-zinc-900/95 p-4 text-zinc-300 transition hover:bg-zinc-800/95">
                      <p className="text-sm text-zinc-500">{translate("ډول", "Type")}</p>
                      <p className="mt-2 text-zinc-100">{translate("د قرآن درس", "Quran class")}</p>
                    </div>
                    <div className="rounded-3xl bg-zinc-900/95 p-4 text-zinc-300 transition hover:bg-zinc-800/95">
                      <p className="text-sm text-zinc-500">{translate("ډول", "Type")}</p>
                      <p className="mt-2 text-zinc-100">{translate("شاعري یا د منځپانګې لیکل", "Poetry or content writing")}</p>
                    </div>
                  </div>
                  <Link
                    to="/"
                    className="mt-8 inline-flex items-center rounded-full bg-amber-400 px-6 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-amber-300"
                  >
                    {translate("بېرته کور ته", "Return to Home")}
                    <ChevronRight className={`${isRtl ? "mr-2" : "ml-2"} h-4 w-4`} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="border-t border-zinc-800/70 px-6 py-8 md:px-10 lg:px-12">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <p className="text-sm text-zinc-400">{translate("© 2026 احسان فرید اکاډمي. ټول حقونه خوندي دي.", "© 2026 ihsanFareed Academy All rights reserved.")}</p>
          <div className="flex flex-wrap gap-4 text-sm text-zinc-300">
            <Link to="/" className="transition hover:text-white">{translate("کور", "Home")}</Link>
            <Link to="/portfolio" className="transition hover:text-white">{translate("پورټ فولیو", "Portfolio")}</Link>
            <Link to="/blogs" className="transition hover:text-white">{translate("بلاګونه", "Blogs")}</Link>
            <Link to="/about" className="transition hover:text-white">{translate("زما په اړه", "About")}</Link>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Contact;
