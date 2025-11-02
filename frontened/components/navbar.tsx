"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  const toggleMenu = (menu: string) => {
    setOpenMenu(openMenu === menu ? null : menu);
  };

  return (
    <nav className="bg-slate-950 border-b border-slate-800 text-gray-200">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-16">
        <Link href="/" className="font-bold text-2xl text-cyan-400">
          Aladdin AI
        </Link>

        <div className="flex gap-4 items-center relative">
          {/* Economic Overview */}
          <Link href="/" className="hover:text-cyan-400">Economic Overview</Link>

          {/* Countries Dropdown */}
          <div className="relative">
            <button onClick={() => toggleMenu("countries")} className="hover:text-cyan-400">
              Countries ▼
            </button>
            {openMenu === "countries" && (
              <div className="absolute bg-slate-900 border border-slate-700 rounded mt-2 w-40">
                <Link href="/countries/g20" className="block px-4 py-2 hover:bg-slate-800">G20</Link>
                <Link href="/countries/europe" className="block px-4 py-2 hover:bg-slate-800">Europe</Link>
                <Link href="/countries/asia" className="block px-4 py-2 hover:bg-slate-800">Asia</Link>
                <Link href="/countries/view-all" className="block px-4 py-2 hover:bg-slate-800">View All</Link>
              </div>
            )}
          </div>

          {/* Indicators */}
          <Link href="/indicators" className="hover:text-cyan-400">Indicators</Link>

          {/* Markets Dropdown */}
          <div className="relative">
            <button onClick={() => toggleMenu("markets")} className="hover:text-cyan-400">
              Markets ▼
            </button>
            {openMenu === "markets" && (
              <div className="absolute bg-slate-900 border border-slate-700 rounded mt-2 w-48">
                <Link href="/markets/equity" className="block px-4 py-2 hover:bg-slate-800">Equity Markets</Link>
                <Link href="/markets/fixed-income" className="block px-4 py-2 hover:bg-slate-800">Fixed Income Markets</Link>
                <Link href="/markets/hybrid" className="block px-4 py-2 hover:bg-slate-800">Hybrid Asset Class</Link>
              </div>
            )}
          </div>

          {/* Commodities Dropdown */}
          <div className="relative">
            <button onClick={() => toggleMenu("commodities")} className="hover:text-cyan-400">
              Commodities ▼
            </button>
            {openMenu === "commodities" && (
              <div className="absolute bg-slate-900 border border-slate-700 rounded mt-2 w-52">
                <Link href="/commodities/gold" className="block px-4 py-2 hover:bg-slate-800">Gold</Link>
                <Link href="/commodities/energy" className="block px-4 py-2 hover:bg-slate-800">Energy Complex</Link>
                <Link href="/commodities/metals-agriculture" className="block px-4 py-2 hover:bg-slate-800">Metals / Agriculture</Link>
              </div>
            )}
          </div>

          {/* Analytics Dropdown */}
          <div className="relative">
            <button onClick={() => toggleMenu("analytics")} className="hover:text-cyan-400">
              Analytics / Forecast ▼
            </button>
            {openMenu === "analytics" && (
              <div className="absolute bg-slate-900 border border-slate-700 rounded mt-2 w-64">
                <Link href="/analytics/country-risk" className="block px-4 py-2 hover:bg-slate-800">Country Risk & Sovereign</Link>
                <Link href="/analytics/emerging-markets" className="block px-4 py-2 hover:bg-slate-800">Emerging Markets</Link>
                <Link href="/analytics/alternative-data" className="block px-4 py-2 hover:bg-slate-800">Alternative Data & Sentiment</Link>
                <Link href="/analytics/portfolio-risk" className="block px-4 py-2 hover:bg-slate-800">Portfolio & Risk Management</Link>
              </div>
            )}
          </div>

          {/* Aladdin AI Dropdown */}
          <div className="relative">
            <button onClick={() => toggleMenu("aladdin")} className="hover:text-cyan-400">
              Aladdin AI ▼
            </button>
            {openMenu === "aladdin" && (
              <div className="absolute bg-slate-900 border border-slate-700 rounded mt-2 w-52">
                <Link href="/aladdin/intro" className="block px-4 py-2 hover:bg-slate-800">Introduction</Link>
                <Link href="/aladdin/wish" className="block px-4 py-2 hover:bg-slate-800">Wish to Know</Link>
                <Link href="/aladdin/create-portfolio" className="block px-4 py-2 hover:bg-slate-800">Create Portfolio</Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
