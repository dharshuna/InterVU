import { useNavigate } from "react-router-dom";
import { useState } from "react";
import Layout from "./Layout";

export default function Dashboard() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const username = "Shannon";
  const readiness = 72;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 pb-24">

      {/* ================= SIDEBAR ================= */}
      <div
        className={`fixed top-0 left-0 h-full w-72 bg-gradient-to-b from-blue-100 to-blue-50 shadow-2xl p-8 z-50 transition-transform duration-300 border-r border-[#9AE4CB]
        ${open ? "translate-x-0" : "-translate-x-full"}`}
      >
        <h2 className="font-bold text-3xl text-[#085078] mb-12 flex items-center gap-2">
          🎯 InterVu
        </h2>

        <div className="space-y-2 text-[#085078]">

          <MenuItem label="👤 Profile" onClick={() => navigate("/profile")} />
          <MenuItem 
            label="📊 Analysis" 
            onClick={() => navigate("/analysis", {
              state: {
                type: "aptitude",
                questions: [
                  { q: "What is 2 + 2?", ans: "4", exp: "Basic arithmetic" },
                  { q: "What is the capital of France?", ans: "Paris", exp: "Geography" },
                  { q: "What is 10 × 5?", ans: "50", exp: "Multiplication" }
                ],
                answers: [
                  { correct: true, selected: "4" },
                  { correct: true, selected: "Paris" },
                  { correct: false, selected: "45" }
                ]
              }
            })}
          />
          <MenuItem label="⚙️ Settings" onClick={() => navigate("/settings")} />

          <div className="border-t border-[#9AE4CB]/40 my-4"></div>

          <MenuItem label="🚪 Logout" red onClick={() => navigate("/login")} />
        </div>
      </div>

      {/* ================= TOP BAR ================= */}
      <div className="flex justify-between items-center p-6 bg-white/60 backdrop-blur-md sticky top-0 z-40 border-b border-[#9AE4CB]/30">

        <button
          onClick={() => setOpen(!open)}
          className="text-3xl text-[#085078] hover:text-[#9AE4CB] transition"
        >
          ☰
        </button>

        <h1 className="text-2xl font-bold text-[#085078]">
          InterVu
        </h1>

        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#085078] to-[#9AE4CB] text-white flex items-center justify-center font-bold shadow-lg">
          {username.charAt(0)}
        </div>
      </div>

      {/* ================= WELCOME ================= */}
      <div className="px-6 pt-10 max-w-6xl mx-auto">

        <h1 className="text-4xl font-black text-[#085078] mb-2">
          Welcome back, {username}! 👋
        </h1>

        <p className="text-[#085078]/70">
          Practice aptitude, coding, and HR interviews to boost your placement readiness.
        </p>
      </div>

      {/* ================= QUICK ACTION CARDS ================= */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 px-6 mt-10 max-w-6xl mx-auto">

        <Card label="📚 Aptitude" onClick={() => navigate("/aptitude")} color="from-blue-500 to-cyan-500" />
        <Card label="💻 Coding" onClick={() => navigate("/coding")} color="from-green-500 to-emerald-500" />
        <Card label="🎤 HR Interview" onClick={() => navigate("/hr")} color="from-orange-500 to-red-500" />
        <Card label="📋 Weekly Test" onClick={() => navigate("/weekly-test")} color="from-indigo-500 to-purple-500" />

      </div>

      {/* ================= READINESS ================= */}
      <div className="mx-6 mt-12 max-w-6xl mx-auto">

        <div className="bg-gradient-to-r from-[#085078] to-[#9AE4CB] text-white rounded-3xl p-8 shadow-2xl border border-[#9AE4CB]/40 backdrop-blur-sm">

          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold">Career Readiness</h2>
            <span className="text-4xl font-bold">{readiness}%</span>
          </div>

          <div className="w-full bg-white/30 h-4 rounded-full backdrop-blur">
            <div
              className="bg-white h-4 rounded-full transition-all shadow-lg"
              style={{ width: `${readiness}%` }}
            />
          </div>

          <button
            onClick={() => navigate("/aptitude")}
            className="mt-6 bg-white text-purple-700 px-6 py-3 rounded-xl font-bold hover:shadow-lg transition transform hover:scale-105"
          >
            Continue Practice →
          </button>
        </div>
      </div>

      {/* ================= BOTTOM NAV ================= */}
      <div className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur shadow-2xl border-t border-[#9AE4CB]/30">

        <div className="flex justify-around py-4 font-semibold">

          <Nav label="📚 Aptitude" onClick={() => navigate("/aptitude")} />
          <Nav label="💻 Coding" onClick={() => navigate("/coding")} />
          <Nav label="🎤 Interview" onClick={() => navigate("/interview")} />
          <Nav label="📋 Weekly" onClick={() => navigate("/weekly-test")} />

        </div>
      </div>
    </div>
  );
}

/* ================= SMALL COMPONENTS ================= */

function MenuItem({ label, onClick, red }) {
  return (
    <p
      onClick={onClick}
      className={`cursor-pointer p-3 rounded-lg hover:bg-[#9AE4CB]/20 transition ${
        red ? "text-red-500" : "text-[#085078] hover:text-[#085078]"
      }`}
    >
      {label}
    </p>
  );
}

function Card({ label, onClick, color }) {
  return (
    <div
      onClick={onClick}
      className={`bg-gradient-to-br ${color} rounded-2xl shadow-lg p-8 text-center cursor-pointer text-white hover:shadow-2xl hover:-translate-y-2 transition transform hover:scale-105 border border-white/20 backdrop-blur-sm`}
    >
      <p className="font-bold text-lg">{label}</p>
    </div>
  );
}

function Nav({ label, onClick }) {
  return (
    <button onClick={onClick} className="text-[#085078] hover:text-[#9AE4CB] transition text-sm font-semibold">
      {label}
    </button>
  );
}
