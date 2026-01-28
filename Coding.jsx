import { useState, useEffect } from "react";
import { codingData } from "./data/codingData";
import { useNavigate } from "react-router-dom";

export default function Coding() {
  const navigate = useNavigate();

  /* ================= STATES ================= */
  const [topic, setTopic] = useState(null);
  const [level, setLevel] = useState(null);

  const [code, setCode] = useState("");
  const [output, setOutput] = useState("");

  const [timeLeft, setTimeLeft] = useState(120); // 2 minutes
  const [finished, setFinished] = useState(false);

  const problem =
    topic && level ? codingData[topic][level][0] : null;

  /* ================= TIMER ================= */
  useEffect(() => {
    if (!problem || finished) return;

    const timer = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(timer);
          setFinished(true); // auto finish when time up
          return 0;
        }
        return t - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [problem, finished]);

  /* =====================================================
     PAGE 1 — TOPIC SELECTION
  ===================================================== */
  if (!topic) {
    return (
      <SelectPage
        title="Choose Coding Topic"
        data={Object.keys(codingData)}
        onSelect={setTopic}
      />
    );
  }

  /* =====================================================
     PAGE 2 — DIFFICULTY
  ===================================================== */
  if (!level) {
    return (
      <SelectPage
        title="Difficulty"
        data={["easy", "medium", "hard"]}
        onSelect={setLevel}
      />
    );
  }

  /* =====================================================
     PAGE 4 — RESULT (NOT AUTO REDIRECT)
  ===================================================== */
  if (finished) {
    const passed = output.trim() === problem.solution;

    return (
      <Page title={passed ? "Coding Result ✅" : "Coding Result ❌"}>
        <div className={`p-6 rounded-lg mb-6 ${passed ? "bg-green-50" : "bg-red-50"}`}>
          <h2 className={`text-2xl font-bold mb-4 ${passed ? "text-green-700" : "text-red-700"}`}>
            {passed ? "✅ Passed!" : "❌ Failed"}
          </h2>

          <div className="space-y-3">
            <div>
              <p className="font-semibold text-gray-700">Expected Output:</p>
              <pre className="bg-white p-3 rounded mt-1 text-sm overflow-x-auto border border-gray-300">
                {problem.solution}
              </pre>
            </div>

            <div>
              <p className="font-semibold text-gray-700">Your Output:</p>
              <pre className="bg-white p-3 rounded mt-1 text-sm overflow-x-auto border border-gray-300">
                {output || "None"}
              </pre>
            </div>

            <div>
              <p className="font-semibold text-gray-700">Explanation:</p>
              <p className="text-gray-600 mt-2">{problem.explanation}</p>
            </div>
          </div>
        </div>

        <div className="flex gap-3">
          <button
            onClick={() =>
              navigate("/analysis", {
                state: {
                  type: "coding",
                  problem,
                  output,
                },
              })
            }
            className="flex-1 bg-indigo-600 text-white py-2 rounded-lg font-semibold hover:bg-indigo-700"
          >
            View Analysis
          </button>

          <button
            onClick={() => navigate("/dashboard")}
            className="flex-1 bg-gray-400 text-white py-2 rounded-lg font-semibold hover:bg-gray-500"
          >
            Dashboard
          </button>
        </div>
      </Page>
    );
  }

  /* =====================================================
     PAGE 3 — CODING EDITOR
  ===================================================== */
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-6xl mx-auto">
        
        {/* Back Button */}
        <button
          onClick={() => {
            setTopic(null);
            setLevel(null);
          }}
          className="text-indigo-600 hover:text-indigo-700 font-semibold mb-6 text-sm"
        >
          ← Back
        </button>

        <div className="grid md:grid-cols-2 gap-6">

          {/* LEFT — Problem */}
          <div className="bg-white rounded-2xl shadow-md p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="font-bold text-lg">{problem.title}</h2>
              <div className="text-right">
                <span className={`font-semibold text-lg ${timeLeft <= 30 ? "text-red-500" : "text-gray-700"}`}>
                  ⏱ {timeLeft}s
                </span>
              </div>
            </div>

            <p className="text-gray-700 mb-4">{problem.desc}</p>

            <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
              <p className="text-sm font-semibold text-gray-600 mb-2">Example:</p>
              <pre className="text-sm whitespace-pre-wrap font-mono text-gray-800">
                {problem.example}
              </pre>
            </div>
          </div>

          {/* RIGHT — Editor */}
          <div className="bg-white rounded-2xl shadow-md p-6 flex flex-col">
            <label className="font-semibold text-gray-700 mb-2">Your Solution:</label>

            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="Type your code or expected output here..."
              className="flex-1 border-2 border-gray-200 rounded-lg p-4 font-mono text-sm focus:border-indigo-500 focus:outline-none resize-none"
            />

            <div className="flex gap-3 mt-4">
              <button
                onClick={() => setOutput(code)}
                className="flex-1 bg-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition"
              >
                Run
              </button>

              <button
                onClick={() => {
                  setOutput(code);
                  setFinished(true);
                }}
                className="flex-1 bg-indigo-600 text-white py-2 rounded-lg font-semibold hover:bg-indigo-700 transition"
              >
                Submit
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

/* =====================================================
   REUSABLE COMPONENT
===================================================== */

function SelectPage({ title, data, onSelect }) {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-md p-8">
        <h1 className="text-3xl font-bold mb-8 text-center">{title}</h1>

        <div className="grid grid-cols-2 gap-4">
          {data.map((d) => (
            <button
              key={d}
              onClick={() => onSelect(d)}
              className="bg-gradient-to-br from-indigo-50 to-indigo-100 rounded-xl shadow-sm p-6 text-center cursor-pointer hover:shadow-lg hover:from-indigo-100 hover:to-indigo-200 transition transform hover:scale-105 border border-indigo-200"
            >
              <p className="font-semibold text-gray-800 capitalize text-lg">{d}</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function Page({ title, children }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 p-6">
      <div className="max-w-5xl mx-auto bg-white/60 backdrop-blur-md rounded-2xl shadow-md p-8 border border-[#9AE4CB]/30">
        <h1 className="text-2xl font-bold mb-6 text-[#085078]">{title}</h1>
        {children}
      </div>
    </div>
  );
}
