import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const MaterialCard = ({ item, courseId }) => {
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);

  // Background scroll lock
  useEffect(() => {
    if (showModal) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [showModal]);

  const openPdf = (pdfUrl) => {
    setShowModal(false);
    navigate('/pdf', {
      state: {
        pdf: pdfUrl,
        courseId: courseId,
      },
    });
  };

  const handleCardClick = () => {
    if (item.units || item.papers) {
      setShowModal(true);
    } else if (item.pdf) {
      openPdf(item.pdf);
    }
  };

  return (
    <>
      {/* Subject Material Button */}
      <button
        onClick={handleCardClick}
        className="group w-full bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-xl dark:hover:shadow-blue-900/10 transform hover:-translate-y-1 transition-all duration-300 cursor-pointer flex items-center gap-5 text-left"
      >
        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl shadow-sm flex-shrink-0 ${item.color}`}>
          {item.icon}
        </div>
        <div>
          <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
            {item.title}
          </h3>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 font-medium">
            {item.desc}
          </p>
        </div>
      </button>

      {/* Animated Fixed Screen Center Pop-up Card */}
      <AnimatePresence>
        {showModal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setShowModal(false)}
            className="fixed inset-0 z-[9999] bg-slate-950/70 backdrop-blur-md flex items-center justify-center p-4"
          >
            {/* Pop-up Box Animation (Scale & Fade) */}
            <motion.div 
              initial={{ scale: 0.85, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.85, opacity: 0, y: 15 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              onClick={(e) => e.stopPropagation()} 
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 w-full max-w-md rounded-3xl p-6 shadow-2xl"
            >
              {/* Header */}
              <div className="flex justify-between items-center mb-5 pb-3 border-b border-slate-100 dark:border-slate-800">
                <h3 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
                  <span>{item.icon}</span> Select {item.units ? 'Unit' : 'Paper'}
                </h3>
                <button
                  onClick={() => setShowModal(false)}
                  className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white flex items-center justify-center text-sm font-bold transition-colors cursor-pointer"
                >
                  ✕
                </button>
              </div>

              {/* List of Units / Question Papers */}
              <div className="space-y-2.5 max-h-72 overflow-y-auto pr-1">
                {item.units?.map((u, idx) => (
                  <motion.button
                    whileHover={{ scale: 1.02, x: 3 }}
                    whileTap={{ scale: 0.98 }}
                    key={idx}
                    onClick={() => openPdf(u.pdf)}
                    className="w-full text-left p-3.5 bg-slate-50 dark:bg-slate-800/60 hover:bg-blue-600 hover:text-white dark:hover:bg-blue-600 rounded-xl font-semibold text-slate-800 dark:text-slate-200 transition-colors text-sm flex justify-between items-center group cursor-pointer"
                  >
                    <span>{u.name}</span>
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity">→</span>
                  </motion.button>
                ))}

                {item.papers?.map((p, idx) => (
                  <motion.button
                    whileHover={{ scale: 1.02, x: 3 }}
                    whileTap={{ scale: 0.98 }}
                    key={idx}
                    onClick={() => openPdf(p.pdf)}
                    className="w-full text-left p-3.5 bg-slate-50 dark:bg-slate-800/60 hover:bg-blue-600 hover:text-white dark:hover:bg-blue-600 rounded-xl font-semibold text-slate-800 dark:text-slate-200 transition-colors text-sm flex justify-between items-center group cursor-pointer"
                  >
                    <span>{p.season}</span>
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity">→</span>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default MaterialCard;