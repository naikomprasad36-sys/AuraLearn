import React from 'react';
import { useNavigate } from 'react-router-dom';

const CourseBanner = ({ image, title }) => {
  const navigate = useNavigate();

  return (
    <div className="relative w-full h-[50vh] md:h-[60vh]">
      <img
        src={image}
        alt={title}
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900/60 via-slate-900/20 to-slate-900 dark:to-slate-950"></div>

      <button
        onClick={() => navigate('/courses')}
        className="absolute top-24 left-6 md:left-12 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white px-5 py-2 rounded-full font-bold flex items-center gap-2 transition-all transform hover:-translate-x-1 cursor-pointer"
      >
        <span>←</span> Back to Subjects
      </button>
    </div>
  );
};

export default CourseBanner;