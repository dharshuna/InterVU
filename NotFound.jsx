import { useNavigate } from "react-router-dom";

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center p-6">

      <div className="text-center bg-white/70 backdrop-blur-md rounded-2xl p-12 border border-[#9AE4CB]/30 max-w-md">

        {/* 404 */}
        <h1 className="text-7xl font-bold bg-gradient-to-r from-[#085078] to-[#9AE4CB] bg-clip-text text-transparent mb-4">
          404
        </h1>

        {/* message */}
        <h2 className="text-xl font-semibold mb-2 text-[#085078]">
          Page Not Found
        </h2>

        <p className="text-[#085078]/70 mb-6">
          Oops! The page you're looking for doesn't exist.
        </p>

        {/* buttons */}
        <div className="flex gap-3 justify-center">

          <button
            onClick={() => navigate("/dashboard")}
            className="bg-gradient-to-r from-[#085078] to-[#9AE4CB] text-white px-5 py-2 rounded-lg font-semibold hover:shadow-lg transition transform hover:scale-105"
          >
            Go Dashboard
          </button>

          <button
            onClick={() => navigate(-1)}
            className="bg-gradient-to-r from-slate-600 to-slate-700 text-white px-5 py-2 rounded-lg font-semibold hover:shadow-lg transition transform hover:scale-105"
          >
            Go Back
          </button>

        </div>
      </div>
    </div>
  );
}
