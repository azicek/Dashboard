import React from "react";
import { Link } from "react-router-dom";

const customers = [
  {
    name: "Apple",
    src: "https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg",
    link: "https://apple.com",
  },
  {
    name: "Amazon",
    src: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg",
    link: "https://amazon.com",
  },
  {
    name: "Google",
    src: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg",
    link: "https://google.com",
  },
  {
    name: "Microsoft",
    src: "https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg",
    link: "https://microsoft.com",
  },
  {
    name: "Netflix",
    src: "https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg",
    link: "https://netflix.com",
  },
  {
    name: "Meta",
    src: "https://upload.wikimedia.org/wikipedia/commons/0/05/Meta_Platforms_Inc._logo.svg",
    link: "https://meta.com",
  },
];

export default function Dashboard() {
  return (
    <div className="h-screen flex bg-neutral-950 text-white">

      {/* SIDEBAR */}
      <aside className="hidden md:flex w-64 flex-col border-r border-white/10 px-6 py-8">
        <h1 className="text-2xl font-bold mb-12 tracking-tight">
          Admin<span className="text-purple-400">.</span>
        </h1>

        <nav className="flex flex-col gap-4 text-gray-400 text-sm">
          <a className="hover:text-white cursor-pointer">Overview</a>
          <a className="text-white cursor-pointer">Customers</a>
          <a className="hover:text-white cursor-pointer">Analytics</a>
          <a className="hover:text-white cursor-pointer">Settings</a>
        </nav>

        <Link to={"/home"} className="mt-auto text-xl text-gray-500">
          Go Back home
        </Link>
      </aside>

      {/* MAIN */}
      <main className="flex-1 flex flex-col overflow-hidden">

        {/* HEADER */}
        <header className="h-16 border-b border-white/10 flex items-center justify-between px-6">
          <h2 className="font-semibold text-lg">Customers</h2>
          <span className="text-sm text-gray-400">Dashboard</span>
        </header>

        {/* CONTENT */}
        <section className="flex-1 overflow-y-auto px-6 py-10">

          {/* STATS */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-10 text-gray-400 text-sm">
            <div>
              <p>Total Customers</p>
              <p className="text-3xl font-semibold text-white mt-1">12,480</p>
            </div>
            <div>
              <p>Active</p>
              <p className="text-3xl font-semibold text-white mt-1">8,942</p>
            </div>
            <div>
              <p>Enterprise</p>
              <p className="text-3xl font-semibold text-white mt-1">1,204</p>
            </div>
            <div>
              <p>Growth</p>
              <p className="text-3xl font-semibold text-green-400 mt-1">+18%</p>
            </div>
          </div>

          {/* DIVIDER */}
          <div className="my-12 h-px bg-white/10" />

          {/* CUSTOMERS */}
          <div>
            <h3 className="text-xl font-semibold mb-8">
              Trusted Companies
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-y-16">
              {customers.map((c, i) => (
                <a
                  key={i}
                  href={c.link}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center cursor-pointer group"
                >
                  <img
                    src={c.src}
                    alt={c.name}
                    className="
                      h-8
                      grayscale opacity-50
                      group-hover:grayscale-0
                      group-hover:opacity-100
                      group-hover:-translate-y-1
                      transition-all duration-300
                    "
                  />
                </a>
              ))}
            </div>
          </div>

          {/* DIVIDER */}
          <div className="my-14 h-px bg-white/10" />

          {/* ACTIVITY */}
          <div>
            <h3 className="text-xl font-semibold mb-4">
              Recent Activity
            </h3>

            <ul className="space-y-4 text-sm text-gray-400">
              <li>Apple upgraded to Enterprise plan</li>
              <li>Amazon added 12 new members</li>
              <li>Google usage increased by 22%</li>
              <li>Microsoft renewed subscription</li>
            </ul>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="h-14 border-t border-white/10 flex items-center justify-between px-6 text-sm text-gray-400">
          <span>© 2026 Admin Dashboard</span>
          <div className="flex gap-6">
            <a className="hover:text-white">Docs</a>
            <a className="hover:text-white">Support</a>
            <a className="hover:text-white">Privacy</a>
          </div>
        </footer>

      </main>
    </div>
  );
}
