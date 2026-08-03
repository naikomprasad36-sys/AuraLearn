

// import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
// import { Document, Page, pdfjs } from "react-pdf";
// import { useState, useEffect, useRef } from "react";

// // Configure PDF.js worker
// pdfjs.GlobalWorkerOptions.workerSrc = new URL(
//   "pdfjs-dist/build/pdf.worker.min.mjs",
//   import.meta.url
// ).toString();

// const PdfViewer = () => {
//   const { state } = useLocation();
//   console.log("Received State:", state);
//   const navigate = useNavigate();
//   const [searchParams] = useSearchParams();

//   // PDF URL व Course ID शोधणे
//   const pdfUrl = searchParams.get("pdf") || state?.pdf;
//   const courseId = searchParams.get("courseId") || state?.courseId;

//   const [numPages, setNumPages] = useState(0);
//   const [currentPage, setCurrentPage] = useState(1);
//   const [zoom, setZoom] = useState(1);
//   const [pageWidth, setPageWidth] = useState(800);
//   const [copied, setCopied] = useState(false);

//   const pageRefs = useRef({});

//   // Screen size नुसार Width एडजस्ट करणे
//   useEffect(() => {
//     const updateWidth = () => {
//       if (window.innerWidth < 768) {
//         setPageWidth(window.innerWidth - 32);
//       } else {
//         setPageWidth(Math.min(window.innerWidth * 0.65, 900));
//       }
//     };

//     updateWidth();
//     window.addEventListener("resize", updateWidth);
//     return () => window.removeEventListener("resize", updateWidth);
//   }, []);

//   // Scroll करताना auto page counter
//   useEffect(() => {
//     if (numPages === 0) return;

//     const observer = new IntersectionObserver(
//       (entries) => {
//         entries.forEach((entry) => {
//           if (entry.isIntersecting) {
//             const pageNum = Number(entry.target.getAttribute("data-page-number"));
//             if (pageNum) setCurrentPage(pageNum);
//           }
//         });
//       },
//       { threshold: 0.3 }
//     );

//     Object.values(pageRefs.current).forEach((el) => {
//       if (el) observer.observe(el);
//     });

//     return () => observer.disconnect();
//   }, [numPages]);

//   const onDocumentLoadSuccess = ({ numPages }) => {
//     setNumPages(numPages);
//   };

//   const scrollToPage = (pageIndex) => {
//     const targetPage = pageRefs.current[pageIndex];
//     if (targetPage) {
//       targetPage.scrollIntoView({ behavior: "smooth", block: "start" });
//     }
//   };

//   // Share Functionality: मेसेज आणि लिंक एकत्र शेअर/कॉपी होईल
//   const handleShare = async () => {
//     console.log("Course ID:", courseId);
//     console.log("Current URL:", window.location.href);
//     console.log("Origin:", window.location.origin);
//     console.log("Pathname:", window.location.pathname);
//     const baseUrl = `${window.location.protocol}//${window.location.host}`;

//     // १. शेअर करायची मूळ लिंक
//     const shareableUrl = `${window.location.origin}${window.location.pathname}#/courses/${courseId}`;
//     console.log("Share URL:", shareableUrl);
//     // २. मेसेज आणि लिंक एकत्र जोडणे
//     const shareTitle = "Aura Learn Course";
//     const shareText = "Aura Learn वरील हा कोर्स नक्की पहा!";
//     const fullShareMessage = `${shareText}\n${shareableUrl}`;

//     // ३. Native Share API (Mobile Devices)
//     if (navigator.share) {
//       try {
//         await navigator.share({
//           title: "Aura Learn Course",
//           text: shareText,
//           url: shareableUrl,
//         });
//       } catch (error) {
//         console.log("Sharing cancelled or failed", error);
//       }
//     } else {
//       try {
//         await navigator.clipboard.writeText(fullShareMessage);
//         setCopied(true);
//         setTimeout(() => setCopied(false), 2000);
//       } catch (err) {
//         console.error("Failed to copy link:", err);
//       }
//     }
//   };

//   if (!pdfUrl) {
//     return (
//       <div className="min-h-screen bg-slate-900 text-white flex flex-col items-center justify-center p-6 text-center">
//         <div className="p-4 rounded-full bg-slate-800 text-red-400 mb-4">
//           <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
//           </svg>
//         </div>
//         <h2 className="text-2xl font-bold mb-2">Document Not Found</h2>
//         <p className="text-slate-400 mb-6 max-w-sm">Please go back and select a valid PDF to view.</p>
//         <button
//           onClick={() => navigate(-1)}
//           className="bg-indigo-600 hover:bg-indigo-500 text-white font-medium px-6 py-2.5 rounded-lg transition-colors shadow-lg shadow-indigo-500/20"
//         >
//           Go Back
//         </button>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col selection:bg-indigo-500 selection:text-white">

