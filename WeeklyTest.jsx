import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function WeeklyTest() {
  const navigate = useNavigate();

  /* ================= STATES ================= */
  const [started, setStarted] = useState(false);
  const [section, setSection] = useState("aptitude"); // aptitude | coding
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState("");
  const [answers, setAnswers] = useState([]);

  const [code, setCode] = useState("");
  const [timeLeft, setTimeLeft] = useState(300); // 5 minutes demo
  const [finished, setFinished] = useState(false);

  /* ================= QUESTIONS ================= */

  const aptitudeQ = [
    {
      q: "5 + 10 = ?",
      options: ["12", "15", "20", "25"],
      ans: "15",
      exp: "5 + 10 = 15",
    },
    {
      q: "Square of 6?",
      options: ["30", "36", "42", "48"],
      ans: "36",
      exp: "6 × 6 = 36",
    },
  ];

  const codingProblem = {
    title: "Return sum of two numbers",
    solution: "5",
    explanation: "2 + 3 = 5",
  };

  /* ================= TIMER ================= */
  useEffect(() => {
    if (!started || finished) return;

    const timer = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(timer);
          setFinished(true);
          return 0;
        }
        return t - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [started, finished]);

  /* ================= INTRO PAGE ================= */
  if (!started) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-4">

        <div className="w-full max-w-md">
          {/* Back Button */}
          <button
            onClick={() => navigate("/dashboard")}
            className="text-purple-400 hover:text-purple-300 font-semibold mb-6 text-sm transition"
          >
            ← Back
          </button>

          <div className="bg-white/70 backdrop-blur-md p-10 rounded-2xl shadow-2xl text-center border border-[#9AE4CB]/30\">

            <h1 className="text-2xl font-bold mb-4 text-[#085078]\">Weekly Mock Test 🚀</h1>

          <p className="text-[#085078]/60 mb-6\">
            • Aptitude + Coding<br />
            • Timed Test<br />
            • Detailed Analysis
          </p>

          <button
            onClick={() => setStarted(true)}
            className="bg-gradient-to-r from-[#085078] to-[#9AE4CB] text-white px-6 py-2 rounded-lg font-semibold hover:shadow-lg transition"
          >
            Start Test
          </button>
          </div>
        </div>
      </div>
    );
  }

  /* ================= FINISHED ================= */
  if (finished) {
    const correct = answers.filter((a) => a.correct).length;

    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-blue-100\">

        <div className="bg-white/70 backdrop-blur-md rounded-2xl shadow-md p-8 text-center w-96 border border-[#9AE4CB]/30\">

          <h2 className="text-xl font-bold mb-3 text-[#085078]\">Test Completed 🎉</h2>

          <p className="text-3xl font-bold text-[#085078] mb-4\">
            Score: {correct}/{aptitudeQ.length}
          </p>

          <button
            onClick={() =>
              navigate("/analysis", {
                state: {
                  type: "aptitude",
                  questions: aptitudeQ,
                  answers,
                },
              })
            }
            className="w-full bg-gradient-to-r from-[#085078] to-[#9AE4CB] text-white py-2 rounded-lg hover:shadow-lg transition\"
          >
            View Analysis
          </button>

          <button
            onClick={() => navigate("/dashboard")}
            className="w-full bg-[#085078]/20 text-[#085078] py-2 rounded-lg mt-3 font-semibold hover:bg-[#085078]/30 transition border border-[#9AE4CB]\"
          >
            Dashboard
          </button>
        </div>
      </div>
    );
  }

  /* ================= CODING SECTION ================= */
  if (section === "coding") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-6">

        <div className="max-w-3xl mx-auto bg-white/10 backdrop-blur-md rounded-2xl shadow-2xl p-6 border border-white/20">

          <div className="flex justify-between mb-4 text-white">
            <h2 className="font-bold">Coding Section</h2>
            <span className={`font-semibold ${timeLeft <= 60 ? "text-red-400" : "text-purple-300"}`}>⏱ {timeLeft}s</span>
          </div>

          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="w-full h-40 border-2 border-purple-400/30 bg-white/10 rounded p-3 text-white placeholder-gray-400 focus:outline-none focus:border-purple-400"
            placeholder="Type output here (demo)"
          />

          <button
            onClick={() => setFinished(true)}
            className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-2 rounded mt-4 font-semibold hover:shadow-lg transition"
          >
            Submit Test
          </button>

        </div>
      </div>
    );
  }

  /* ================= APTITUDE SECTION ================= */

  const q = aptitudeQ[current];

  const next = () => {
    const correct = selected === q.ans;

    setAnswers([...answers, { selected, correct }]);
    setSelected("");

    if (current + 1 === aptitudeQ.length) {
      setSection("coding");
    } else {
      setCurrent(current + 1);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 pb-20 p-6">

      <div className="max-w-2xl mx-auto bg-white/10 backdrop-blur-md p-6 rounded-2xl shadow-2xl border border-white/20">

        <div className="flex justify-between mb-4 text-white">
          <span className="font-semibold text-purple-200">Question {current + 1}/{aptitudeQ.length}</span>
          <span className={`font-semibold ${timeLeft <= 60 ? "text-red-400" : "text-purple-300"}`}>⏱ {timeLeft}s</span>
        </div>

        <h2 className="mb-4 text-white font-bold">{q.q}</h2>

        {q.options.map((opt) => (
          <button
            key={opt}
            onClick={() => setSelected(opt)}
            className={`block w-full text-left p-3 border-2 rounded mb-2 transition ${
              selected === opt 
                ? "bg-purple-600 text-white border-purple-400" 
                : "bg-white/10 text-white border-white/20 hover:border-purple-400"}`}
          >
            {opt}
          </button>
        ))}

        <button
          onClick={next}
          disabled={!selected}
          className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-2 rounded mt-4 font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg transition"
        >
          Next
        </button>
      </div>
    </div>
  );
}
