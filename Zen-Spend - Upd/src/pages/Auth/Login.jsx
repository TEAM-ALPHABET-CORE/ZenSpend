import React, { useState } from "react";
import AuthLayout from "../../components/layouts/AuthLayout";
import { Link, useNavigate } from "react-router-dom";
import Input from "../../components/inputs/input";
import { validateEmail } from "../../utils/helper";
import { FaWallet, FaChartLine, FaCoins } from "react-icons/fa";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!validateEmail(email)) {
      setError("Please enter a valid email");
      return;
    }
    if (!password) {
      setError("Password is required");
      return;
    }
    setError(null);
    // login API call
  };

  return (
    <AuthLayout>
      {/* Glassmorphism Card */}
      <div className="lg:w-[70%] h-auto md:h-full flex flex-col justify-center">
        <div className="bg-white/20 backdrop-blur-lg rounded-2xl shadow-xl border border-white/30 p-8">
          <h3 className="text-3xl font-bold text-violet-800 text-center mb-1">
            Welcome Back
          </h3>
          <p className="text-slate-700 text-center mb-6">
            Please login to your account
          </p>

          <form onSubmit={handleLogin} className="space-y-5">
            <Input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              label="Email Address"
              placeholder="zen@example.com"
            />
            <Input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              type="password"
              label="Password"
              placeholder="Enter your password"
            />
            {error && (
              <p className="text-red-500 text-xs text-center">{error}</p>
            )}
            <button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white rounded-lg shadow-md hover:shadow-lg transition-all duration-300 hover:scale-[1.02]"
            >
              Login
            </button>
            <p className="text-[13px] text-slate-800 text-center mt-3">
              Don't have an account?{" "}
              <Link
                className="font-medium text-violet-600 hover:underline"
                to="/signup"
              >
                Sign Up
              </Link>
            </p>
          </form>
        </div>
      </div>

      {/* Background Icons for extra design */}
      <FaWallet className="text-violet-500/10 absolute top-20 left-5 text-8xl" />
      <FaChartLine className="text-fuchsia-500/10 absolute bottom-28 right-10 text-7xl" />
      <FaCoins className="text-indigo-500/10 absolute top-1/3 left-1/4 text-6xl" />
    </AuthLayout>
  );
};

export default Login;
