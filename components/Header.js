import Link from "next/link";
import { useRouter } from "next/router";
import { useState } from "react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const router = useRouter();

  const isActive = (path) =>
    router.pathname === path ? "text-blue-600 font-semibold" : "text-gray-700";

  return (
    <header className="bg-white shadow sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <Link href="/" className="text-2xl font-bold text-blue-600">
            Statly
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex space-x-6 items-center">

            {/* Dropdown */}
            <div className="relative group">
              <span className="cursor-pointer text-gray-700 group-hover:text-blue-600">
                Markets ▼
              </span>
              <div className="absolute hidden group-hover:block bg-white shadow-lg rounded w-52 z-10">
                <Link href="/markets/indian" className="block px-4 py-2 hover:bg-gray-100">🇮🇳 Indian</Link>
                <Link href="/markets/us" className="block px-4 py-2 hover:bg-gray-100">🇺🇸 US</Link>
                <Link href="/markets/european" className="block px-4 py-2 hover:bg-gray-100">🇪🇺 European</Link>
                <Link href="/markets/asian" className="block px-4 py-2 hover:bg-gray-100">🌏 Asian</Link>
                <Link href="/markets/commodities" className="block px-4 py-2 hover:bg-gray-100">⛽ Commodities</Link>
                <Link href="/markets/currencies" className="block px-4 py-2 hover:bg-gray-100">💱 Currencies</Link>
                <Link href="/markets/bonds" className="block px-4 py-2 hover:bg-gray-100">📉 Bonds</Link>
                <Link href="/markets/adrs" className="block px-4 py-2 hover:bg-gray-100">📈 ADRs</Link>
              </div>
            </div>



            {/* Stocks Dropdown */}
<div className="relative group">
  <span className="cursor-pointer text-gray-700 group-hover:text-blue-600">
    Stocks ▼
  </span>
  <div className="absolute hidden group-hover:block bg-white shadow-lg rounded w-52 z-10">
    <Link href="/stocks/nifty" className="block px-4 py-2 hover:bg-gray-100">📊 Nifty 50</Link>
    <Link href="/stocks/bse" className="block px-4 py-2 hover:bg-gray-100">📈 BSE Sensex</Link>
    <Link href="/stocks/banknifty" className="block px-4 py-2 hover:bg-gray-100">🏦 BankNifty</Link>
  </div>
</div>
          </nav>

          {/* Mobile Hamburger */}
          <button
            className="md:hidden p-2 text-3xl text-gray-700"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? "✖" : "☰"}
          </button>
        </div>
      </div>

      {/* Mobile Fullscreen Menu */}
      {menuOpen && (
        <div className="fixed inset-0 bg-white z-40 flex flex-col p-6 overflow-y-auto">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-blue-600">📊 Menu</h2>
            <button
              className="text-3xl text-gray-700"
              onClick={() => setMenuOpen(false)}
            >
              ✖
            </button>
          </div>

          <nav className="flex flex-col space-y-4 text-lg">

            <div className="mt-6">
              <p className="font-semibold text-gray-700 mb-3">🌍 Markets</p>
              <div className="grid grid-cols-2 gap-3">
                <Link href="/markets/indian" onClick={() => setMenuOpen(false)} className="px-3 py-2 rounded bg-gray-100 hover:bg-blue-50">🇮🇳 Indian</Link>
                <Link href="/markets/us" onClick={() => setMenuOpen(false)} className="px-3 py-2 rounded bg-gray-100 hover:bg-blue-50">🇺🇸 US</Link>
                <Link href="/markets/european" onClick={() => setMenuOpen(false)} className="px-3 py-2 rounded bg-gray-100 hover:bg-blue-50">🇪🇺 European</Link>
                <Link href="/markets/asian" onClick={() => setMenuOpen(false)} className="px-3 py-2 rounded bg-gray-100 hover:bg-blue-50">🌏 Asian</Link>
                <Link href="/markets/commodities" onClick={() => setMenuOpen(false)} className="px-3 py-2 rounded bg-gray-100 hover:bg-blue-50">⛽ Commodities</Link>
                <Link href="/markets/currencies" onClick={() => setMenuOpen(false)} className="px-3 py-2 rounded bg-gray-100 hover:bg-blue-50">💱 Currencies</Link>
                <Link href="/markets/bonds" onClick={() => setMenuOpen(false)} className="px-3 py-2 rounded bg-gray-100 hover:bg-blue-50">📉 Bonds</Link>
                <Link href="/markets/adrs" onClick={() => setMenuOpen(false)} className="px-3 py-2 rounded bg-gray-100 hover:bg-blue-50">📈 ADRs</Link>
              </div>
            </div>

            <div className="mt-6">
  <p className="font-semibold text-gray-700 mb-3">📊 Stocks</p>
  <div className="grid grid-cols-2 gap-3">
    <Link href="/stocks/nifty" className="px-3 py-2 rounded bg-gray-100 hover:bg-blue-50">Nifty 50</Link>
    <Link href="/stocks/bse" className="px-3 py-2 rounded bg-gray-100 hover:bg-blue-50">BSE Sensex</Link>
    <Link href="/stocks/banknifty" className="px-3 py-2 rounded bg-gray-100 hover:bg-blue-50">BankNifty</Link>
  </div>
</div>
          </nav>
        </div>
      )}
    </header>
  );
}