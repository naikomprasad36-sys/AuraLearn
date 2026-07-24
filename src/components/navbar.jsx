import { NavLink, Link } from "react-router-dom";

function Navbar({ isDark, setIsDark, openAuth }) {
  return (
    <nav className="fixed top-0 left-0 w-full bg-white/80 dark:bg-slate-950/80 backdrop-blur-md shadow-sm py-4 z-50 transition-colors duration-500 border-b border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6">
        
        {/* Animated Logo */}
        <Link to="/" className="flex items-center gap-3 text-slate-900 dark:text-white group transition-colors duration-500">
          <div className="relative w-8 h-8 flex justify-center items-center">
            <img 
              src="/favicon.png" 
              alt="logo" 
              className="absolute w-full h-full transition-all duration-500 group-hover:rotate-[15deg] group-hover:scale-110 group-hover:opacity-80" 
            />
          </div>
          <h1 className="text-2xl font-bold tracking-tight">
            <span className="text-blue-600 dark:text-blue-500 transition-colors duration-500">Aura </span>Lern
          </h1>
        </Link>

        {/* Navigation Links */}
        <ul className="hidden md:flex items-center gap-10">
          {['Home', 'Courses', 'About'].map((item) => (
            <li key={item}>
              <NavLink 
                to={item === 'Home' ? '/' : `/${item.toLowerCase()}`} 
                className={({ isActive }) => 
                  `font-bold transition-all duration-300 hover:text-blue-600 hover:-translate-y-1 inline-block ${isActive ? "text-blue-600 dark:text-blue-400" : "text-slate-600 dark:text-slate-300"}`
                }
              >
                {item}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-4">
          {/* THEME TOGGLE BUTTON */}
          <button 
            onClick={() => setIsDark(!isDark)}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-yellow-400 hover:scale-110 transition-all duration-500 shadow-inner"
          >
            {isDark ? '☀️' : '🌙'}
          </button>

          <button onClick={() => openAuth('login')} className="hidden md:block text-slate-800 dark:text-white font-semibold hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-500">
            Log In
          </button>
          
          <button onClick={() => openAuth('signup')} className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2 rounded-full shadow-md transform hover:-translate-y-0.5 transition-all">
            Sign Up
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;