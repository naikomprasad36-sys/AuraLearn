// import React, { useState } from 'react';
// import { courses } from '../Data';
// import { useNavigate } from 'react-router-dom';

// const Courses = () => {
//   const navigate = useNavigate();
//   const [search, setSearch] = useState("");

//   const filteredCourses = courses.filter((item) => {
//     const value = search.toLowerCase();

//     return (
//       item.title.toLowerCase().includes(value) ||
//       item.shortName.toLowerCase().includes(value) ||
//       item.code.includes(value)
//     );
//   });

//   return (
//     <div className="pt-24 pb-24 min-h-screen">
//       <div className="max-w-6xl mx-auto px-6">

//         {/* Heading */}
//         <div className="mb-8">
//           <h3 className="text-4xl font-black mb-2 text-slate-900 dark:text-white">
//             Information Technology Courses
//           </h3>

//           <p className="text-slate-500 dark:text-slate-400">
//             Access unit notes, syllabus, question papers, and revision resources.
//           </p>
//         </div>

//         {/* Search Bar */}
//         <div className="mb-10">
//           <div className="relative">

//             <input
//               type="text"
//               placeholder="Search by Subject Name, Short Name or Code..."
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//               className="w-full rounded-2xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 py-4 pl-12 pr-5 text-slate-900 dark:text-white shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
//             />

//             <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xl">
//               🔍
//             </span>

//           </div>
//         </div>

//         {/* No Result */}
//         {filteredCourses.length === 0 ? (

//           <div className="text-center py-24">
//             <h2 className="text-3xl font-bold text-slate-800 dark:text-white">
//               😔 No Subject Found
//             </h2>

//             <p className="mt-3 text-slate-500 dark:text-slate-400">
//               Try searching with Subject Name, Short Name or Subject Code.
//             </p>
//           </div>

//         ) : (

//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

//             {filteredCourses.map((item) => (

//               <div
//                 key={item.id}
//                 onClick={() => navigate(`/courses/${item.id}`)}
//                 className="group cursor-pointer bg-white dark:bg-slate-800 rounded-2xl shadow-md hover:shadow-2xl transition-all duration-500 overflow-hidden transform hover:-translate-y-2 border border-slate-200 dark:border-slate-700 flex flex-col justify-between"
//               >

//                 <div>

//                   {/* Image */}
//                   <div className="relative aspect-[16/10] overflow-hidden">

//                     <img
//                       src={item.image}
//                       alt={item.title}
//                       className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
//                     />

//                     <div className="absolute top-4 right-4 bg-slate-900/90 text-cyan-400 px-3 py-1 rounded-lg text-xs font-bold">
//                       CODE : {item.code}
//                     </div>

//                   </div>

//                   {/* Content */}
//                   <div className="p-6">

//                     <div className="flex justify-between items-center mb-3">

//                       <span className="px-2.5 py-1 rounded-md text-xs font-black bg-blue-100 text-blue-600 dark:bg-blue-900/40 dark:text-blue-400 uppercase">
//                         {item.shortName}
//                       </span>

//                       <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
//                         {item.branch}
//                       </span>

//                     </div>

//                     <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-3 group-hover:text-blue-600 transition-colors">
//                       {item.title}
//                     </h4>

//                     <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2">
//                       {item.description}
//                     </p>

//                   </div>

//                 </div>

//                 {/* Footer */}
//                 <div className="px-6 pb-6">

//                   <div className="flex justify-between items-center border-t border-slate-200 dark:border-slate-700 pt-4">

//                     <div>

//                       <p className="text-xs font-bold text-slate-900 dark:text-white">
//                         {item.year}
//                       </p>

//                       <p className="text-[11px] text-slate-500">
//                         {item.semester}
//                       </p>

//                     </div>

//                     <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-4 py-2 rounded-lg text-sm">
//                       Study Material →
//                     </button>

//                   </div>

//                 </div>

//               </div>

//             ))}

//           </div>

//         )}

//       </div>
//     </div>
//   );
// };

// export default Courses;


import React, { useState } from 'react';
import { courses } from '../data/Data';
import { useNavigate } from 'react-router-dom';

