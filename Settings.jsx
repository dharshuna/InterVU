import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Settings() {
  const navigate = useNavigate();

  /* ================= STATES ================= */
  const [name, setName] = useState("Shannon");
  const [email, setEmail] = useState("shannon@email.com");

  const [darkMode, setDarkMode] = useState(false);
  const [timer, setTimer] = useState(60);
  const [questionCount, setQuestionCount] = useState(10);

  /* ================= SAVE ================= */
  const handleSave = () => {
    alert("Settings Saved ✅");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 pb-32 p-6">

      <div className="max-w-4xl mx-auto space-y-8">

        {/* Back Button */}
        <button
          onClick={() => navigate("/dashboard")}
          className="text-[#085078] hover:text-[#9AE4CB] font-semibold text-sm transition"
        >
          ← Back
        </button>

        <h1 className="text-4xl font-black text-[#085078]\">Settings ⚙️</h1>

        {/* ================= ACCOUNT ================= */}
        <Section title="👤 Account">

          <Input
            label="Full Name"
            value={name}
            onChange={setName}
          />

          <Input
            label="Email Address"
            value={email}
            onChange={setEmail}
          />

          <button className="text-purple-400 font-bold text-sm hover:text-purple-300 transition mt-4">
            → Change Password
          </button>

        </Section>

        {/* ================= PREFERENCES ================= */}
        <Section title="🎨 Preferences">

          {/* Dark mode */}
          <div className="flex justify-between items-center p-4 bg-white/10 rounded-lg border border-white/20">
            <span className="font-semibold text-white">Dark Mode</span>
            <input
              type="checkbox"
              checked={darkMode}
              onChange={() => setDarkMode(!darkMode)}
              className="w-5 h-5 cursor-pointer"
            />
          </div>

          {/* Timer */}
          <div>
            <label className="text-sm font-bold text-purple-200 block mb-2">⏱ Timer (seconds)</label>
            <input
              type="number"
              value={timer}
              onChange={(e) => setTimer(e.target.value)}
              className="w-full border-2 border-purple-400/30 bg-white/10 rounded-lg p-3 text-white placeholder-gray-400 focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-500/30"
            />
          </div>

          {/* Question count */}
          <div>
            <label className="text-sm font-bold text-purple-200 block mb-2">📋 Questions per test</label>
            <input
              type="number"
              value={questionCount}
              onChange={(e) => setQuestionCount(e.target.value)}
              className="w-full border-2 border-purple-400/30 bg-white/10 rounded-lg p-3 text-white placeholder-gray-400 focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-500/30"
            />
          </div>

        </Section>

        {/* ================= ACTIONS ================= */}
        <Section title="⚡ Actions">

          <button
            onClick={() => alert("Progress Reset")}
            className="w-full bg-red-600/30 hover:bg-red-600/50 text-red-200 font-bold py-3 rounded-lg transition border border-red-500/30"
          >
            Reset Progress
          </button>

          <button
            onClick={() => navigate("/login")}
            className="w-full bg-white/20 hover:bg-white/30 text-white font-bold py-3 rounded-lg transition border border-white/20"
          >
            Logout
          </button>

        </Section>

        {/* Save Button */}
        <button
          onClick={handleSave}
          className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-4 rounded-xl font-black text-lg hover:shadow-lg transition transform hover:scale-105"
        >
          💾 Save Settings
        </button>

      </div>
    </div>
  );
}

/* ================= REUSABLE COMPONENTS ================= */

function Section({ title, children }) {
  return (
    <div className="bg-white/70 backdrop-blur-md p-8 rounded-2xl shadow-lg space-y-5 border border-[#9AE4CB]/30">
      <h2 className="font-black text-xl text-[#085078]">{title}</h2>
      {children}
    </div>
  );
}

function Input({ label, value, onChange }) {
  return (
    <div>
      <label className="text-sm font-bold text-[#085078] block mb-2">{label}</label>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full border-2 border-[#9AE4CB] bg-blue-50/50 rounded-lg p-3 text-[#085078] placeholder-gray-400 focus:outline-none focus:border-[#9AE4CB] focus:ring-2 focus:ring-[#085078]/30 transition"
      />
    </div>
  );
}
