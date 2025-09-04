import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-12">
      <div className="max-w-7xl mx-auto p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
        {/* Brand Section */}
        <div className="text-center md:text-left">
          <h3 className="text-lg font-bold text-white mb-2">Statly</h3>
          <p className="text-sm leading-relaxed">
            Your global market dashboard for{" "}
            <span className="font-semibold">indices, commodities, currencies, bonds & ADRs</span>.
          </p>
        </div>

        {/* Quick Links */}
        <div className="text-center md:text-left">
          <h4 className="font-semibold text-white mb-2">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/about" className="hover:text-white">About Us</Link></li>
            <li><Link href="/privacy" className="hover:text-white">Privacy Policy</Link></li>
            <li><Link href="/terms" className="hover:text-white">Terms & Conditions</Link></li>
            <li><Link href="/disclaimer" className="hover:text-white">Disclaimer</Link></li>
          </ul>
        </div>

        {/* Market Links */}
        <div className="text-center md:text-left">
          <h4 className="font-semibold text-white mb-2">Markets</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/markets/indian" className="hover:text-white">🇮🇳 Indian</Link></li>
            <li><Link href="/markets/us" className="hover:text-white">🇺🇸 US</Link></li>
            <li><Link href="/markets/european" className="hover:text-white">🇪🇺 European</Link></li>
            <li><Link href="/markets/asian" className="hover:text-white">🌏 Asian</Link></li>
            <li><Link href="/markets/commodities" className="hover:text-white">⛽ Commodities</Link></li>
            <li><Link href="/markets/currencies" className="hover:text-white">💱 Currencies</Link></li>
            <li><Link href="/markets/bonds" className="hover:text-white">📉 Bonds</Link></li>
            <li><Link href="/markets/adrs" className="hover:text-white">📈 ADRs</Link></li>
          </ul>
        </div>

        {/* Stocks Links */}
<div>
  <h4 className="font-semibold text-white mb-2">Stocks</h4>
  <ul className="space-y-2 text-sm">
    <li><Link href="/stocks/nifty" className="hover:text-white">📊 Nifty 50</Link></li>
    <li><Link href="/stocks/bse" className="hover:text-white">📈 BSE Sensex</Link></li>
    <li><Link href="/stocks/banknifty" className="hover:text-white">🏦 BankNifty</Link></li>
  </ul>
</div>

        {/* Contact Info */}
        <div className="text-center md:text-left">
          <h4 className="font-semibold text-white mb-2">Contact</h4>
          <p className="text-sm flex justify-center md:justify-start items-center gap-2">
            📧 <a href="mailto:support@statly.in" className="hover:text-white">support@statly.in</a>
          </p>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700 mt-6 py-4 text-center text-xs text-gray-400">
        © {new Date().getFullYear()} <span className="font-semibold text-white">Statly</span>. All rights reserved.
      </div>
    </footer>
  );
}