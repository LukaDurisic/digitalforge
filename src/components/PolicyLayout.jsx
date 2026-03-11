import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function PolicyLayout({ title, lastUpdated, children }) {

  return (
    <div className="min-h-screen bg-paper">
      {/* Navbar */}
      <nav className="fixed top-4 left-1/2 -translate-x-1/2 z-[100] px-6 py-3 flex items-center gap-8 bg-paper/70 backdrop-blur-xl border border-bordergrey shadow-lg rounded-[2rem]">
        <Link
          to="/"
          className="font-bold text-lg lg:text-xl tracking-tight text-black"
        >
          Digital<span className="text-signal">Forge</span>
        </Link>

        <Link
          to="/"
          className="hidden md:inline-flex items-center gap-2 text-sm font-medium text-grey hover:text-black transition-colors"
        >
          <ArrowLeft size={14} />
          Back to Home
        </Link>
      </nav>

      {/* Content */}
      <main className="max-w-3xl mx-auto px-6 md:px-12 pt-32 pb-24">
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-[2px] bg-signal" />
            <span className="text-xs font-mono text-grey uppercase tracking-widest">
              Legal
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            {title}
          </h1>
          <p className="text-grey text-sm font-mono">
            Last updated: {lastUpdated}
          </p>
        </div>

        <div className="policy-content space-y-8 text-black/80 leading-relaxed">
          {children}
        </div>

        {/* Back link */}
        <div className="mt-16 pt-8 border-t border-bordergrey">
          <Link
            to="/"
            className="group btn-magnetic inline-flex items-center gap-2 bg-signal text-offwhite font-semibold px-6 py-3 rounded-[2rem] text-sm cursor-pointer"
          >
            <span className="btn-bg bg-black rounded-[2rem]" />
            <span className="relative z-10 flex items-center gap-2 transition-colors duration-300">
              <ArrowLeft size={14} /> Back to Home
            </span>
          </Link>
        </div>
      </main>

      {/* Minimal Footer */}
      <footer className="bg-charcoal text-offwhite">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-12">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h3 className="text-xl font-bold tracking-tight mb-1">
                Digital<span className="text-signal">Forge</span>
              </h3>
              <span className="text-offwhite/50 text-xs font-mono">
                © 2026 DigitalForge. All rights reserved.
              </span>
            </div>
            <div className="flex gap-6">
              <Link
                to="/privacy"
                className="text-offwhite/60 hover:text-offwhite text-sm transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                to="/terms"
                className="text-offwhite/60 hover:text-offwhite text-sm transition-colors"
              >
                Terms of Service
              </Link>
              <Link
                to="/cookies"
                className="text-offwhite/60 hover:text-offwhite text-sm transition-colors"
              >
                Cookie Policy
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
