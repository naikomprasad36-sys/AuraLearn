import React, { useState, useEffect } from 'react';
import { Route, Routes } from 'react-router-dom';
import Navbar from './components/navbar';
import Home from './pages/Home';
import Courses from './pages/Courses';
import About from './pages/About';
import NotFound from './components/NotFound';
import AuthModal from './components/AuthModal';
import CourseDetails from './components/CourseDetails';
import PdfViewer from "./components/pdfViewer";

function App() {
  const [isDark, setIsDark] = useState(() => {
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === null) {
      return true; // Default Dark
    }

    return savedTheme === "dark";
  });
  const [showAuth, setShowAuth] = useState(false);
  const [authType, setAuthType] = useState('login');

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [isDark]);

  const openAuth = (type) => {
    setAuthType(type);
    setShowAuth(true);
  };
  useEffect(() => {
    console.log("Loader Effect Running");

    const loader = document.getElementById("loader");

    if (loader) {
      loader.style.opacity = "0";

      setTimeout(() => {
        loader.remove();
      }, 500);
    }
  }, []);
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 transition-colors duration-500">

      <Navbar isDark={isDark} setIsDark={setIsDark} openAuth={openAuth} />

      {/* Removed key={location.pathname} to prevent full tree remounting */}
      <div>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/about" element={<About />} />
          <Route path="/courses/:id" element={<CourseDetails />} />
          <Route path="/pdf" element={<PdfViewer />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>

      {showAuth && <AuthModal type={authType} setType={setAuthType} close={() => setShowAuth(false)} />}
    </div>
  );
}

export default App;