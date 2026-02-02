import React from "react";
import { Link } from "react-router-dom";

export default function ProductHero() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-neutral-200 text-white">

      {/* blur shapes */}
      <div className="absolute -top-40 -left-40 w-125 h-125 bg-blue-600/40 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 -right-40 w-125 h-125 bg-blue-600/40 rounded-full blur-[120px]" />

      <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between px-16 py-24 gap-20">

        {/* TEXT SIDE */}
        <div className="max-w-xl">
          <h1 className="text-6xl font-extrabold leading-tight">
            FUTURE  
            <span className="block text-transparent bg-clip-text bg-linear-to-r from-purple-400 to-pink-500">
              SMART WATCH
            </span>
          </h1>

          <p className="mt-6 text-gray-300 text-lg">
            Designed for speed.  
            Built for comfort.  
            Made to stand out.
          </p>

          <div className="mt-10 flex gap-6">
            <button className="cursor-pointer px-8 py-4 bg-white text-black font-semibold hover:scale-105 transition">
              Buy now
            </button>
            <button className="cursor-pointer px-8 py-4 border border-white/30 hover:bg-white/10 transition">
              Explore
            </button>
          </div>
        </div>

        {/* PRODUCT IMAGE */}
        <div className="relative group">
          <img
            src="https://images.unsplash.com/photo-1523275335684-37898b6baf30"
            alt="product"
            className="cursor-pointer w-105 drop-shadow-[0_40px_60px_rgba(0,0,0,0.8)]
            group-hover:-translate-y-6 group-hover:rotate-2 transition duration-700"
          />

          {/* floating text */}
          <span className="absolute -bottom-10 left-1/2 -translate-x-1/2 text-sm tracking-widest text-gray-400">
            SERIES · X · 2026
          </span>
        </div>

      </div>
<Link to={"/home"} className="ml-17 rounded-lg cursor-pointer px-8 py-4 bg-neutral-100 border text-gray-700 font-semibold hover:scale-105 transition">
  Go Back Home
</Link>
    </div>
  );
}
