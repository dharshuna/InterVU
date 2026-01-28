import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Signup() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSignup = (e) => {
    e.preventDefault();

    // for now just navigate
    console.log(form);

    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center px-4 py-8\">

      {/* Card */}
      <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl p-10">

        {/* Back Button */}
        <button
          onClick={() => navigate("/login")}
          className="text-[#085078] hover:text-[#085078]/70 font-semibold mb-8 text-sm flex items-center gap-1"
        >
          ← Back to Login
        </button>

        {/* Logo */}
        <div className="flex justify-center mb-8">
          <div className="w-20 h-20 bg-gradient-to-br from-[#085078] to-[#9AE4CB] rounded-full flex items-center justify-center text-2xl">
            🎯
          </div>
        </div>

        {/* Title */}
        <h2 className="text-3xl font-black text-center mb-2 text-gray-900">
          Create Account
        </h2>
        <p className="text-gray-600 text-center text-sm mb-8 font-medium">
          Start your interview preparation journey today
        </p>

        {/* Form */}
        <form onSubmit={handleSignup} className="space-y-4">

          {/* Name */}
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={form.name}
            onChange={handleChange}
            required
            className="w-full border-2 border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-dark-blue focus:border-transparent transition"
          />

          {/* Email */}
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={form.email}
            onChange={handleChange}
            required
            className="w-full border-2 border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-dark-blue focus:border-transparent transition"
          />

          {/* Password */}
          <input
            type="password"
            name="password"
            placeholder="Password (min 6 characters)"
            value={form.password}
            onChange={handleChange}
            required
            className="w-full border-2 border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-dark-blue focus:border-transparent transition"
          />

          {/* Button */}
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-[#085078] to-[#9AE4CB] hover:shadow-lg text-white py-3 rounded-lg font-bold transition-all transform hover:scale-105 mt-6"
          >
            Create Account
          </button>
        </form>

        {/* Divider */}
        <p className="text-center text-gray-600 text-sm mt-8">
          Already have an account?{" "}
          <span
            onClick={() => navigate("/login")}
            className="text-[#085078] cursor-pointer font-bold hover:underline\"
          >
            Login here
          </span>
        </p>
      </div>
    </div>
  );
}
