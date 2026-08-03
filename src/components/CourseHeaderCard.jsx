import React from 'react';

const CourseHeaderCard = ({ course }) => {
  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 md:p-10 shadow-2xl border border-slate-100 dark:border-slate-800 transition-colors duration-500 mb-10">
      <div className="flex flex-col md:flex-row justify-between md:items-end gap-6">
        <div>
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider">
              {course.shortName}
            </span>
            <span className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-3 py-1 rounded-full text-xs font-bold font-mono border border-slate-200 dark:border-slate-700">
              CODE: {course.code}
            </span>
            <span className="bg-cyan-100 dark:bg-cyan-900/30 text-cyan-600 dark:text-cyan-400 px-3 py-1 rounded-full text-xs font-bold">
              {course.branch}
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white tracking-tight leading-tight">
            {course.title}
          </h1>
        </div>

        <div className="flex flex-col items-start md:items-end flex-shrink-0 bg-slate-100 dark:bg-slate-800/80 px-5 py-3 rounded-2xl border border-slate-200 dark:border-slate-700/60">
          <span className="text-sm font-extrabold text-slate-900 dark:text-white">
            {course.year}
          </span>
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {course.semester}
          </span>
        </div>
      </div>

      <p className="mt-8 text-lg text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
        {course.description}
      </p>
    </div>
  );
};

export default CourseHeaderCard;