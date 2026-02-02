import React from "react";
import { Link } from "react-router-dom";

const customers = [
  { name: "Apple", color: "bg-red-600" },
  { name: "Amazon", color: "bg-yellow-500" },
  { name: "Google", color: "bg-blue-500" },
  { name: "Microsoft", color: "bg-green-500" },
  { name: "Netflix", color: "bg-pink-500" },
  { name: "Meta", color: "bg-purple-500" },
];

const calls = [
  { name: "Apple", type: "Incoming", duration: "04:32" },
  { name: "Amazon", type: "Outgoing", duration: "03:21" },
  { name: "Google", type: "Incoming", duration: "02:18" },
  { name: "Microsoft", type: "Outgoing", duration: "05:41" },
];

export default function DarkCreativeDashboard() {
  return (
    <div className="min-h-screen bg-gray-900 p-8 font-sans text-gray-100">

      {/* HEADER */}
      <header className="mb-12 flex justify-between items-center">
        <h1 className="text-4xl font-bold">Welcome Back!</h1>
        <Link to={"/home"} className="px-4 py-2 bg-gray-700 rounded-lg shadow-lg hover:bg-gray-600 cursor-pointer transition">
          Home Back
        </Link>
        <button className="px-4 py-2 bg-blue-600 rounded-lg shadow-lg hover:bg-blue-700 cursor-pointer transition">
          New Action
        </button>
      </header>

      {/* CUSTOMERS GRID */}
      <section className="mb-16 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
        {customers.map((c, i) => (
          <div
            key={i}
            className={`flex items-center justify-center h-24 rounded-xl ${c.color} font-bold text-white shadow-lg cursor-pointer transform transition-transform hover:scale-105`}
          >
            {c.name}
          </div>
        ))}
      </section>

      {/* CALLS SECTION */}
      <section className="mb-16">
        <h2 className="text-2xl font-semibold mb-6">Recent Calls</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {calls.map((call, i) => (
            <div
              key={i}
              className="p-6 bg-gray-800 rounded-2xl shadow-md cursor-pointer transition transform hover:scale-105 hover:shadow-lg"
            >
              <h3 className="text-lg font-bold mb-2">{call.name}</h3>
              <p className="text-gray-300">{call.type} call</p>
              <p className="mt-2 font-semibold text-gray-200">Duration: {call.duration}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ACTIVITY SECTION */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Activity</h2>
        <ul className="space-y-4">
          {[
            "Apple upgraded their plan",
            "Amazon added 12 new members",
            "Google usage increased by 22%",
            "Microsoft renewed subscription",
          ].map((item, i) => (
            <li
              key={i}
              className="p-4 bg-gray-800 rounded-xl shadow cursor-pointer transition transform hover:scale-99"
            >
              {item}
            </li>
          ))}
        </ul>
      </section>

    </div>
  );
}
