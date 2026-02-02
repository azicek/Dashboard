import React from "react";
import { Link } from "react-router-dom";

export default function LoginCreative() {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center scale-110"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1519681393784-d120267933ba)",
        }}
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-linear-to-br from-black/60 via-green-900/40 to-black/70" />

      {/* Floating circles */}
      <div className="absolute w-72 h-72 bg-green-500/30 rounded-full blur-3xl top-10 left-10 animate-pulse" />
      <div className="absolute w-72 h-72 bg-emerald-400/30 rounded-full blur-3xl bottom-10 right-10 animate-pulse" />

      {/* Login card */}
      <div className="relative z-10 w-90 p-8 rounded-3xl bg-white/15 backdrop-blur-xl border border-white/20 shadow-2xl">
        <h1 className="text-3xl font-bold text-white text-center mb-2">
          Welcome Back 
        </h1>
        <p className="text-sm text-white/70 text-center mb-6">
          Login to continue
        </p>

        <form className="space-y-4">
          <input
            type="text"
            placeholder="Email"
            className="w-full px-4 py-3 rounded-xl bg-white/20 text-white placeholder-white/60 outline-none focus:ring-2 focus:ring-green-400"
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full px-4 py-3 rounded-xl bg-white/20 text-white placeholder-white/60 outline-none focus:ring-2 focus:ring-green-400"
          />

          <Link to={"/home"}
            type="submit"
            className="px-30.5 mb-5 py-3 rounded-xl bg-linear-to-r from-green-400 to-emerald-600 text-white font-semibold hover:scale-[1.02] transition"
          >
            Sign In
          </Link>
        </form>

        <div className="flex justify-between text-sm text-white/70 mt-4">
          <span className="hover:underline cursor-pointer">
            Forgot password?
          </span>
          <Link to={"/about"} className="hover:underline cursor-pointer">
            Create account
          </Link>
        </div>
      </div>
    </div>
  );
}
