import { useNavigate } from "react-router-dom";

export default function HRRound() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center p-6">

      <div className="bg-white/70 backdrop-blur-md rounded-2xl shadow-2xl p-10 w-96 text-center border border-[#9AE4CB]/30">

        <h1 className="text-2xl font-bold mb-6 text-[#085078]">HR Interview Round 💼</h1>

        <div className="space-y-4">

          <button
            onClick={() => navigate("/hr/simple")}
            className="w-full bg-gradient-to-r from-[#085078] to-[#9AE4CB] text-white py-3 rounded-lg font-semibold hover:shadow-lg transition transform hover:scale-105"
          >
            🎤 Simple Mode
          </button>

          <button
            onClick={() => navigate("/hr/vr")}
            className="w-full bg-gradient-to-r from-[#085078] to-[#9AE4CB] text-white py-3 rounded-lg font-semibold hover:shadow-lg transition transform hover:scale-105"
          >
            🥽 VR Mode
          </button>

        </div>
      </div>
    </div>
  );
}
