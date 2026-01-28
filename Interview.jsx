import { useNavigate } from "react-router-dom";

export default function Interview() {
  const navigate = useNavigate();

  const interviewTypes = [
    {
      title: "HR Interview",
      emoji: "🎤",
      description: "Practice common HR questions and soft skills",
      route: "/hr",
    },
    {
      title: "Simple HR",
      emoji: "💬",
      description: "Basic HR conversation practice",
      route: "/simple-hr",
    },
    {
      title: "VR HR Interview",
      emoji: "🥽",
      description: "Virtual reality interview simulation",
      route: "/vr-hr",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 p-6">
      <div className="max-w-5xl mx-auto space-y-8">
        
        {/* Back Button */}
        <button
          onClick={() => navigate("/dashboard")}
          className="text-[#085078] hover:text-[#9AE4CB] font-semibold text-sm transition"
        >
          ← Back
        </button>

        {/* Header */}
        <div>
          <h1 className="text-4xl font-black text-[#085078] mb-2\">Interview Practice 🎤</h1>
          <p className="text-[#085078]/60 text-lg\">Choose your interview type to get started</p>
        </div>

        {/* Interview Type Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {interviewTypes.map((type) => (
            <div
              key={type.route}
              onClick={() => navigate(type.route)}
              className="bg-white/70 backdrop-blur-md rounded-2xl shadow-lg p-8 text-center cursor-pointer hover:shadow-2xl transform hover:scale-105 transition-all border-2 border-[#9AE4CB]/50 hover:border-[#9AE4CB] text-[#085078]"
            >
              <div className="text-5xl mb-4\">{type.emoji}</div>
              <h2 className="text-2xl font-black mb-3 text-[#085078]\">{type.title}</h2>
              <p className="text-[#085078]/70 mb-6\">{type.description}</p>
              <div className="flex items-center justify-center gap-2 font-bold">
                Start <span className="text-xl">→</span>
              </div>
            </div>
          ))}
        </div>

        {/* Info Section */}
        <div className="bg-gradient-to-br from-[#085078] to-[#9AE4CB] rounded-2xl shadow-2xl p-8 text-white border border-[#9AE4CB]/30\">
          <h3 className="text-2xl font-black mb-4">💡 Interview Tips</h3>
          <ul className="space-y-2 text-white/95">
            <li>✅ Practice regularly to build confidence</li>
            <li>✅ Listen carefully to each question</li>
            <li>✅ Take time to structure your answers</li>
            <li>✅ Be authentic and professional</li>
            <li>✅ Use eye contact and good posture (for VR)</li>
          </ul>
        </div>

      </div>
    </div>
  );
}
