import { Link } from "react-router-dom";
import Seo from "../components/Seo";
import { useLanguage } from "../context/LanguageContext";

const NotFound = () => {
  const { language, setLanguage } = useLanguage();
  const isRtl = language === "ar" || language === "ur" || language === "ps";
  const text = {
    en: { title: "Page not found", body: "The page may have moved or the address may be incorrect.", home: "Return to home", language: "Website language" },
    ar: { title: "الصفحة غير موجودة", body: "قد تكون الصفحة قد نُقلت أو أن العنوان غير صحيح.", home: "العودة إلى الصفحة الرئيسية", language: "لغة الموقع" },
    ur: { title: "صفحہ نہیں ملا", body: "صفحہ منتقل ہو گیا ہو گا یا پتہ غلط ہو سکتا ہے۔", home: "صفحۂ اول واپس جائیں", language: "ویب سائٹ کی زبان" },
    ps: { title: "پاڼه ونه موندل شوه", body: "پاڼه ممکن ځای بدل کړی وي یا پته غلط وي.", home: "کور پاڼې ته بیرته", language: "د ویب پاڼې ژبه" },
  }[language];

  return (
  <main dir={isRtl ? "rtl" : "ltr"} lang={language} className="flex min-h-screen flex-col items-center justify-center bg-zinc-950 px-6 text-center text-zinc-100">
    <Seo
      title="Page not found | Ihsan Ullah Fareed"
      description="The page you requested could not be found."
      robots="noindex,follow"
    />
    <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-300">404</p>
    <select
      value={language}
      onChange={(event) => setLanguage(event.target.value)}
      aria-label={text.language}
      className="absolute top-6 right-6 rounded-full border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm font-semibold text-zinc-100"
    >
      <option value="en">English</option>
      <option value="ar">العربية</option>
      <option value="ur">اردو</option>
      <option value="ps">پښتو</option>
    </select>
    <h1 className="mt-4 text-4xl font-semibold">{text.title}</h1>
    <p className="mt-4 max-w-lg text-zinc-400">
      {text.body}
    </p>
    <Link
      className="mt-8 rounded-full bg-amber-400 px-6 py-3 font-semibold text-zinc-950 hover:bg-amber-300"
      to="/"
    >
      {text.home}
    </Link>
  </main>
  );
};

export default NotFound;
