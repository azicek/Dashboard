import React from "react";
import { Link } from "react-router-dom";

export default function CreateAccountCreative() {
  return (
    <div className="relative min-h-screen flex items-center justify-center bg-black overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-linear-to-tr from-purple-700 via-black to-green-600 animate-pulse opacity-40" />

      {/* Neon shapes */}
      <div className="absolute w-96 h-96 bg-green-500/30 rounded-full blur-3xl -top-24 -left-24" />
      <div className="absolute w-96 h-96 bg-purple-600/30 rounded-full blur-3xl bottom-0 right-0" />

      {/* Card */}
      <div className="relative z-10 w-105 p-10 rounded-4xl bg-linear-to-br from-white/10 to-white/5 backdrop-blur-2xl border border-white/20 shadow-[0_0_80px_rgba(0,255,150,0.2)]">
        
        {/* Title */}
        <h1 className="text-4xl font-extrabold text-center text-white mb-2 tracking-wide">
          CREATE<span className="text-green-400">.</span>
        </h1>
        <p className="text-center text-white/60 mb-8">
          New generation account
        </p>

        {/* Inputs */}
        <div className="space-y-5">
          <div className="relative">
            <input
              type="text"
              placeholder="Username"
              className="peer w-full bg-transparent border-b-2 border-white/30 py-3 text-white placeholder-transparent focus:outline-none focus:border-green-400"
            />
            <label className="absolute left-0 top-3 text-white/50 text-sm peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-placeholder-shown:text-white/40 peer-focus:-top-3 peer-focus:text-xs peer-focus:text-green-400 transition-all">
              Username
            </label>
          </div>

          <div className="relative">
            <input
              type="email"
              placeholder="Email"
              className="peer w-full bg-transparent border-b-2 border-white/30 py-3 text-white placeholder-transparent focus:outline-none focus:border-green-400"
            />
            <label className="absolute left-0 top-3 text-white/50 text-sm peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-placeholder-shown:text-white/40 peer-focus:-top-3 peer-focus:text-xs peer-focus:text-green-400 transition-all">
              Email
            </label>
          </div>

          <div className="relative">
            <input
              type="password"
              placeholder="Password"
              className="peer w-full bg-transparent border-b-2 border-white/30 py-3 text-white placeholder-transparent focus:outline-none focus:border-green-400"
            />
            <label className="absolute left-0 top-3 text-white/50 text-sm peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-placeholder-shown:text-white/40 peer-focus:-top-3 peer-focus:text-xs peer-focus:text-green-400 transition-all">
              Password
            </label>
          </div>
        </div>

        {/* Button */}
        <button className="mt-10 w-full py-4 rounded-full bg-linear-to-r from-green-400 to-emerald-600 text-black font-bold tracking-widest hover:scale-105 transition shadow-[0_0_30px_rgba(0,255,150,0.6)]">
          CREATE ACCOUNT
        </button>

        {/* Bottom text */}
        <p className="text-center text-white/50 text-sm mt-6">
          Already have access?
          <Link to={"/"} className="ml-1 text-green-400 cursor-pointer hover:underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
