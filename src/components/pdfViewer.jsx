import { useLocation } from "react-router-dom";
import { useNavigate } from "react-router-dom";

const PdfViewer = () => {
  const { state } = useLocation();
  const navigate = useNavigate();

  return (
    <div className="w-full h-screen">
       <button
          onClick={() => navigate(-1)}
          className="absolute top-24 left-6 md:left-12 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white px-5 py-2 rounded-full font-bold flex items-center gap-2 transition-all transform hover:-translate-x-1"
        >
          <span>←</span>Go Back
        </button>
      <iframe
        src={state.pdf}
        width="100%"
        height="100%"
        title="PDF Viewer"
      />
    </div>
  );
};

export default PdfViewer;