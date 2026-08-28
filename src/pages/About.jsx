// import React from 'react'
// import { Link } from 'react-router-dom'

// function About() {
//   return (
//     <div className="animate-page min-h-screen flex flex-col md:flex-row items-center justify-between gap-12 px-6 py-16 max-w-6xl mx-auto pt-24">

//       <div className="flex-1 space-y-6 text-center md:text-left order-2 md:order-1">
//         <div className="space-y-2">
//           <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">
//             Hey, it's <span className="text-blue-600 transition-colors hover:text-cyan-500">Aura</span>
//           </h2>
//           <h4 className="text-xl font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
//             Trustable Platform of 10,000+ Students
//           </h4>
//         </div>

//         <div className="space-y-4 text-lg text-slate-600 dark:text-slate-300 font-medium leading-relaxed max-w-2xl">
//           <p>Beyond teaching code, we build careers. Gain the technical skills and professional mindset to own your future.</p>
//           <p>Most platforms just give you a certificate; we give you a career. Our curriculum is built entirely around real-world projects that get you hired.</p>
//         </div>

//         <Link to="/Courses" className="inline-block mt-4">
//           <button className="bg-blue-600 hover:bg-cyan-500 text-white font-bold px-8 py-3 rounded-lg shadow-md transform hover:-translate-y-1 hover:scale-105 active:scale-95 transition-all duration-300">
//             Let's Start
//           </button>
//         </Link>
//       </div>

//       <div className="flex-1 flex justify-center order-1 md:order-2">
//         <div className="relative group">
//           <div className="absolute -inset-2 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-full blur-lg opacity-40 group-hover:opacity-70 transition duration-500 animate-pulse"></div>
//           <img
//             src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQY-9IQK8H0Igo_FDRMzv7T8Lo06tz80IExoIlMAhyoFw&s=10"     
//             alt="profile" 
//             className="relative w-56 h-56 md:w-80 md:h-80 rounded-full object-cover border-4 border-white dark:border-slate-800 shadow-2xl transform group-hover:rotate-3 group-hover:scale-105 transition duration-500"
//           />
//         </div>
//       </div>
//     </div>
//   );
// }

// export default About;

import React, { useState } from 'react';
import { Link } from 'react-router-dom';

