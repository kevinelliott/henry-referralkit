import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 mt-auto">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-violet-600 flex items-center justify-center">
              <svg width="12" height="12" viewBox="0 0 14 14" fill="none">
                <path d="M7 1L12 4V10L7 13L2 10V4L7 1Z" stroke="white" strokeWidth="1.5" strokeLinejoin="round"/>
              </svg>
            </div>
            <span className="text-sm font-semibold text-white">ReferralKit</span>
          </div>
          <div className="flex items-center gap-6 text-sm text-white/40">
            <Link href="/how-it-works" className="hover:text-white/70 transition-colors">How It Works</Link>
            <Link href="/pricing" className="hover:text-white/70 transition-colors">Pricing</Link>
            <Link href="/demo" className="hover:text-white/70 transition-colors">Demo</Link>
            <Link href="/signup" className="hover:text-white/70 transition-colors">Sign Up</Link>
          </div>
          <p className="text-xs text-white/30">© 2026 ReferralKit. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
