import React from 'react'
import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <div className="animate-page min-h-screen flex flex-col items-center justify-center text-center px-4 pt-20">
      <h1 className="text-9xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500 mb-4 tracking-tighter">404</h1>
      <h2 className="text-3xl font-bold mb-6">Oops! Page Not Found</h2>
      <p className="text-slate-500 dark:text-slate-400 mb-10 text-lg max-w-md">
        The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
      </p>
      <Link to="/">
        <button className="bg-blue-600 hover:bg-cyan-500 text-white font-bold px-8 py-3 rounded-full transform hover:scale-105 transition-all duration-300 shadow-lg">
          Go Back to Home
        </button>
      </Link>
    </div>
  )
}

export default NotFound;