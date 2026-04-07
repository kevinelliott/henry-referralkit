"use client";

import { useState } from "react";
import Nav from "../components/Nav";
import Footer from "../components/Footer";

export default function SignupPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    users: "",
  });

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name || !form.email) return;
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <>
        <Nav />
        <main className="flex-1 pt-24 pb-20 px-4 flex items-center justify-center">
          <div className="text-center max-w-md">
            <div className="w-16 h-16 rounded-full bg-green-500/10 border border-green-500/20 flex items-center justify-center mx-auto mb-6">
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                <path d="M5 14L11 20L23 8" stroke="#22c55e" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <h1 className="text-3xl font-bold text-white mb-3">You&apos;re #848 on the list!</h1>
            <p className="text-white/50 mb-6">
              We&apos;ll email <span className="text-white">{form.email}</span> when ReferralKit is ready for you.
              Early access is rolling out over the next few weeks.
            </p>
            <div className="bg-white/[0.02] border border-white/10 rounded-xl p-5 mb-8">
              <p className="text-sm text-white/60 mb-3">Move up the waitlist by sharing:</p>
              <div className="bg-[#09090f] border border-white/10 rounded-lg p-3 flex items-center justify-between gap-2">
                <span className="text-xs text-white/50 font-mono truncate">
                  https://referralkit.io/?ref={form.email.split("@")[0].replace(/[^a-z0-9]/gi, "").toLowerCase().slice(0, 8)}
                </span>
                <button className="text-xs text-violet-400 hover:text-violet-300 shrink-0">Copy</button>
              </div>
            </div>
            <div className="flex items-center justify-center gap-4 text-sm text-white/40">
              <span>847 founders already waiting</span>
              <span>·</span>
              <span>14-day free trial</span>
            </div>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Nav />
      <main className="flex-1 pt-24 pb-20 px-4">
        <div className="max-w-lg mx-auto">

          {/* Header */}
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 bg-violet-600/10 border border-violet-500/20 rounded-full px-3 py-1 text-xs text-violet-400 mb-5">
              <span className="w-1.5 h-1.5 bg-violet-400 rounded-full" />
              847 founders on the waitlist
            </div>
            <h1 className="text-4xl font-bold text-white mb-4">Join the waitlist</h1>
            <p className="text-white/50">
              Get early access to ReferralKit and start growing via referrals before your competitors.
            </p>
          </div>

          {/* Form */}
          <div className="bg-white/[0.02] border border-white/10 rounded-2xl p-7">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-xs text-white/50 mb-1.5">Your name *</label>
                <input
                  type="text"
                  required
                  placeholder="Jordan Martinez"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-white/25 outline-none focus:border-violet-500/60 transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs text-white/50 mb-1.5">Work email *</label>
                <input
                  type="email"
                  required
                  placeholder="jordan@mycompany.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-white/25 outline-none focus:border-violet-500/60 transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs text-white/50 mb-1.5">Company / Product name</label>
                <input
                  type="text"
                  placeholder="Acme SaaS"
                  value={form.company}
                  onChange={(e) => setForm({ ...form, company: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-white/25 outline-none focus:border-violet-500/60 transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs text-white/50 mb-1.5">Current monthly active users</label>
                <select
                  value={form.users}
                  onChange={(e) => setForm({ ...form, users: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white outline-none focus:border-violet-500/60 transition-colors appearance-none"
                  style={{ backgroundColor: "rgba(255,255,255,0.03)" }}
                >
                  <option value="" className="bg-[#0d0d18]">Select range</option>
                  <option value="0-100" className="bg-[#0d0d18]">0–100</option>
                  <option value="100-500" className="bg-[#0d0d18]">100–500</option>
                  <option value="500-2000" className="bg-[#0d0d18]">500–2,000</option>
                  <option value="2000-10000" className="bg-[#0d0d18]">2,000–10,000</option>
                  <option value="10000+" className="bg-[#0d0d18]">10,000+</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full bg-violet-600 hover:bg-violet-500 text-white font-semibold py-3 rounded-lg transition-colors text-sm"
              >
                Join Waitlist — Free
              </button>
            </form>

            <p className="text-xs text-white/30 text-center mt-5">
              No spam. No credit card. We&apos;ll email you when your spot is ready.
            </p>
          </div>

          {/* Social proof */}
          <div className="mt-8 grid grid-cols-3 gap-4 text-center">
            {[
              { value: "847", label: "On waitlist" },
              { value: "5 min", label: "Setup time" },
              { value: "14 days", label: "Free trial" },
            ].map((item) => (
              <div key={item.label} className="bg-white/[0.02] border border-white/5 rounded-xl p-4">
                <div className="text-xl font-bold text-white mb-1">{item.value}</div>
                <div className="text-xs text-white/40">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
