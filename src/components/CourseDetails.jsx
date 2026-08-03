// import React, { useEffect, useState } from 'react';
// import { useParams, useNavigate } from 'react-router-dom';
// import { courses } from '../data/Data';

// const CourseDetails = () => {
//   const { id } = useParams();
//   const navigate = useNavigate();
//   const [searchQuery, setSearchQuery] = useState('');

//   // Scroll to top when page opens
//   useEffect(() => {
//     window.scrollTo(0, 0);
//   }, []);

//   const course = courses.find((c) => String(c.id) === String(id));

//   if (!course) {
//     return (
//       <div className="min-h-screen flex items-center justify-center text-3xl font-bold dark:text-white">
//         Subject Not Found
//       </div>
//     );
//   }

//   // Filter study materials based on search query matching title, description, code, or shortName
//   const filteredMaterials = course.materials?.filter((item) => {
//     const query = searchQuery.toLowerCase().trim();
//     return (
//       item.title.toLowerCase().includes(query) ||
//       item.desc.toLowerCase().includes(query) ||
//       course.shortName.toLowerCase().includes(query) ||
//       course.code.toLowerCase().includes(query)
//     );
//   });

//   return (
//     <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-500 pb-20 animate-page">

//       {/* 1. Big Banner */}
//       <div className="relative w-full h-[50vh] md:h-[60vh]">
//         <img
//           src={course.image}
//           alt={course.title}
//           className="w-full h-full object-cover"
//         />

//         <div className="absolute inset-0 bg-gradient-to-b from-slate-900/60 via-slate-900/20 to-slate-900 dark:to-slate-950"></div>

//         <button
//   onClick={() => {
    
//       navigate("/courses");
    
//   }}
//   className="absolute top-24 left-6 md:left-12 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white px-5 py-2 rounded-full font-bold flex items-center gap-2 transition-all transform hover:-translate-x-1 cursor-pointer"
// >
//   <span>←</span> Back to Subjects
// </button>
//       </div>

//       <div className="relative -mt-32 max-w-6xl mx-auto px-6 z-10">

//         {/* Main Info Card */}
//         <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 md:p-10 shadow-2xl border border-slate-100 dark:border-slate-800 transition-colors duration-500 mb-10">
//           <div className="flex flex-col md:flex-row justify-between md:items-end gap-6">

//             {/* Title & Badges */}
//             <div>
//               <div className="flex flex-wrap items-center gap-3 mb-4">
//                 <span className="bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider">
//                   {course.shortName}
//                 </span>
//                 <span className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-3 py-1 rounded-full text-xs font-bold font-mono border border-slate-200 dark:border-slate-700">
//                   CODE: {course.code}
//                 </span>
//                 <span className="bg-cyan-100 dark:bg-cyan-900/30 text-cyan-600 dark:text-cyan-400 px-3 py-1 rounded-full text-xs font-bold">
//                   {course.branch}
//                 </span>
//               </div>
//               <h1 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white tracking-tight leading-tight">
//                 {course.title}
//               </h1>
//             </div>

//             {/* Year & Semester Badge */}
//             <div className="flex flex-col items-start md:items-end flex-shrink-0 bg-slate-100 dark:bg-slate-800/80 px-5 py-3 rounded-2xl border border-slate-200 dark:border-slate-700/60">
//               <span className="text-sm font-extrabold text-slate-900 dark:text-white">
//                 {course.year}
//               </span>
//               <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
//                 {course.semester}
//               </span>
//             </div>

//           </div>

//           <p className="mt-8 text-lg text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
//             {course.description}
//           </p>
//         </div>

//         {/* 2. Study Materials Header & Search Bar */}
//         <div className="space-y-6">
//           <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
//             <h2 className="text-2xl font-black text-slate-900 dark:text-white">
//               Included Study Materials
//             </h2>

//             {/* Search Input Box */}
//             <div className="relative w-full md:w-80">
//               <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-sm pointer-events-none">
//                 🔍
//               </span>
//               <input
//                 type="text"
//                 placeholder="Search material, code, or short name..."
//                 value={searchQuery}
//                 onChange={(e) => setSearchQuery(e.target.value)}
//                 className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50 shadow-sm text-sm font-medium transition-all"
//               />
//               {searchQuery && (
//                 <button
//                   onClick={() => setSearchQuery('')}
//                   className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded"
//                 >
//                   Clear
//                 </button>
//               )}
//             </div>
//           </div>

