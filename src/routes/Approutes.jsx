import { Routes, Route, Navigate } from "react-router-dom";
import Home from "../pages/Home";
import About from "../pages/About";
import Contact from "../pages/Contact";
import Blogs from "../pages/Blogs";
import BlogDetail from "../pages/BlogDetail";
import AdminLogin from "../admin/pages/AdminLogin";
import Posts from "../admin/pages/posts";
import AdminDashboard from "../admin/pages/Dashboard";
import CreateBlog from "../admin/pages/CreateBlog";
import EditBlog from "../admin/pages/EditBlog";
import AdminProtectedRoute from "../admin/components/AdminProtectedRoute";
import Portfolio from "../pages/Portfolio";
import ArabicCoursesPage from "../pages/arabic-courses/page";
import GulfArabicPage from "../pages/arabic-courses/gulf-arabic/page";
import FushaArabicPage from "../pages/arabic-courses/fusha-arabic/page";
import ArabicGrammarPage from "../pages/arabic-courses/arabic-grammar/page";
import ArabicPoetryPage from "../pages/arabic-courses/arabic-poetry/page";
import StandardArabicPage from "../pages/arabic-courses/standard-arabic/page";
import QuranStudiesPage from "../pages/quran-studies/page";
import QaidaPage from "../pages/quran-studies/qaida/page";
import NazraPage from "../pages/quran-studies/nazra/page";
import HifzPage from "../pages/quran-studies/hifz/page";
import IslamicStudiesPage from "../pages/islamic-studies/page";
import HadithPage from "../pages/islamic-studies/hadith/page";
import FiqhPage from "../pages/islamic-studies/fiqh/page";
import NikahGuidancePage from "../pages/islamic-studies/nikah-guidance/page";
import EnglishCoursesPage from "../pages/english-courses/page";
import EnglishGrammarPage from "../pages/english-courses/grammar/page";
import EnglishConversationPage from "../pages/english-courses/conversation/page";
import UrduCoursesPage from "../pages/urdu-courses/page";
import UrduPoetryPage from "../pages/urdu-courses/urdu-poetry/page";
import PashtoCoursesPage from "../pages/pashto-courses/page";
import PashtoPoetryPage from "../pages/pashto-courses/pashto-poetry/page";

function Approutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/blogs" element={<Blogs />} />
      <Route path="/blogs/:id" element={<BlogDetail />} />
      <Route path="/portfolio" element={<Portfolio />} />
      <Route path="/arabic-courses" element={<ArabicCoursesPage />} />
      <Route path="/spoken-gulf-arabic-course" element={<GulfArabicPage />} />
      <Route path="/modern-standard-arabic-course" element={<Navigate to="/standard-arabic-course" replace />} />
      <Route path="/standard-arabic-course" element={<StandardArabicPage />} />
      <Route path="/arabic-grammar-course" element={<ArabicGrammarPage />} />
      <Route path="/arabic-poetry-course" element={<ArabicPoetryPage />} />
      <Route path="/quran-reading-memorization-course" element={<QuranStudiesPage />} />
      <Route path="/quran-studies/qaida" element={<Navigate to="/quran-reading-memorization-course" replace />} />
      <Route path="/quran-studies/nazra" element={<Navigate to="/quran-reading-memorization-course" replace />} />
      <Route path="/quran-studies/hifz" element={<Navigate to="/quran-reading-memorization-course" replace />} />
      <Route path="/islamic-studies" element={<IslamicStudiesPage />} />
      <Route path="/hadith-studies-course" element={<HadithPage />} />
      <Route path="/islamic-fiqh-course" element={<FiqhPage />} />
      <Route path="/nikah-guidance-course" element={<NikahGuidancePage />} />
      <Route path="/english-courses" element={<EnglishCoursesPage />} />
      <Route path="/english-courses/grammar" element={<Navigate to="/spoken-english-course" replace />} />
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
    </Routes>
  );
};

export default Approutes;
