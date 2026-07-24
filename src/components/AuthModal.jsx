import React from 'react';

function AuthModal({ type, setType, close }) {
  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[999] flex justify-center items-center p-4 animate-page">
      <div className="bg-white dark:bg-slate-900 w-full max-w-md rounded-3xl p-8 shadow-2xl relative transition-colors duration-500 border border-slate-200 dark:border-slate-800">
        
        <button onClick={close} className="absolute top-4 right-4 text-slate-400 hover:text-red-500 text-3xl font-bold transition-colors">×</button>

        <h2 className="text-3xl font-black mb-6 text-slate-900 dark:text-white text-center transition-colors duration-500">
          {type === 'login' ? 'Welcome Back!' : 'Join Aura'}
        </h2>

        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          {type === 'signup' && (
            <input type="text" placeholder="Full Name" className="w-full px-4 py-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white border-none focus:ring-2 focus:ring-blue-500 outline-none transition-colors duration-500 placeholder-slate-400 dark:placeholder-slate-500" />
          )}
          <input type="email" placeholder="Email Address" className="w-full px-4 py-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white border-none focus:ring-2 focus:ring-blue-500 outline-none transition-colors duration-500 placeholder-slate-400 dark:placeholder-slate-500" />
          <input type="password" placeholder="Password" className="w-full px-4 py-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white border-none focus:ring-2 focus:ring-blue-500 outline-none transition-colors duration-500 placeholder-slate-400 dark:placeholder-slate-500" />
          
          <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl transition-all transform hover:scale-[1.02] shadow-lg mt-2">
            {type === 'login' ? 'Log In' : 'Sign Up'}
          </button>
        </form>

        <p className="mt-6 text-center text-slate-500 dark:text-slate-400 font-medium transition-colors duration-500">
          {type === 'login' ? "Don't have an account? " : "Already have an account? "}
          <span className="text-blue-600 dark:text-blue-400 cursor-pointer hover:underline" onClick={() => setType(type === 'login' ? 'signup' : 'login')}>
            {type === 'login' ? 'Sign Up' : 'Log In'}
          </span>
        </p>
      </div>
    </div>
  );
}

export default AuthModal;