import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await login(email, password);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="font-lora text-[#8b1c2e] bg-[#ffe6ec] min-h-screen flex items-center justify-center p-4 md:p-6">
      
      <div className="w-full max-w-md bg-[#fff0f4] p-8 rounded-2xl shadow-lg border border-[#f7b7c6] transition-all hover:shadow-xl hover:-translate-y-1">
        
        <h2 className="font-playfair text-4xl text-[#8b1c2e] text-center mb-2">
          Welcome Back 💗
        </h2>
        <p className="text-center text-[#8b1c2e]/70 mb-8 text-sm tracking-wide">
          Sign in to continue your journey ✨
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          {error && (
            <p className="text-red-600 text-sm text-center bg-red-100 p-2 rounded-md border border-red-200">
              {error}
            </p>
          )}

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-[#8b1c2e] mb-1">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full bg-transparent border-b border-[#cc7582] py-2 focus:outline-none focus:border-[#8b1c2e] text-[1.05rem] placeholder-[#d997a5] transition-colors"
              placeholder="you@example.com"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-[#8b1c2e] mb-1">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full bg-transparent border-b border-[#cc7582] py-2 focus:outline-none focus:border-[#8b1c2e] text-[1.05rem] placeholder-[#d997a5] transition-colors"
              placeholder="••••••••"
            />
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full bg-[#8b1c2e] text-white py-2 rounded-md font-semibold tracking-wide hover:bg-[#6d1423] transition-colors duration-200"
          >
            Sign In
          </button>
        </form>

        {/* Bottom Text */}
        <p className="text-center mt-6 text-sm text-[#8b1c2e]/80">
          Don’t have an account?{" "}
          <Link
            to="/register"
            className="text-[#8b1c2e] font-semibold hover:underline"
          >
            Create one
          </Link>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