//       {/* Sticky Header */}
//       <header className="sticky top-0 z-50 bg-slate-900/90 backdrop-blur-md border-b border-slate-800 px-4 py-3 shadow-lg">
//         <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">

//           {/* Back Button */}
//           <button
//             onClick={() => navigate(-1)}
//             className="inline-flex items-center gap-2 text-sm font-medium text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700/80 border border-slate-700/60 px-4 py-2 rounded-lg transition-all active:scale-95 self-start sm:self-auto"
//           >
//             <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
//             </svg>
//             Back
//           </button>

//           {/* Zoom and Page Controls */}
//           <div className="flex flex-wrap items-center gap-3 justify-center">

//             {/* Zoom */}
//             <div className="flex items-center bg-slate-800/90 rounded-lg border border-slate-700/60 p-1 shadow-sm">
//               <button
//                 onClick={() => setZoom((z) => Math.max(0.5, z - 0.2))}
//                 className="p-1.5 hover:bg-slate-700/60 rounded text-slate-300 hover:text-white transition-colors disabled:opacity-40"
//                 title="Zoom Out"
//                 disabled={zoom <= 0.5}
//               >
//                 <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
//                 </svg>
//               </button>

//               <button
//                 onClick={() => setZoom(1)}
//                 className="px-2.5 py-1 text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-700/60 rounded transition-colors"
//                 title="Reset Zoom"
//               >
//                 {Math.round(zoom * 100)}%
//               </button>

//               <button
//                 onClick={() => setZoom((z) => Math.min(2.5, z + 0.2))}
//                 className="p-1.5 hover:bg-slate-700/60 rounded text-slate-300 hover:text-white transition-colors disabled:opacity-40"
//                 title="Zoom In"
//                 disabled={zoom >= 2.5}
//               >
//                 <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
//                 </svg>
//               </button>
//             </div>

//             <div className="h-4 w-px bg-slate-800 hidden sm:block" />

//             {/* Page Nav */}
//             <div className="flex items-center gap-2 bg-slate-800/90 rounded-lg border border-slate-700/60 p-1 shadow-sm">
//               <button
//                 disabled={currentPage <= 1}
//                 onClick={() => scrollToPage(currentPage - 1)}
//                 className="p-1.5 hover:bg-slate-700/60 rounded text-slate-300 hover:text-white transition-colors disabled:opacity-30"
//                 title="Previous Page"
//               >
//                 <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
//                 </svg>
//               </button>

//               <span className="text-xs font-medium text-slate-300 px-2 tracking-wide min-w-[70px] text-center">
//                 Page {currentPage} <span className="text-slate-500">of</span> {numPages || "--"}
//               </span>

//               <button
//                 disabled={currentPage >= numPages}
//                 onClick={() => scrollToPage(currentPage + 1)}
//                 className="p-1.5 hover:bg-slate-700/60 rounded text-slate-300 hover:text-white transition-colors disabled:opacity-30"
//                 title="Next Page"
//               >
//                 <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
//                 </svg>
//               </button>
//             </div>

//           </div>

//           {/* Share Button */}
//           <div className="self-end sm:self-auto">
//             <button
//               onClick={handleShare}
//               className="inline-flex items-center gap-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-500 px-4 py-2 rounded-lg transition-all shadow-md shadow-indigo-600/20 active:scale-95"
//             >
//               <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
//               </svg>
//               <span>{copied ? "Copied!" : "Share"}</span>
//             </button>
//           </div>

//         </div>
//       </header>

//       {/* Main Continuous Document View */}
//       <main className="flex-1 overflow-auto p-4 sm:p-8">
//         <Document
//           file={pdfUrl}
//           onLoadSuccess={onDocumentLoadSuccess}
//           loading={
//             <div className="flex flex-col items-center justify-center p-12 gap-3 text-slate-400">
//               <div className="w-8 h-8 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
//               <p className="text-sm font-medium">Loading document...</p>
//             </div>
//           }
//           error={
//             <div className="text-center p-8 bg-slate-800/50 rounded-xl border border-red-500/20 text-red-400">
//               <p className="font-semibold">Failed to load PDF</p>
//               <p className="text-xs mt-1 text-slate-400">Please check the PDF URL or try again later.</p>
//             </div>
//           }
//           className="flex flex-col gap-6"
//         >
//           {Array.from(new Array(numPages), (_, index) => {
//             const pageNum = index + 1;
//             return (
//               <div
//                 key={`page_${pageNum}`}
//                 data-page-number={pageNum}
//                 ref={(el) => (pageRefs.current[pageNum] = el)}
//                 className="w-fit mx-auto mb-6 shadow-2xl border border-slate-700/60 bg-white"
//               >
//                 <Page

