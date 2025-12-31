import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    // TODO: Add actual login logic
    console.log("Login:", { email, password });
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary via-secondary to-mint flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo and Header */}
        <div className="text-center mb-8">
          <div className="text-6xl mb-4">🚀</div>
          <h1 className="text-5xl font-bold text-white mb-2">LevelUp</h1>
          <p className="text-white/80 text-lg">Transform Your Life</p>
        </div>

        {/* Login Card */}
        <div className="bg-white rounded-2xl shadow-2xl p-8">
          <h2 className="text-3xl font-bold text-charcoal mb-2">
            Welcome Back!
          </h2>
          <p className="text-gray-500 mb-6">Sign in to continue your journey</p>

          <form onSubmit={handleLogin}>
            {/* Email Input */}
            <div className="mb-4">
              <label className="block text-sm font-semibold text-charcoal mb-2">
                Email
              </label>
              <div className="relative">
                <span className="absolute left-3 top-3 text-xl">📧</span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                  placeholder="Enter your email"
                  required
                />
              </div>
            </div>

            {/* Password Input */}
            <div className="mb-4">
              <label className="block text-sm font-semibold text-charcoal mb-2">
                Password
              </label>
              <div className="relative">
                <span className="absolute left-3 top-3 text-xl">🔒</span>
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-12 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                  placeholder="Enter your password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3 text-xl"
                >
                  {showPassword ? "👁️" : "👁️‍🗨️"}
                </button>
              </div>
            </div>

            {/* Forgot Password */}
            <div className="text-right mb-6">
              <button
                type="button"
                className="text-primary font-semibold hover:underline"
              >
                Forgot Password?
              </button>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-primary to-secondary text-white font-bold py-3 rounded-lg hover:shadow-lg transition-all duration-300"
            >
              Sign In
            </button>

            {/* Divider */}
            <div className="flex items-center my-6">
              <div className="flex-1 border-t border-gray-300"></div>
              <span className="px-4 text-gray-500">OR</span>
              <div className="flex-1 border-t border-gray-300"></div>
            </div>

            {/* Social Login */}
            <button
              type="button"
              className="w-full bg-gray-100 text-charcoal font-semibold py-3 rounded-lg hover:bg-gray-200 transition-colors mb-3 flex items-center justify-center"
            >
              <span className="mr-2 text-xl">🔵</span>
              Continue with Google
            </button>

            <button
              type="button"
              className="w-full bg-gray-100 text-charcoal font-semibold py-3 rounded-lg hover:bg-gray-200 transition-colors mb-3 flex items-center justify-center"
            >
              <span className="mr-2 text-xl">📘</span>
              Continue with Facebook
            </button>

            {/* Guest Login */}
            <button
              type="button"
              onClick={() => navigate("/dashboard")}
              className="w-full text-primary font-semibold py-3 hover:underline"
            >
              Continue as Guest
            </button>
          </form>
        </div>

        {/* Sign Up Link */}
        <p className="text-center text-white mt-6">
          Don't have an account?{" "}
          <button
            onClick={() => navigate("/signup")}
            className="font-bold underline hover:text-mint"
          >
            Sign Up
          </button>
        </p>
      </div>
    </div>
  );
}
