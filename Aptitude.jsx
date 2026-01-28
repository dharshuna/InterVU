import { useState, useEffect } from "react";
import { aptitudeData } from "./data/aptitudeData";
import { useNavigate } from "react-router-dom";

export default function Aptitude() {
  const navigate = useNavigate();

  const [topic, setTopic] = useState(null);
  const [subtopic, setSubtopic] = useState(null);
  const [level, setLevel] = useState(null);

  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState("");

  const [answers, setAnswers] = useState([]);

  const [timeLeft, setTimeLeft] = useState(60);
  const [finished, setFinished] = useState(false);

  const questions =
    topic && subtopic && level
      ? aptitudeData[topic][subtopic][level]
      : [];

  /* ================= TIMER ================= */
  useEffect(() => {
    if (!questions.length || finished) return;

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
  }, [questions, finished]);

  /* ================= TOPIC ================= */
  if (!topic)
    return (
      <SelectPage
        title="Choose Topic"
        data={Object.keys(aptitudeData)}
        onSelect={setTopic}
      />
    );

  /* ================= SUBTOPIC ================= */
  if (!subtopic)
    return (
      <SelectPage
        title="Choose Subtopic"
        data={Object.keys(aptitudeData[topic])}
        onSelect={setSubtopic}
      />
    );

  /* ================= LEVEL ================= */
  if (!level)
    return (
      <SelectPage
        title="Difficulty"
        data={["easy", "medium", "hard"]}
        onSelect={setLevel}
      />
    );

  /* ================= ANALYSIS ================= */
  if (finished) {
    const correct = answers.filter((a) => a.correct).length;
    const wrong = answers.length - correct;
    const accuracy = ((correct / answers.length) * 100).toFixed(1);

    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 p-6">
        <div className="max-w-5xl mx-auto">

          <button
            onClick={() => navigate("/dashboard")}
            className="text-purple-400 hover:text-purple-300 font-semibold mb-8 text-sm transition"
          >
            ← Back to Dashboard
          </button>

          <h2 className="text-4xl font-black mb-10 text-[#085078]">Test Analysis 📊</h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
            <StatCard label="Score" value={`${correct}/${answers.length}`} color="from-blue-500 to-cyan-500" />
            <StatCard label="Correct" value={correct} color="from-green-500 to-emerald-500" />
            <StatCard label="Wrong" value={wrong} color="from-red-500 to-pink-500" />
            <StatCard label="Accuracy" value={`${accuracy}%`} color="from-yellow-500 to-orange-500" />
          </div>

          <div className="space-y-4 max-h-[500px] overflow-y-auto">
            {answers.map((a, i) => {
              const q = questions[i];

              return (
                <div
                  key={i}
                  className={`p-6 rounded-xl border-2 backdrop-blur ${
                    a.correct ? "bg-green-50/80 border-green-300" : "bg-red-50/80 border-red-300"
                  }`}
                >
                  <div className="flex items-start gap-3 mb-2">
                    <span className="text-xl font-black">{a.correct ? "✅" : "❌"}</span>
                    <p className="font-bold text-lg text-gray-900">
                      Q{i + 1}. {q.q}
                    </p>
                  </div>

                  <p className="text-gray-700 ml-8 mb-2">Your Answer: <span className="font-semibold">{a.selected || "Not Answered"}</span></p>

                  {!a.correct && (
                    <p className="text-green-700 ml-8 font-semibold">✓ Correct: {q.ans}</p>
                  )}

                  <p className="text-gray-600 text-sm mt-3 ml-8 p-3 bg-white/50 rounded-lg">
                    💡 {q.exp}
                  </p>
                </div>
              );
            })}
          </div>

          <button
            onClick={() => navigate("/dashboard")}
            className="mt-10 w-full bg-gradient-to-r from-[#085078] to-[#9AE4CB] text-white py-3 rounded-lg font-bold hover:shadow-lg transition transform hover:scale-105"
          >
            Return to Dashboard →
          </button>
        </div>
      </div>
    );
  }

  /* ================= TEST ================= */
  const q = questions[current];

  const next = () => {
    const correct = selected === q.ans;

    setAnswers([...answers, { selected, correct }]);

    setSelected("");

    if (current + 1 === questions.length) setFinished(true);
    else setCurrent(current + 1);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 p-6">

      <div className="max-w-2xl mx-auto bg-white/60 backdrop-blur-md p-10 rounded-2xl shadow-2xl border border-[#9AE4CB]/30\">

        <div className="flex justify-between items-center mb-8">
          <span className="text-sm font-bold text-purple-200">Question {current + 1}/{questions.length}</span>
          <span className={`font-bold text-lg px-4 py-2 rounded-lg ${timeLeft <= 15 ? "bg-red-500/30 text-red-300" : "bg-purple-500/30 text-purple-300"}`}>⏱ {timeLeft}s</span>
        </div>

        <h2 className="mb-8 font-black text-2xl text-[#085078]">{q.q}</h2>

        <div className="space-y-3 mb-8">
          {q.options.map((opt) => (
            <button
              key={opt}
              onClick={() => setSelected(opt)}
              className={`w-full text-left p-4 rounded-xl border-2 transition-all transform hover:scale-102 font-semibold ${
                selected === opt
                  ? "bg-[#085078] text-white border-[#9AE4CB] shadow-lg"
                  : "bg-white border-[#9AE4CB] text-[#085078] hover:border-[#9AE4CB] hover:bg-blue-50"
              }`}
            >
              {opt}
            </button>
          ))}
        </div>

        <button
          onClick={next}
          disabled={!selected}
          className="w-full bg-gradient-to-r from-[#085078] to-[#9AE4CB] text-white font-bold py-3 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg transition transform hover:scale-105"
        >
          {current + 1 === questions.length ? "Finish Test" : "Next Question →"}
        </button>
      </div>
    </div>
  );
}

/* ================= REUSABLE ================= */

function SelectPage({ title, data, onSelect }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-6">
      <div className="max-w-4xl mx-auto">
        <button
          onClick={() => window.history.back()}
          className="text-purple-400 hover:text-purple-300 font-semibold mb-8 text-sm transition"
        >
          ← Back
        </button>
        <h1 className="text-4xl font-black mb-10 text-[#085078]">{title}</h1>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {data.map((d) => (
            <div
              key={d}
              onClick={() => onSelect(d)}
              className="bg-gradient-to-br from-[#085078]/10 to-[#9AE4CB]/10 rounded-2xl shadow-lg p-8 text-center cursor-pointer hover:shadow-2xl transform hover:scale-105 transition-all border-2 border-[#9AE4CB]/50 hover:border-[#9AE4CB] backdrop-blur-sm text-[#085078]"
            >
              <h2 className="text-2xl font-black capitalize">{d}</h2>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value }) {
  return (
    <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-xl text-center border-2 border-blue-200">
      <p className="text-sm text-gray-600 font-semibold">{label}</p>
      <h3 className="font-black text-2xl text-dark-blue mt-2">{value}</h3>
    </div>
  );
}

function StatCard({ label, value, color }) {
  return (
    <div className={`bg-gradient-to-br ${color} rounded-2xl shadow-lg p-6 text-white text-center`}>
      <p className="text-white/80 text-sm font-semibold mb-2">{label}</p>
      <h3 className="font-black text-3xl">{value}</h3>
    </div>
  );
}