//           {/* Study Materials Grid */}
//           {filteredMaterials && filteredMaterials.length > 0 ? (
//             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//               {filteredMaterials.map((item) => (
//                 <button
//                   key={item.title}
//                   // onClick={() =>
//                   //   navigate("/pdf", {
//                   //     state: {
//                   //       pdf: item.pdf,
//                   //     },
//                   //   })
//                   // }
//                   onClick={() =>
//                     navigate("/pdf", {
//                       state: {
//                         pdf: item.pdf,
//                         courseId: course.id,
//                       },
//                     })
//                   }
//                   className="group bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-xl dark:hover:shadow-blue-900/10 transform hover:-translate-y-1 transition-all duration-300 cursor-pointer flex items-center gap-5 text-left"
//                 >
//                   {/* Floating Icon Box */}
//                   <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl shadow-sm flex-shrink-0 ${item.color}`}>
//                     {item.icon}
//                   </div>
//                   <div>
//                     <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
//                       {item.title}
//                     </h3>
//                     <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 font-medium">
//                       {item.desc}
//                     </p>
//                   </div>
//                 </button>
//               ))}
//             </div>
//           ) : (
//             /* Empty State */
//             <div className="text-center py-12 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800">
//               <p className="text-base font-bold text-slate-700 dark:text-slate-300">
//                 No materials found matching "{searchQuery}"
//               </p>
//               <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
//                 Try searching for notes, syllabus, PYQ, or manual answers.
//               </p>
//             </div>
//           )}
//         </div>

//       </div>
//     </div>
//   );
// };

// export default CourseDetails;

import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { courses } from '../data/Data';
import CourseBanner from '../components/CourseBanner';
import CourseHeaderCard from '../components/CourseHeaderCard';
import MaterialCard from '../components/MaterialCard';

// Grid List items animate karnyasaathi Variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1, // Each material card line-by-line animate hoil
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
};

const CourseDetails = () => {
  const { id } = useParams();
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const course = courses.find((c) => String(c.id) === String(id));

  if (!course) {
    return (
      <div className="min-h-screen flex items-center justify-center text-3xl font-bold dark:text-white">
        Subject Not Found
      </div>
    );
  }

  const filteredMaterials = course.materials?.filter((item) => {
    const query = searchQuery.toLowerCase().trim();
    return (
      item.title.toLowerCase().includes(query) ||
      item.desc.toLowerCase().includes(query) ||
      course.shortName.toLowerCase().includes(query) ||
      course.code.toLowerCase().includes(query)
    );
  });

  return (
    // Main Page Opening Animation
    <motion.div 
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-500 pb-20"
    >
      {/* 1. Banner Section */}
      <CourseBanner image={course.image} title={course.title} />

      <div className="relative -mt-32 max-w-6xl mx-auto px-6 z-10">
        
        {/* 2. Header Details Card */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <CourseHeaderCard course={course} />
        </motion.div>

        {/* 3. Materials Section */}
        <div className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <h2 className="text-2xl font-black text-slate-900 dark:text-white">
              Included Study Materials
            </h2>

            {/* Search Input Box */}
            <div className="relative w-full md:w-80">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-sm pointer-events-none">
                🔍
              </span>
              <input
                type="text"
                placeholder="Search material, code, or short name..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50 shadow-sm text-sm font-medium transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded cursor-pointer"
                >
                  Clear
                </button>
              )}
            </div>
          </div>

          {/* Staggered Material Cards Animation */}
          {filteredMaterials && filteredMaterials.length > 0 ? (
            <motion.div 
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filteredMaterials.map((item) => (
                <motion.div key={item.title} variants={itemVariants}>
                  <MaterialCard
                    item={item}
                    courseId={course.id}
                  />
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <div className="text-center py-12 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800">
              <p className="text-base font-bold text-slate-700 dark:text-slate-300">
                No materials found matching "{searchQuery}"
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Try searching for notes, syllabus, PYQ, or manual answers.
              </p>
            </div>
          )}
        </div>

      </div>
    </motion.div>
  );
};

export default CourseDetails;