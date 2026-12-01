import { NavLink, Link } from "react-router-dom";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sun, Moon } from "lucide-react";

function Navbar({ isDark, setIsDark, openAuth }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const navContainerRef = useRef(null); // Parent container Ref

  // Outside click handler
  useEffect(() => {
    function handleClickOutside(event) {
      // Nav container chya baher click kelya var ch menu close hoil
      if (navContainerRef.current && !navContainerRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("touchstart", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
    };
  }, []);

  // Toggle Function with stopPropagation (Double event trigger thamvnyasathi)
  const toggleMenu = (e) => {
    e.stopPropagation();
    setMenuOpen((prev) => !prev);
  };

  return (
    <nav
      ref={navContainerRef}
      className="fixed top-0 left-0 w-full bg-white/80 dark:bg-slate-950/80 backdrop-blur-md shadow-sm py-4 z-50 transition-colors duration-500 border-b border-slate-200 dark:border-slate-800"
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6">

        {/* Animated Logo */}
        <Link to="/" className="flex items-center gap-3 text-slate-900 dark:text-white group transition-colors duration-500">
          <div className="relative w-8 h-8 flex justify-center items-center">
            <img
              src="./Aura Learn.png"
              alt="logo"
              className="absolute w-full h-full transition-all duration-500 group-hover:rotate-[15deg] group-hover:scale-110 group-hover:opacity-80"
            />
          </div>
          <h1 className="text-2xl font-bold tracking-tight">
            <span className="text-blue-600 dark:text-blue-500 transition-colors duration-500">Aura </span>Learn
          </h1>
        </Link>

        {/* Navigation Links */}
        <ul className="hidden md:flex items-center gap-10">
          {['Home', 'Subjects', 'About'].map((item) => (
            <li key={item}>
              <NavLink
                to={
                  item === "Home"
                    ? "/"
                    : item === "Subjects"
                      ? "/courses"
                      : "/about"
                }
                className={({ isActive }) =>
                  `font-bold transition-all duration-300 hover:text-blue-600 hover:-translate-y-1 inline-block ${isActive ? "text-blue-600 dark:text-blue-400" : "text-slate-600 dark:text-slate-300"}`
                }
              >
                {item}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Mobile Menu Button */}
        <button
          onClick={toggleMenu}
          type="button"
          className="relative z-50 md:hidden p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white cursor-pointer select-none"
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        {/* Desktop Buttons */}
        <div className="hidden md:flex items-center gap-4">
          <motion.button
            onClick={() => setIsDark(!isDark)}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.9 }}
            className="relative flex h-11 w-11 items-center justify-center rounded-full
             border border-slate-200 dark:border-slate-700
             bg-white/80 dark:bg-slate-900/80
             backdrop-blur-md shadow-md
             transition-colors duration-300"
          >
            <AnimatePresence mode="wait">
              {isDark ? (
                <motion.div
                  key="sun"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Sun className="text-yellow-400" size={20} />
                </motion.div>
              ) : (
                <motion.div
                  key="moon"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Moon className="text-slate-700 dark:text-slate-200" size={20} />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
          <button
            onClick={() => openAuth('login')}
            className="text-slate-800 dark:text-white font-semibold hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-500"
          >
            Log In
          </button>

          <button
            onClick={() => openAuth('signup')}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2 rounded-full shadow-md transform hover:-translate-y-0.5 transition-all"
          >
            Sign Up
          </button>
        </div>

      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="absolute top-full left-0 w-full md:hidden bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 shadow-2xl"
          >
            <div className="px-6 py-6 flex flex-col gap-3">

              {["Home", "Subjects", "About"].map((item) => (
                <NavLink
                  key={item}
                  to={
                    item === "Home"
                      ? "/"
                      : item === "Subjects"
                        ? "/courses"
                        : "/about"
                  }
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    `px-4 py-3 rounded-xl font-semibold transition ${isActive
                      ? "bg-blue-600 text-white"
                      : "text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                    }`
                  }
                >
                  {item}
                </NavLink>
              ))}
              <button
                onClick={() => setIsDark(!isDark)}
                className="py-3 rounded-xl bg-slate-100 dark:bg-slate-800
             text-slate-900 dark:text-white font-semibold"
              >
                {isDark ? "☀️ Light Mode" : "🌙 Dark Mode"}
              </button>
              <button
                onClick={() => {
                  openAuth("login");
                  setMenuOpen(false);
                }}
                className="py-3 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-white"
              >
                Log In
              </button>

              <button
                onClick={() => {
                  openAuth("signup");
                  setMenuOpen(false);
                }}
                className="py-3 rounded-xl bg-blue-600 text-white"
              >
                Sign Up
              </button>

            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </nav>
  );
}

export default Navbar;