//                   pageNumber={pageNum}
//                   width={pageWidth * zoom}
//                   devicePixelRatio={window.devicePixelRatio || 2}
//                   renderTextLayer={false}
//                   renderAnnotationLayer={false}
//                   loading={
//                     <div
//                       style={{ width: pageWidth * zoom, height: pageWidth * 1.3 * zoom }}
//                       className="bg-slate-800/20 flex items-center justify-center text-slate-500 text-xs font-mono"
//                     >
//                       Loading page {pageNum}...
//                     </div>
//                   }
//                 />
//               </div>
//             );
//           })}
//         </Document>
//       </main>

//     </div>
//   );
// };

// export default PdfViewer;




import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { Document, Page, pdfjs } from "react-pdf";
import { useState, useEffect, useRef } from "react";

// Configure PDF.js worker
pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url
).toString();

const PdfViewer = () => {
  const { state } = useLocation();
  console.log("Received State:", state);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  // PDF URL व Course ID शोधणे
  const pdfUrl = searchParams.get("pdf") || state?.pdf;
  const courseId = searchParams.get("courseId") || state?.courseId;

  const [numPages, setNumPages] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [zoom, setZoom] = useState(1);
  const [pageWidth, setPageWidth] = useState(800);
  const [copied, setCopied] = useState(false);

  const pageRefs = useRef({});

  // Screen size नुसार Width एडजस्ट करणे
  useEffect(() => {
    const updateWidth = () => {
      if (window.innerWidth < 768) {
        setPageWidth(window.innerWidth - 32);
      } else {
        setPageWidth(Math.min(window.innerWidth * 0.65, 900));
      }
    };

    updateWidth();
    window.addEventListener("resize", updateWidth);
    return () => window.removeEventListener("resize", updateWidth);
  }, []);

  // Scroll करताना auto page counter
  useEffect(() => {
    if (numPages === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const pageNum = Number(entry.target.getAttribute("data-page-number"));
            if (pageNum) setCurrentPage(pageNum);
          }
        });
      },
      { threshold: 0.3 }
    );

    Object.values(pageRefs.current).forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [numPages]);

  const onDocumentLoadSuccess = ({ numPages }) => {
    setNumPages(numPages);
  };

  // स्मूथ स्क्रोलिंग आणि पेज काउंटर अपडेट करण्यासाठी सुधारित फंक्शन
  const scrollToPage = (pageIndex) => {
    if (pageIndex < 1 || pageIndex > numPages) return;

    const targetPage = pageRefs.current[pageIndex];
    if (targetPage) {
      targetPage.scrollIntoView({ behavior: "smooth", block: "start" });
      setCurrentPage(pageIndex);
    }
  };

  // Share Functionality: मेसेज आणि लिंक एकत्र शेअर/कॉपी होईल
  const handleShare = async () => {
    console.log("Course ID:", courseId);
    console.log("Current URL:", window.location.href);
    console.log("Origin:", window.location.origin);
    console.log("Pathname:", window.location.pathname);

    // १. शेअर करायची मूळ लिंक
    const shareableUrl = `${window.location.origin}${window.location.pathname}#/courses/${courseId}`;
    console.log("Share URL:", shareableUrl);
    
    // २. मेसेज आणि लिंक एकत्र जोडणे
    const shareText = "Aura Learn वरील हा कोर्स नक्की पहा!";
    const fullShareMessage = `${shareText}\n${shareableUrl}`;

    // ३. Native Share API (Mobile Devices)
    if (navigator.share) {
      try {
        await navigator.share({
          title: "Aura Learn Course",
          text: shareText,
          url: shareableUrl,
        });
      } catch (error) {
        console.log("Sharing cancelled or failed", error);
      }
    } else {
      try {
        await navigator.clipboard.writeText(fullShareMessage);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch (err) {
        console.error("Failed to copy link:", err);
      }
    }
  };

  if (!pdfUrl) {
    return (
      <div className="min-h-screen bg-slate-900 text-white flex flex-col items-center justify-center p-6 text-center">
        <div className="p-4 rounded-full bg-slate-800 text-red-400 mb-4">
          <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        </div>
        <h2 className="text-2xl font-bold mb-2">Document Not Found</h2>
        <p className="text-slate-400 mb-6 max-w-sm">Please go back and select a valid PDF to view.</p>
        <button
          onClick={() => navigate(-1)}
          className="bg-indigo-600 hover:bg-indigo-500 text-white font-medium px-6 py-2.5 rounded-lg transition-colors shadow-lg shadow-indigo-500/20"
        >
          Go Back
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col selection:bg-indigo-500 selection:text-white">

      {/* Sticky Header */}
      <header className="sticky top-0 z-50 bg-slate-900/90 backdrop-blur-md border-b border-slate-800 px-4 py-3 shadow-lg">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">

          {/* Back Button */}
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700/80 border border-slate-700/60 px-4 py-2 rounded-lg transition-all active:scale-95 self-start sm:self-auto"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back
          </button>

          {/* Zoom and Page Controls */}
          <div className="flex flex-wrap items-center gap-3 justify-center">

            {/* Zoom Controls */}
            <div className="flex items-center bg-slate-800/90 rounded-lg border border-slate-700/60 p-1 shadow-sm">
              <button
                onClick={() => setZoom((z) => Math.max(0.5, z - 0.2))}
                className="p-1.5 hover:bg-slate-700/60 rounded text-slate-300 hover:text-white transition-colors disabled:opacity-40"
                title="Zoom Out"
                disabled={zoom <= 0.5}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                </svg>
              </button>

              <button
                onClick={() => setZoom(1)}
                className="px-2.5 py-1 text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-700/60 rounded transition-colors"
                title="Reset Zoom"
              >
                {Math.round(zoom * 100)}%
              </button>

              <button
                onClick={() => setZoom((z) => Math.min(2.5, z + 0.2))}
                className="p-1.5 hover:bg-slate-700/60 rounded text-slate-300 hover:text-white transition-colors disabled:opacity-40"
                title="Zoom In"
                disabled={zoom >= 2.5}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
              </button>
            </div>

            <div className="h-4 w-px bg-slate-800 hidden sm:block" />

            {/* Page Nav Controls */}
            <div className="flex items-center gap-2 bg-slate-800/90 rounded-lg border border-slate-700/60 p-1 shadow-sm">
              <button
                disabled={currentPage <= 1}
                onClick={() => scrollToPage(currentPage - 1)}
                className="p-1.5 hover:bg-slate-700/60 rounded text-slate-300 hover:text-white transition-colors disabled:opacity-30 disabled:pointer-events-none"
                title="Previous Page"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>

              <span className="text-xs font-medium text-slate-300 px-2 tracking-wide min-w-[70px] text-center">
                Page {currentPage} <span className="text-slate-500">of</span> {numPages || "--"}
              </span>

              <button
                disabled={numPages === 0 || currentPage >= numPages}
                onClick={() => scrollToPage(currentPage + 1)}
                className="p-1.5 hover:bg-slate-700/60 rounded text-slate-300 hover:text-white transition-colors disabled:opacity-30 disabled:pointer-events-none"
                title="Next Page"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>

          </div>

          {/* Share Button */}
          <div className="self-end sm:self-auto">
            <button
              onClick={handleShare}
              className="inline-flex items-center gap-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-500 px-4 py-2 rounded-lg transition-all shadow-md shadow-indigo-600/20 active:scale-95"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
              </svg>
              <span>{copied ? "Copied!" : "Share"}</span>
            </button>
          </div>

        </div>
      </header>

      {/* Main Continuous Document View */}
      <main className="flex-1 overflow-auto p-4 sm:p-8">
        <Document
          file={pdfUrl}
          onLoadSuccess={onDocumentLoadSuccess}
          loading={
            <div className="flex flex-col items-center justify-center p-12 gap-3 text-slate-400">
              <div className="w-8 h-8 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
              <p className="text-sm font-medium">Loading document...</p>
            </div>
          }
          error={
            <div className="text-center p-8 bg-slate-800/50 rounded-xl border border-red-500/20 text-red-400">
              <p className="font-semibold">Failed to load PDF</p>
              <p className="text-xs mt-1 text-slate-400">Please check the PDF URL or try again later.</p>
            </div>
          }
          className="flex flex-col gap-6"
        >
          {Array.from(new Array(numPages), (_, index) => {
            const pageNum = index + 1;
            return (
              <div
                key={`page_${pageNum}`}
                data-page-number={pageNum}
                ref={(el) => (pageRefs.current[pageNum] = el)}
                className="w-fit mx-auto mb-6 shadow-2xl border border-slate-700/60 bg-white"
              >
                <Page
                  pageNumber={pageNum}
                  width={pageWidth * zoom}
                  devicePixelRatio={window.devicePixelRatio || 2}
                  renderTextLayer={false}
                  renderAnnotationLayer={false}
                  loading={
                    <div
                      style={{ width: pageWidth * zoom, height: pageWidth * 1.3 * zoom }}
                      className="bg-slate-800/20 flex items-center justify-center text-slate-500 text-xs font-mono"
                    >
                      Loading page {pageNum}...
                    </div>
                  }
                />
              </div>
            );
          })}
        </Document>
      </main>

    </div>
  );
};

export default PdfViewer;