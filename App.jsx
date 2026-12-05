import React, { lazy, Suspense, useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Resources from './pages/Resources';
import Teachers from './pages/Teachers';
import Courses from './pages/Courses';
import CourseDetail from './pages/CourseDetail';
import SignIn from './pages/SignIn';
import StudentPortal from './pages/StudentPortal';
import TeacherPortal from './pages/TeacherPortal';
import { clearDemoAccount, getStoredDemoAccount } from './auth/demoSession';
import { LanguageProvider, useLanguage } from './i18n/LanguageContext';

const routerBasename = import.meta.env.BASE_URL.replace(/\/$/, '') || '/';
const Classroom = lazy(() => import('./pages/Classroom'));

function RoleRoute({ account, requiredRole, children }) {
  const location = useLocation();

  if (!account) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  if (account.role !== requiredRole) {
    return <Navigate to={account.role === 'teacher' ? '/teacher-portal' : '/student-portal'} replace />;
  }

  return children;
}

function ClassroomRoute({ account }) {
  const location = useLocation();

  if (!account) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  return <Classroom account={account} />;
}

function AppContent() {
  const { t } = useLanguage();
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [account, setAccount] = useState(getStoredDemoAccount);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  const handleSignOut = () => {
    clearDemoAccount();
    setAccount(null);
  };

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  return (
    <Router basename={routerBasename}>
      <div className="min-h-screen bg-surface text-on-surface transition-colors duration-300">
        <Navbar isDarkMode={isDarkMode} toggleDarkMode={toggleDarkMode} account={account} onSignOut={handleSignOut} />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/resources" element={<Resources />} />
            <Route path="/blog" element={<Navigate to="/resources" replace />} />
            <Route path="/teachers" element={<Teachers />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/courses/:courseId" element={<CourseDetail />} />
            <Route path="/login" element={<SignIn onSignIn={setAccount} />} />
            <Route
              path="/classroom/:classId"
              element={
                <Suspense fallback={<p className="mx-auto max-w-3xl px-6 pb-20 pt-32 text-on-surface-variant">Loading classroom…</p>}>
                  <ClassroomRoute account={account} />
                </Suspense>
              }
            />
            <Route
              path="/student-portal/*"
              element={<RoleRoute account={account} requiredRole="student"><StudentPortal account={account} /></RoleRoute>}
            />
            <Route
              path="/teacher-portal/*"
              element={<RoleRoute account={account} requiredRole="teacher"><TeacherPortal account={account} /></RoleRoute>}
            />
          </Routes>
        </main>
        <footer className="py-12 text-center text-on-surface-variant opacity-70">
          © 2026 {t('Oxinity Education Platform. All rights reserved.')}
        </footer>
      </div>
    </Router>
  );
}

function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}

export default App;
