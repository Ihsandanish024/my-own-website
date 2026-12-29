import { lazy, Suspense } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import AdminProtectedRoute from "../admin/components/AdminProtectedRoute";
import NotFound from "../pages/NotFound";

const Home = lazy(() => import("../pages/Home"));
const About = lazy(() => import("../pages/About"));
const Contact = lazy(() => import("../pages/Contact"));
const Blogs = lazy(() => import("../pages/Blogs"));
const BlogDetail = lazy(() => import("../pages/BlogDetail"));
const AdminLogin = lazy(() => import("../admin/pages/AdminLogin"));
const Posts = lazy(() => import("../admin/pages/posts"));
const AdminDashboard = lazy(() => import("../admin/pages/Dashboard"));
const CreateBlog = lazy(() => import("../admin/pages/CreateBlog"));
const EditBlog = lazy(() => import("../admin/pages/EditBlog"));
const Portfolio = lazy(() => import("../pages/Portfolio"));
const Book = lazy(() => import("../pages/book"));
const BookImage = lazy(() => import("../pages/BookImage"));
const ArabicCoursesPage = lazy(() => import("../pages/arabic-courses/page"));
const GulfArabicPage = lazy(() => import("../pages/arabic-courses/gulf-arabic/page"));
const ArabicGrammarPage = lazy(() => import("../pages/arabic-courses/arabic-grammar/page"));
const ArabicPoetryPage = lazy(() => import("../pages/arabic-courses/arabic-poetry/page"));
const StandardArabicPage = lazy(() => import("../pages/arabic-courses/standard-arabic/page"));
const QuranStudiesPage = lazy(() => import("../pages/quran-studies/page"));
const QaidaPage = lazy(() => import("../pages/quran-studies/qaida/page"));
const NazraPage = lazy(() => import("../pages/quran-studies/nazra/page"));
const HifzPage = lazy(() => import("../pages/quran-studies/hifz/page"));
const IslamicStudiesPage = lazy(() => import("../pages/islamic-studies/page"));
const HadithPage = lazy(() => import("../pages/islamic-studies/hadith/page"));
const FiqhPage = lazy(() => import("../pages/islamic-studies/fiqh/page"));
const NikahGuidancePage = lazy(() => import("../pages/islamic-studies/nikah-guidance/page"));
const EnglishCoursesPage = lazy(() => import("../pages/english-courses/page"));
const EnglishGrammarPage = lazy(() => import("../pages/english-courses/grammar/page"));
const EnglishConversationPage = lazy(() => import("../pages/english-courses/conversation/page"));
const UrduCoursesPage = lazy(() => import("../pages/urdu-courses/page"));
const UrduPoetryPage = lazy(() => import("../pages/urdu-courses/urdu-poetry/page"));
const PashtoCoursesPage = lazy(() => import("../pages/pashto-courses/page"));
const PashtoPoetryPage = lazy(() => import("../pages/pashto-courses/pashto-poetry/page"));

function Approutes() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-zinc-300" role="status">Loading page...</div>}>
      <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/blogs" element={<Blogs />} />
      <Route path="/blogs/:id" element={<BlogDetail />} />
      <Route path="/portfolio" element={<Portfolio />} />
      <Route path="/book" element={<Book />} />
      <Route path="/book/image/:imageId" element={<BookImage />} />
      <Route path="/arabic-courses" element={<ArabicCoursesPage />} />
      <Route path="/spoken-gulf-arabic-course" element={<GulfArabicPage />} />
      <Route path="/modern-standard-arabic-course" element={<Navigate to="/standard-arabic-course" replace />} />
      <Route path="/standard-arabic-course" element={<StandardArabicPage />} />
      <Route path="/arabic-grammar-course" element={<ArabicGrammarPage />} />
      <Route path="/arabic-poetry-course" element={<ArabicPoetryPage />} />
      <Route path="/quran-reading-memorization-course" element={<QuranStudiesPage />} />
      <Route path="/quran-studies/qaida" element={<QaidaPage />} />
      <Route path="/quran-studies/nazra" element={<NazraPage />} />
      <Route path="/quran-studies/hifz" element={<HifzPage />} />
      <Route path="/islamic-studies" element={<IslamicStudiesPage />} />
      <Route path="/hadith-studies-course" element={<HadithPage />} />
      <Route path="/islamic-fiqh-course" element={<FiqhPage />} />
      <Route path="/nikah-guidance-course" element={<NikahGuidancePage />} />
      <Route path="/english-courses" element={<EnglishCoursesPage />} />
      <Route path="/english-courses/grammar" element={<EnglishGrammarPage />} />
      <Route path="/spoken-english-course" element={<EnglishConversationPage />} />
      <Route path="/urdu-courses" element={<UrduCoursesPage />} />
      <Route path="/urdu-poetry-course" element={<UrduPoetryPage />} />
      <Route path="/pashto-courses" element={<PashtoCoursesPage />} />
      <Route path="/pashto-poetry-course" element={<PashtoPoetryPage />} />
      <Route path="/arabic-courses/gulf-arabic" element={<Navigate to="/spoken-gulf-arabic-course" replace />} />
      <Route path="/arabic-courses/fusha-arabic" element={<Navigate to="/standard-arabic-course" replace />} />
      <Route path="/arabic-courses/standard-arabic" element={<Navigate to="/standard-arabic-course" replace />} />
      <Route path="/arabic-courses/arabic-grammar" element={<Navigate to="/arabic-grammar-course" replace />} />
      <Route path="/arabic-courses/arabic-poetry" element={<Navigate to="/arabic-poetry-course" replace />} />
      <Route path="/quran-studies" element={<Navigate to="/quran-reading-memorization-course" replace />} />
      <Route path="/islamic-studies/hadith" element={<Navigate to="/hadith-studies-course" replace />} />
      <Route path="/islamic-studies/fiqh" element={<Navigate to="/islamic-fiqh-course" replace />} />
      <Route path="/islamic-studies/nikah-guidance" element={<Navigate to="/nikah-guidance-course" replace />} />
      <Route path="/english-courses/conversation" element={<Navigate to="/spoken-english-course" replace />} />
      <Route path="/urdu-courses/urdu-poetry" element={<Navigate to="/urdu-poetry-course" replace />} />
      <Route path="/pashto-courses/pashto-poetry" element={<Navigate to="/pashto-poetry-course" replace />} />
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route
        path="/admin"
        element={
          <AdminProtectedRoute>
            <AdminDashboard />
          </AdminProtectedRoute>
        }
      />
      <Route
        path="/admin/posts"
        element={
          <AdminProtectedRoute>
            <Posts />
          </AdminProtectedRoute>
        }
      />
      <Route
        path="/admin/create"
        element={
          <AdminProtectedRoute>
            <CreateBlog />
          </AdminProtectedRoute>
        }
      />
      <Route
        path="/admin/edit/:id"
        element={
          <AdminProtectedRoute>
            <EditBlog />
          </AdminProtectedRoute>
        }
      />
      <Route
        path="/admin/dashboard"
        element={
          <AdminProtectedRoute>
            <AdminDashboard />
          </AdminProtectedRoute>
        }
      />
      <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  );
};

export default Approutes;