function About() {
  const [openFaq, setOpenFaq] = useState(null);

const stats = [
  { label: "Subject-wise Notes", value: "📘" },
  { label: "Previous Papers", value: "📄" },
  { label: "Study Materials", value: "📚" },
];

  const highlights = [
    " Subject - wise Notes",

" Previous Year Question Papers",

" Manuals & Model Answer Papers",

" Semester - wise Organized Resources"
  ];

  // Frequently Asked Questions
 const faqs = [
  {
    q: "What is Aura Lern?",
    a: "Aura Lern is a digital learning platform designed for Diploma and Polytechnic students. It provides notes, manuals, previous year question papers, model answer papers, syllabi, and other study resources in one place."
  },
  {
    q: "What study materials are available on Aura Lern?",
    a: "Aura Lern offers subject-wise notes, manuals, manual answer sheets, previous year question papers, model answer papers, syllabi, and other academic resources to help students prepare effectively."
  },
  {
    q: "How can I find study materials?",
    a: "You can quickly search for your subject or browse semester-wise resources to find the required notes, manuals, question papers, and other study materials."
  },
  {
    q: "Why was this platform created?",
    a: "Aura Lern was created to provide a centralized and organized platform for Diploma and Polytechnic students to access study materials easily, saving time and enhancing exam preparation."
  }
];
  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <section className="animate-page min-h-screen px-6 py-16 pt-28 max-w-7xl mx-auto space-y-24">

      {/* --- HERO / ABOUT SECTION --- */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16 items-center w-full">

        {/* Left Column: Content */}
        <div className="md:col-span-7 space-y-8 text-center md:text-left order-2 md:order-1">

          {/* Trust Badge */}
          <div className="inline-flex items-center gap-1 px-3.5 py-2 rounded-full text-xs md:text-sm font-semibold bg-blue-50 dark:bg-slate-800 text-white dark:text-cyan-400 border border-blue-200 dark:border-slate-700/60 shadow-sm">
            📚 Trusted Learning Platform for Diploma & Polytechnic Students
          </div>

          {/* Heading */}
          <div className="space-y-3">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 dark:text-white leading-tight"><span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent drop-shadow-sm">Everything</span> You Need to Study, All <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent drop-shadow-sm">in One Place</span></h1>

            <p className="text-lg md:text-xl font-medium text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
              Aura Lern is a learning platform for Diploma students. Notes, Manual answers, Pre year papers, Syllabi, and other study materials in one organized place saving you time and making exam preparation easier.
            </p>
          </div>

          {/* Key Value Points */}
          <ul className="space-y-3 text-slate-600 dark:text-slate-300 font-medium pt-1 text-left inline-block md:block">
            {highlights.map((point, index) => (
              <li key={index} className="flex items-center gap-3">
                <span className="flex-shrink-0 w-5 h-5 rounded-full bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 flex items-center justify-center font-bold text-xs">
                  ✓
                </span>
                {point}
              </li>
            ))}
          </ul>





        </div>

        {/* Right Column: Hero Image */}
        <div className="md:col-span-5 flex justify-center order-1 md:order-2">
          <div className="relative group">

            {/* Glow */}
            <div className="absolute -inset-2 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-full blur-xl opacity-40 group-hover:opacity-70 transition duration-500"></div>

            {/* Image */}
            <div className="relative w-72 h-72 sm:w-96 sm:h-96 rounded-full overflow-hidden ring-4 ring-white/10 shadow-2xl">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQY-9IQK8H0Igo_FDRMzv7T8Lo06tz80IExoIlMAhyoFw&s=10"
                alt="Aura Learning Platform"
                className="w-full h-full object-cover rounded-full group-hover:scale-105 group-hover:rotate-[5deg] transition duration-500"
              />
            </div>

          </div>
        </div>

      </div>

      {/* --- FAQ SECTION --- */}
      <div className="max-w-4xl mx-auto pt-10 border-t border-slate-200 dark:border-slate-800">
        <div className="text-center space-y-3 mb-10">
          <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-600 dark:text-slate-400 font-medium">
            Find answers to the most common questions about Aura Lern and accessing study resources.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border border-slate-200 dark:border-slate-800 rounded-xl bg-slate-50/50 dark:bg-slate-900/50 overflow-hidden transition"
            >
              <button
                onClick={() => toggleFaq(index)}
                className="w-full p-5 text-left font-bold text-slate-800 dark:text-white flex justify-between items-center gap-4 hover:text-blue-600 dark:hover:text-cyan-400 transition"
              >
                <span>{faq.q}</span>
                <span className="text-xl font-bold">
                  {openFaq === index ? "−" : "+"}
                </span>
              </button>

              {openFaq === index && (
                <div className="px-5 pb-5 text-slate-600 dark:text-slate-300 text-sm leading-relaxed border-t border-slate-100 dark:border-slate-800/80 pt-3">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
        {/* CTA Button */}
        <div className="w-full text-center p-10">
          <Link
            to="/Courses"
            className="inline-flex items-center justify-center bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white font-semibold px-8 py-3.5 rounded-xl shadow-lg shadow-blue-500/20 hover:shadow-cyan-500/30 transform hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 text-base"
          >
            Explore Resources
            <svg
              className="w-5 h-5 ml-2 -mr-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
        </div>
        {/* Quick Metrics */}
        <div className="flex items-center justify-center grid grid-cols-3 gap-4 pt-6 border-t border-slate-200 dark:border-slate-800 w-full text-center">
          {stats.map((stat, index) => (
            <div key={index} className="space-y-1">
              <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

      </div>

    </section>
  );
}

export default About;