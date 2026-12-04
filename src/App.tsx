import { useNavigate } from "react-router-dom";
import Approutes from "./routes/Approutes"
import { LanguageProvider, useLanguage } from "./context/LanguageContext";

const languages = [
  { code: "en", label: "English" },
  { code: "ar", label: "العربية" },
  { code: "ur", label: "اردو" },
  { code: "ps", label: "پښتو" },
];

function AppContent() {
  const { isLanguageSelected, chooseLanguage } = useLanguage();
  const navigate = useNavigate();

  if (!isLanguageSelected) {
    return (
      <main
        className="fixed inset-0 z-[100] flex items-center justify-center bg-zinc-950/95 p-6 backdrop-blur-md"
        dir="ltr"
      >
        <section
          aria-labelledby="language-dialog-title"
          aria-modal="true"
          className="w-full max-w-lg rounded-3xl border border-zinc-800 bg-zinc-900 p-8 text-center shadow-2xl shadow-black/50 sm:p-10"
          role="dialog"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-300">
            Language · اللغة · ژبه · زبان
          </p>
          <h1
            className="mt-4 text-3xl font-semibold text-zinc-100"
            id="language-dialog-title"
          >
            Choose your language
          </h1>
          <p className="mt-3 text-zinc-400">
            Select a language to continue to the homepage.
          </p>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {languages.map(({ code, label }) => (
              <button
                className="rounded-2xl border border-zinc-700 bg-zinc-950 px-5 py-4 text-lg font-semibold text-zinc-100 transition hover:border-amber-300 hover:bg-amber-400/10 hover:text-amber-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
                dir={code === "en" ? "ltr" : "rtl"}
                key={code}
                lang={code}
                onClick={() => {
                  chooseLanguage(code);
                  navigate("/", { replace: true });
                }}
                type="button"
              >
                {label}
              </button>
            ))}
          </div>
        </section>
      </main>
    );
  }

  return <Approutes />;
}

function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}

export default App;
