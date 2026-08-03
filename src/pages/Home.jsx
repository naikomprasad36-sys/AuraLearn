// import React from 'react'
// import { Link } from 'react-router-dom'

// function Home () {
//   return (
//     <div className="animate-page min-h-screen flex flex-col items-center justify-center text-center px-4 pt-20">
//       <h2 className="text-5xl md:text-6xl font-black tracking-tight text-slate-900 dark:text-white max-w-4xl leading-[1.15] mb-6 transition-colors duration-500">
//         Smart Study with Aura Lern <span className="block mt-2 bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent drop-shadow-sm">Everything You Need to Study, All in One Place</span>
//       </h2>
      
//       <p className="text-slate-500 dark:text-slate-400 text-lg md:text-xl max-w-2xl font-medium leading-relaxed mb-10 transition-colors duration-500">
//         Stop searching across multiple websites.
// Get all your study resources organized in one platform.
//       </p>
      
//       <Link to="/Courses">
//         <button className="bg-gradient-to-br from-blue-600 to-cyan-500 text-white font-bold text-lg px-10 py-4 rounded-full shadow-lg hover:shadow-cyan-500/30 transform hover:scale-105 active:scale-95 transition-all duration-300">
//           Start Learning Now
//         </button>
//       </Link>
//     </div>
//   )
// }

// export default Home;





import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

function Home() {
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center text-center px-4 pt-20 overflow-hidden bg-slate-50 dark:bg-slate-950 transition-colors duration-500">
      
      {/* Professional Background Image with Soft Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=2000&q=80"
          alt="Study Background"
          className="w-full h-full object-cover opacity-15 dark:opacity-20 transition-opacity duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-50/80 via-slate-50/95 to-slate-50 dark:from-slate-950/80 dark:via-slate-950/95 dark:to-slate-950" />
      </div>

      {/* Decorative Glowing Light Orbs */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-500/10 dark:bg-blue-600/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/4 right-10 w-72 h-72 bg-cyan-500/10 dark:bg-cyan-500/15 rounded-full blur-3xl pointer-events-none" />

      {/* Main Content (Original Text Preserved) */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative z-10 flex flex-col items-center justify-center"
      >
        <h2 className="text-5xl md:text-6xl font-black tracking-tight text-slate-900 dark:text-white max-w-4xl leading-[1.15] mb-6 transition-colors duration-500">
          Smart Study with Aura Lern <span className="block mt-2 bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent drop-shadow-sm">Everything You Need to Study, All in One Place</span>
        </h2>
        
        <p className="text-slate-500 dark:text-slate-400 text-lg md:text-xl max-w-2xl font-medium leading-relaxed mb-10 transition-colors duration-500">
          Stop searching across multiple websites.
          Get all your study resources organized in one platform.
        </p>
        
        <Link to="/Courses">
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-gradient-to-br from-blue-600 to-cyan-500 text-white font-bold text-lg px-10 py-4 rounded-full shadow-lg hover:shadow-cyan-500/30 transition-all duration-300 cursor-pointer"
          >
            Start Learning Now
          </motion.button>
        </Link>
      </motion.div>

    </div>
  );
}

export default Home;