import React from "react";
import { Link } from "react-router-dom";

const faqs = [
  {
    question: "How to create a new trade?",
    answer: "Go to the Trade section and click 'New Trade'. Fill out the required info.",
  },
  {
    question: "How to view customer details?",
    answer: "Navigate to Customers section and click on a customer name.",
  },
  {
    question: "How to export reports?",
    answer: "Use the Export button in the Analytics section to download CSV or PDF.",
  },
  {
    question: "How to reset my password?",
    answer: "Go to Settings → Account → Reset Password.",
  },
];

export default function HelpSection() {
  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 p-8 font-sans">

      {/* HEADER */}
      <header className="mb-8 flex justify-between items-center">
        <h1 className="text-3xl font-bold">Help Center</h1>
        <button className="px-4 py-2 bg-blue-600 rounded-lg cursor-pointer hover:bg-blue-700 transition">
          Submit Ticket
        </button>
      </header>

      {/* SEARCH BAR */}
      <div className="mb-12">
        <input
          type="text"
          placeholder="Search for help..."
          className="w-full p-3 rounded-lg bg-gray-800 text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
        />
      </div>

      {/* FAQ SECTION */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {faqs.map((faq, i) => (
          <div
            key={i}
            className="p-6 bg-gray-800 rounded-2xl shadow-md cursor-pointer hover:bg-gray-700 transition transform hover:-translate-y-1"
          >
            <h3 className="text-lg font-bold mb-2">{faq.question}</h3>
            <p className="text-gray-300">{faq.answer}</p>
          </div>
        ))}
      </section>

      {/* QUICK LINKS */}
      <section className="mt-12 mb-9">
        <h2 className="text-2xl font-semibold mb-6">Quick Links</h2>
        <div className="flex flex-wrap gap-4">
          {["Trade", "Customers", "Analytics", "Settings"].map((link, i) => (
            <div
              key={i}
              className="px-5 py-3 bg-gray-800 rounded-lg shadow cursor-pointer hover:bg-gray-700 transition"
            >
              {link}
            </div>
          ))}
        </div>
      </section>
<Link to={"/home"} className="px-4 py-2  bg-blue-600 rounded-lg cursor-pointer hover:bg-blue-700 transition ">Home back</Link>
    </div>
  );
}
