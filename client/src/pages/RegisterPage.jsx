import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";

const RegisterPage = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await register(username, email, password);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#ffe6ec] text-[#8b1c2e] font-lora px-4">
      
      <div className="w-full max-w-md bg-[#fff0f4] border border-[#f7b7c6] rounded-2xl shadow-lg p-8 backdrop-blur-sm">
        
        <h2 className="text-center text-4xl font-playfair font-semibold mb-8 text-[#8b1c2e]">
          Create Account 💗
        </h2>

        {error && (
          <p className="text-center text-red-600 text-sm mb-4 bg-red-100 border border-red-200 py-2 rounded-md">
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          
          {/* Username */}
          <div>
            <label className="block text-sm font-semibold text-[#8b1c2e] mb-1">
              Username
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full border-b border-[#cc7582] bg-transparent focus:outline-none focus:border-[#8b1c2e] py-2 text-[1.05rem] placeholder-[#d997a5] transition-all"
              placeholder="Enter your username"
              required
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-semibold text-[#8b1c2e] mb-1">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border-b border-[#cc7582] bg-transparent focus:outline-none focus:border-[#8b1c2e] py-2 text-[1.05rem] placeholder-[#d997a5] transition-all"
              placeholder="Enter your email"
              required
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-semibold text-[#8b1c2e] mb-1">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border-b border-[#cc7582] bg-transparent focus:outline-none focus:border-[#8b1c2e] py-2 text-[1.05rem] placeholder-[#d997a5] transition-all"
              placeholder="Enter your password"
              required
            />
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full bg-[#8b1c2e] text-white py-2 rounded-md font-semibold tracking-wide hover:bg-[#6d1423] transition-colors duration-200"
          >
            Register
          </button>
        </form>

        {/* Footer */}
        <p className="text-center mt-6 text-sm text-[#8b1c2e]/80">
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-semibold text-[#8b1c2e] hover:underline hover:text-[#d63359]"
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default RegisterPage;
