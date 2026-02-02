import React from "react";
import { Link } from "react-router-dom";

const trades = [
  { pair: "BTC/USD", type: "Buy", progress: 75 },
  { pair: "ETH/USD", type: "Sell", progress: 40 },
  { pair: "BNB/USD", type: "Buy", progress: 60 },
  { pair: "ADA/USD", type: "Sell", progress: 30 },
  { pair: "SOL/USD", type: "Buy", progress: 90 },
  { pair: "DOGE/USD", type: "Sell", progress: 55 },
];

export default function TradeDashboard() {
  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 p-8 font-sans">

      {/* HEADER */}
      <header className="mb-8 flex justify-between items-center">
        <h1 className="text-3xl font-bold">Trade Overview</h1>
        <Link to={"/home"} className="px-4 py-2 bg-gray-700 rounded-lg cursor-pointer hover:bg-gray-600 transition">
          Home Back
        </Link>
        <button className="px-4 py-2 bg-blue-600 rounded-lg cursor-pointer hover:bg-blue-700 transition">
          New Trade
        </button>
      </header>

      {/* TRADE TABLE */}
      <div className="overflow-x-auto">
        <table className="min-w-full bg-gray-800 rounded-xl shadow-md">
          <thead>
            <tr className="text-left text-gray-400 uppercase text-sm">
              <th className="px-6 py-3">Pair</th>
              <th className="px-6 py-3">Type</th>
              <th className="px-6 py-3">Progress</th>
            </tr>
          </thead>
          <tbody>
            {trades.map((trade, i) => (
              <tr
                key={i}
                className="border-b border-gray-700 hover:bg-gray-700 transition cursor-pointer"
              >
                <td className="px-6 py-4 font-medium">{trade.pair}</td>
                <td className="px-6 py-4">{trade.type}</td>
                <td className="px-6 py-4">
                  <div className="w-full bg-gray-700 rounded-full h-4 overflow-hidden">
                    <div
                      className={`h-4 rounded-full ${
                        trade.type === "Buy" ? "bg-green-500" : "bg-red-500"
                      }`}
                      style={{ width: `${trade.progress}%` }}
                    ></div>
                  </div>
                  <span className="text-xs text-gray-300 mt-1 block">
                    {trade.progress}%
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
