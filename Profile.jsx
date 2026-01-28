import { useNavigate } from "react-router-dom";

export default function Profile() {
  const navigate = useNavigate();

  /* ===== mock data for now (later connect backend) ===== */
  const user = {
    name: "Shannon Lin",
    email: "shannon@email.com",
    role: "Student",
  };

  const stats = {
    aptitudeTests: 12,
    codingSolved: 8,
    accuracy: 82,
    bestScore: 9,
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 pb-32 p-6">

      <div className="max-w-5xl mx-auto space-y-8">

        {/* Back Button */}
        <button
          onClick={() => navigate("/dashboard")}
          className="text-[#085078] hover:text-[#9AE4CB] font-semibold mb-2 text-sm transition"
        >
          ← Back
        </button>

        {/* ================= HEADER ================= */}
        <h1 className="text-4xl font-black text-[#085078]\">Profile 👤</h1>

        {/* ================= PROFILE CARD ================= */}
        <div className="bg-white/70 backdrop-blur-md rounded-3xl shadow-2xl p-10 flex items-center gap-10 border border-[#9AE4CB]/30\">

          {/* avatar */}
          <div className="w-28 h-28 rounded-full bg-gradient-to-br from-[#085078] to-[#9AE4CB] text-white flex items-center justify-center text-4xl font-black shadow-lg flex-shrink-0\">
            {user.name.charAt(0)}
          </div>

          {/* info */}
          <div className="flex-1">
            <h2 className="text-3xl font-black text-[#085078] mb-2\">{user.name}</h2>
            <p className="text-[#085078]/60 text-lg mb-1\">{user.email}</p>
            <p className="text-sm font-bold text-white bg-[#085078]/50 inline-block px-3 py-1 rounded-full\">{user.role}</p>
          </div>

          {/* edit btn */}
          <button
            onClick={() => navigate("/settings")}
            className="bg-gradient-to-r from-[#085078] to-[#9AE4CB] hover:shadow-lg text-white px-6 py-3 rounded-lg font-bold transition-all transform hover:scale-105"
          >
            Edit Profile
          </button>

        </div>

        {/* ================= STATS ================= */}
        <div>
          <h3 className="text-2xl font-black text-white mb-6">Your Statistics</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <StatCard title="Aptitude Tests" value={stats.aptitudeTests} color="from-blue-500 to-cyan-500" />
            <StatCard title="Coding Solved" value={stats.codingSolved} color="from-green-500 to-emerald-500" />
            <StatCard title="Accuracy" value={`${stats.accuracy}%`} color="from-yellow-500 to-orange-500" />
            <StatCard title="Best Score" value={`${stats.bestScore}/10`} color="from-purple-500 to-pink-500" />
          </div>
        </div>

        {/* ================= ACTIONS ================= */}
        <div className="bg-white/10 backdrop-blur-md rounded-3xl shadow-2xl p-10 space-y-4 border border-white/20">
          <h3 className="text-xl font-bold text-white mb-6">Quick Actions</h3>

          <button
            onClick={() => navigate("/dashboard")}
            className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 rounded-xl font-bold hover:shadow-lg transition transform hover:scale-105"
          >
            Go to Dashboard
          </button>

          <button
            onClick={() => navigate("/settings")}
            className="w-full bg-white/20 hover:bg-white/30 text-white py-3 rounded-xl font-bold transition border border-white/20"
          >
            Edit Settings
          </button>

          <button
            onClick={() => navigate("/login")}
            className="w-full bg-red-600/30 hover:bg-red-600/50 text-red-200 py-3 rounded-xl font-bold transition border border-red-500/30"
          >
            Logout
          </button>

        </div>

      </div>
    </div>
  );
}

/* ================= REUSABLE ================= */

function StatCard({ title, value, color }) {
  return (
    <div className={`bg-gradient-to-br ${color} rounded-2xl shadow-lg p-8 text-white text-center transform hover:scale-105 transition-all`}>
      <p className="text-white/80 text-sm font-semibold mb-2">{title}</p>
      <h3 className="text-3xl font-black">{value}</h3>
    </div>
  );
}