const Courses = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  // Search filter matching title, shortName, or course code
  const filteredCourses = courses.filter((item) => {
    const value = search.toLowerCase().trim();

    return (
      item.title?.toLowerCase().includes(value) ||
      item.shortName?.toLowerCase().includes(value) ||
      item.code?.toString().toLowerCase().includes(value)
    );
  });

  return (
    <div className="animate-page pt-24 pb-24 min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-500">
      <div className="max-w-6xl mx-auto px-6">

        {/* Heading */}
        <div className="mb-8">
          <h3 className="text-4xl font-black mb-2 text-slate-900 dark:text-white">
            Explore Diploma Subjects
          </h3>

          <p className="text-slate-500 dark:text-slate-400">
            Access unit notes, syllabus, question papers, and revision resources.
          </p>
        </div>

        {/* Search Bar */}
        <div className="mb-10 max-w-xl">
          <div className="relative flex items-center">

            <span className="absolute left-4 text-slate-400 text-lg pointer-events-none">
              🔍
            </span>

            <input
              type="text"
              placeholder="Search by Subject Name, Short Name or Code..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-2xl border border-slate-300 dark:border-slate-800 bg-white dark:bg-slate-900 py-3.5 pl-11 pr-12 text-slate-900 dark:text-white shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm font-medium transition-all"
            />

            {/* Clear Search Button */}
            {search && (
              <button
                onClick={() => setSearch("")}
                className="absolute right-3.5 text-xs font-bold text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 bg-slate-100 dark:bg-slate-800 px-2.5 py-1 rounded-lg transition-colors cursor-pointer"
              >
                Clear
              </button>
            )}

          </div>
        </div>

        {/* Empty State */}
        {filteredCourses.length === 0 ? (

          <div className="text-center py-20 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 max-w-xl mx-auto">
            <h2 className="text-2xl font-bold text-slate-800 dark:text-white">
              😔 No Subject Found
            </h2>

            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              Try searching with short names like <span className="font-semibold text-blue-500">OSY</span> or code <span className="font-semibold text-blue-500">315319</span>.
            </p>
          </div>

        ) : (

          /* Subject Cards Grid */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

            {filteredCourses.map((item) => (

              <div
                key={item.id}
                onClick={() => navigate(`/courses/${item.id}`)}
                className="group cursor-pointer bg-white dark:bg-slate-900 rounded-2xl shadow-sm hover:shadow-2xl transition-all duration-300 overflow-hidden border border-slate-200 dark:border-slate-800 flex flex-col justify-between transform hover:-translate-y-1.5"
              >

                <div>

                  {/* Image & Subject Code Badge */}
                  <div className="relative aspect-[16/10] overflow-hidden bg-slate-100 dark:bg-slate-800">

                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />

                    <div className="absolute top-4 right-4 bg-slate-900/90 backdrop-blur-sm text-cyan-400 px-3 py-1 rounded-xl text-xs font-mono font-bold border border-slate-700/50 shadow-sm">
                      CODE : {item.code}
                    </div>

                  </div>

                  {/* Content Body */}
                  <div className="p-6">

                    <div className="flex justify-between items-center mb-3">

                      <span className="px-2.5 py-1 rounded-md text-xs font-black bg-blue-100 text-blue-600 dark:bg-blue-900/40 dark:text-blue-400 uppercase tracking-wider">
                        {item.shortName}
                      </span>

                      <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                        {item.branch}
                      </span>

                    </div>

                    <h4 className="text-xl font-bold text-slate-900 dark:text-white leading-snug mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {item.title}
                    </h4>

                    <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2">
                      {item.description}
                    </p>

                  </div>

                </div>

                {/* Footer */}
                <div className="px-6 pb-6 pt-0">

                  <div className="flex justify-between items-center border-t border-slate-100 dark:border-slate-800 pt-4">

                    <div>

                      <p className="text-xs font-bold text-slate-900 dark:text-slate-200">
                        {item.year}
                      </p>

                      <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                        {item.semester}
                      </p>

                    </div>

                    <span className="bg-blue-600 group-hover:bg-blue-700 text-white font-bold px-4 py-2 rounded-lg text-xs transition-colors hover:bg-blue-700
hover:-translate-y-0.5">
                      Study Material →
                    </span>

                  </div>

                </div>

              </div>

            ))}

          </div>

        )}

      </div>
    </div>
  );
};

export default Courses;