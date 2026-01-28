import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

/* ================= QUESTIONS ================= */

const questions = [
  "Tell me about yourself",
  "What are your strengths?",
  "Describe a challenging situation you handled",
  "Why should we hire you?",
  "Where do you see yourself in 5 years?"
];

export default function SimpleHR() {
  const navigate = useNavigate();

  const [index, setIndex] = useState(0);
  const [recording, setRecording] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30);

  const [transcript, setTranscript] = useState("");
  const [analysis, setAnalysis] = useState(null);

  const recognitionRef = useRef(null);

  /* =====================================================
     SPEAK QUESTION
  ===================================================== */
  const speak = (text) => {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.rate = 0.9;
    speechSynthesis.speak(u);
  };

  /* =====================================================
     TIMER
  ===================================================== */
  useEffect(() => {
    if (!recording) return;

    const t = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          stopRecording();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(t);
  }, [recording]);

  /* =====================================================
     START RECORDING
  ===================================================== */
  const startRecording = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Use Chrome/Edge for voice recognition");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = true;

    recognitionRef.current = recognition;

    setTranscript("");
    setRecording(true);
    setTimeLeft(30);

    recognition.start();

    recognition.onresult = (e) => {
      let text = "";
      for (let i = 0; i < e.results.length; i++) {
        text += e.results[i][0].transcript;
      }
      setTranscript(text);
    };

    recognition.onend = () => setRecording(false);
  };

  /* =====================================================
     STOP + ANALYZE
  ===================================================== */
  const stopRecording = () => {
    if (recognitionRef.current) recognitionRef.current.stop();
    setRecording(false);

    analyze(transcript);
  };

  /* =====================================================
     SMART ANALYSIS
  ===================================================== */
  const analyze = (text) => {
    const words = text.split(" ").filter(Boolean).length;
    const fillers = (text.match(/uh|um|like|you know/gi) || []).length;

    const duration = 30 - timeLeft;
    const wpm = duration ? Math.round((words / duration) * 60) : 0;

    /* score formula */
    let score = 100;
    score -= fillers * 8;
    if (words < 20) score -= 20;
    if (wpm > 180) score -= 10;

    score = Math.max(40, score);

    setAnalysis({
      words,
      fillers,
      wpm,
      score,
    });
  };

  /* =====================================================
     NEXT QUESTION
  ===================================================== */
  const next = () => {
    setTranscript("");
    setAnalysis(null);

    if (index + 1 === questions.length) {
      navigate("/analysis", {
        state: {
          type: "hr",
          words: analysis.words,
          fillerCount: analysis.fillers,
          confidence: analysis.score,
        },
      });
      return;
    }

    setIndex(index + 1);
    speak(questions[index + 1]);
  };

  /* =====================================================
     AUTO SPEAK FIRST
  ===================================================== */
  useEffect(() => {
    speak(questions[index]);
  }, [index]);

  /* =====================================================
     UI
  ===================================================== */

  const progress = ((index + 1) / questions.length) * 100;

  return (
    <div className="min-h-screen bg-gray-100 p-6 flex items-center justify-center">

      <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-xl">

        <h1 className="text-xl font-bold mb-4">AI HR Interview 🎤</h1>

        {/* progress */}
        <div className="w-full bg-gray-200 h-2 rounded mb-6">
          <div
            className="bg-indigo-600 h-2 rounded"
            style={{ width: `${progress}%` }}
          />
        </div>

        <p className="text-sm text-gray-500 mb-2">
          Question {index + 1} / {questions.length}
        </p>

        <h2 className="text-lg font-semibold mb-4 text-indigo-700">
          {questions[index]}
        </h2>

        {/* RECORDING VIEW */}
        {!analysis && (
          <>
            <button
              onClick={startRecording}
              disabled={recording}
              className="w-full bg-indigo-600 text-white py-2 rounded mb-3"
            >
              {recording ? "Recording..." : "Start Answer"}
            </button>

            {recording && (
              <p className="text-red-600 font-bold text-center mb-3">
                ⏱ {timeLeft}s
              </p>
            )}

            {transcript && (
              <div className="bg-gray-50 p-3 rounded text-sm">
                {transcript}
              </div>
            )}

            {recording && (
              <button
                onClick={stopRecording}
                className="w-full bg-gray-600 text-white py-2 rounded mt-3"
              >
                Stop & Submit
              </button>
            )}
          </>
        )}

        {/* ANALYSIS VIEW */}
        {analysis && (
          <>
            <div className="grid grid-cols-2 gap-4 text-center mt-4">

              <Stat label="Words" value={analysis.words} />
              <Stat label="Fillers" value={analysis.fillers} />
              <Stat label="WPM" value={analysis.wpm} />
              <Stat label="Confidence" value={`${analysis.score}%`} />

            </div>

            <button
              onClick={next}
              className="w-full bg-indigo-600 text-white py-2 rounded mt-6"
            >
              Next →
            </button>
          </>
        )}
      </div>
    </div>
  );
}

/* =====================================================
   REUSABLE
===================================================== */

function Stat({ label, value }) {
  return (
    <div className="bg-gray-50 p-3 rounded">
      <p className="text-xs text-gray-500">{label}</p>
      <p className="font-bold">{value}</p>
    </div>
  );
}
