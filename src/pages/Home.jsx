import React from 'react'
import { Link } from 'react-router-dom'

function Home () {
  return (
    <div className="animate-page min-h-screen flex flex-col items-center justify-center text-center px-4 pt-20">
      <h2 className="text-5xl md:text-6xl font-black tracking-tight text-slate-900 dark:text-white max-w-4xl leading-[1.15] mb-6 transition-colors duration-500">
        Smart Study with Aura Lern <span className="block mt-2 bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent drop-shadow-sm">Everything You Need to Study, All in One Place</span>
      </h2>
      
      <p className="text-slate-500 dark:text-slate-400 text-lg md:text-xl max-w-2xl font-medium leading-relaxed mb-10 transition-colors duration-500">
        Stop searching across multiple websites.
Get all your study resources organized in one platform.
      </p>
      
      <Link to="/Courses">
        <button className="bg-gradient-to-br from-blue-600 to-cyan-500 text-white font-bold text-lg px-10 py-4 rounded-full shadow-lg hover:shadow-cyan-500/30 transform hover:scale-105 active:scale-95 transition-all duration-300">
          Start Learning Now
        </button>
      </Link>
    </div>
  )
}

export default Home;