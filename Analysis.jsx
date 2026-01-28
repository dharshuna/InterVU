import { useLocation, useNavigate } from "react-router-dom";
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function Analysis() {
  const navigate = useNavigate();
  const { state } = useLocation();

  if (!state) {
    return <div className="p-10">No data</div>;
  }

  /* =====================================================
     APTITUDE / WEEKLY WITH GRAPHS
  ===================================================== */
  if (state.type === "aptitude" || state.type === "weekly") {
    const { questions, answers } = state;

    const correct = answers.filter((a) => a.correct).length;
    const wrong = answers.length - correct;

    const barData = [
      { name: "Correct", value: correct },
      { name: "Wrong", value: wrong },
    ];

    const pieData = [
      { name: "Correct", value: correct },
      { name: "Wrong", value: wrong },
    ];

    return (
      <Page title="Performance Analysis 📊">

        {/* ===== GRAPHS ===== */}
        <div className="grid md:grid-cols-2 gap-6 mb-10">

          {/* Bar Chart */}
          <ChartCard title="Correct vs Wrong">
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={barData}>
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>

          {/* Pie Chart */}
          <ChartCard title="Accuracy Distribution">
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie data={pieData} dataKey="value" outerRadius={90}>
                  <Cell />
                  <Cell />
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>

        {/* ===== QUESTIONS REVIEW ===== */}
        <div className="space-y-3">
          {answers.map((a, i) => {
            const q = questions[i];
            return (
              <div
                key={i}
                className={`p-4 rounded-lg ${
                  a.correct ? "bg-green-50" : "bg-red-50"
                }`}
              >
                <p className="font-semibold">Q{i + 1}. {q.q}</p>
                <p>Your: {a.selected}</p>
                {!a.correct && <p>Correct: {q.ans}</p>}
                <p className="text-sm text-gray-600">{q.exp}</p>
              </div>
            );
          })}
        </div>

        <BackButton navigate={navigate} />
      </Page>
    );
  }

  /* =====================================================
     CODING WITH GRAPH
  ===================================================== */
  if (state.type === "coding") {
    const { problem, output } = state;

    const passed = output.trim() === problem.solution;

    const data = [
      { name: passed ? "Passed" : "Failed", value: 1 },
    ];

    return (
      <Page title="Coding Result 💻">

        <ChartCard title="Result">
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={data} dataKey="value" outerRadius={90}>
                <Cell />
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>

        <p className="mt-6">Expected: {problem.solution}</p>
        <p>Your Output: {output}</p>
        <p className="text-gray-600">{problem.explanation}</p>

        <BackButton navigate={navigate} />
      </Page>
    );
  }

  /* =====================================================
     HR WITH GRAPH
  ===================================================== */
  if (state.type === "hr") {
    const { words, fillerCount, confidence } = state;

    const hrData = [
      { name: "Words", value: words },
      { name: "Fillers", value: fillerCount },
      { name: "Confidence", value: confidence },
    ];

    return (
      <Page title="HR Interview Analysis 🎤">

        <ChartCard title="Speech Metrics">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={hrData}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <BackButton navigate={navigate} />
      </Page>
    );
  }

  return null;
}

/* =====================================================
   REUSABLE
===================================================== */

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

function ChartCard({ title, children }) {
  return (
    <div className="bg-blue-50/50 rounded-xl p-4 border border-[#9AE4CB]/20">
      <h3 className="mb-2 font-semibold text-[#085078]">{title}</h3>
      {children}
    </div>
  );
}

function BackButton({ navigate }) {
  return (
    <button
      onClick={() => navigate("/dashboard")}
      className="w-full mt-8 bg-gradient-to-r from-[#085078] to-[#9AE4CB] text-white py-2 rounded-lg hover:shadow-lg transition"
    >
      Back Dashboard
    </button>
  );
}
