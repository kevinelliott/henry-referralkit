"use client";

import { useState } from "react";
import Nav from "../components/Nav";
import Footer from "../components/Footer";

const sampleReferrals = [
  { name: "Sarah K.", email: "s***@gmail.com", date: "Apr 5", status: "converted", reward: "$20" },
  { name: "Mike T.", email: "m***@outlook.com", date: "Apr 4", status: "converted", reward: "$20" },
  { name: "Emma R.", email: "e***@yahoo.com", date: "Apr 3", status: "pending", reward: "—" },
  { name: "James L.", email: "j***@gmail.com", date: "Apr 2", status: "pending", reward: "—" },
  { name: "Priya N.", email: "p***@icloud.com", date: "Mar 30", status: "converted", reward: "$20" },
];

const weeklyData = [
  { day: "Mon", clicks: 8, signups: 2 },
  { day: "Tue", clicks: 15, signups: 4 },
  { day: "Wed", clicks: 12, signups: 3 },
  { day: "Thu", clicks: 22, signups: 6 },
  { day: "Fri", clicks: 30, signups: 8 },
  { day: "Sat", clicks: 18, signups: 5 },
  { day: "Sun", clicks: 10, signups: 2 },
];

const maxClicks = Math.max(...weeklyData.map((d) => d.clicks));

export default function DemoPage() {
  const [email, setEmail] = useState("");
  const [refLink, setRefLink] = useState("");
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<"dashboard" | "widget">("dashboard");

  function generateLink() {
    if (!email.trim()) return;
    const code = email.split("@")[0].replace(/[^a-z0-9]/gi, "").toLowerCase().slice(0, 8);
    const suffix = Math.random().toString(36).slice(2, 6);
    setRefLink(`https://myapp.com/signup?ref=${code}_${suffix}`);
    setCopied(false);
  }

  function copyLink() {
    if (refLink) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }

  return (
    <>
      <Nav />
      <main className="flex-1 pt-24 pb-20 px-4">
        <div className="max-w-5xl mx-auto">

          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-white mb-4">See it in action</h1>
            <p className="text-white/50 max-w-xl mx-auto">
              Interactive demo — this is exactly what your users and you would see after installing ReferralKit.
            </p>
          </div>

          {/* Tab switcher */}
          <div className="flex items-center justify-center mb-8">
            <div className="bg-white/5 border border-white/10 rounded-xl p-1 flex gap-1">
              <button
                onClick={() => setActiveTab("dashboard")}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  activeTab === "dashboard" ? "bg-violet-600 text-white" : "text-white/50 hover:text-white"
                }`}
              >
                Admin Dashboard
              </button>
              <button
                onClick={() => setActiveTab("widget")}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  activeTab === "widget" ? "bg-violet-600 text-white" : "text-white/50 hover:text-white"
                }`}
              >
                User Widget
              </button>
            </div>
          </div>

          {activeTab === "dashboard" && (
            <div className="bg-[#0d0d18] border border-white/10 rounded-2xl overflow-hidden">
              {/* Dashboard header */}
              <div className="border-b border-white/5 px-6 py-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded bg-violet-600 flex items-center justify-center">
                    <svg width="10" height="10" viewBox="0 0 14 14" fill="none">
                      <path d="M7 1L12 4V10L7 13L2 10V4L7 1Z" stroke="white" strokeWidth="1.5" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <span className="text-sm font-semibold text-white">ReferralKit Dashboard</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-green-400 bg-green-400/10 px-2 py-0.5 rounded-full flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-green-400 rounded-full" />
                    Live
                  </span>
                </div>
              </div>

              <div className="p-6">
                {/* Stats row */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                  {[
                    { label: "Total Referrals", value: "47", change: "+12 this week" },
                    { label: "Converted", value: "18", change: "38% rate" },
                    { label: "Pending", value: "29", change: "62% pending" },
                    { label: "Rewards Paid", value: "$360", change: "+$60 this week" },
                  ].map((stat) => (
                    <div key={stat.label} className="bg-white/[0.03] border border-white/5 rounded-xl p-4">
                      <div className="text-xs text-white/40 mb-1">{stat.label}</div>
                      <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
                      <div className="text-xs text-violet-400">{stat.change}</div>
                    </div>
                  ))}
                </div>

                {/* Chart */}
                <div className="mb-8">
                  <h3 className="text-sm font-medium text-white/60 mb-4">Weekly activity</h3>
                  <div className="bg-white/[0.02] border border-white/5 rounded-xl p-5">
                    <div className="flex items-end gap-3 h-28">
                      {weeklyData.map((d) => (
                        <div key={d.day} className="flex-1 flex flex-col items-center gap-1">
                          <div className="w-full flex flex-col items-center gap-0.5">
                            <div
                              className="w-full bg-violet-600/30 rounded-t-sm"
                              style={{ height: `${(d.clicks / maxClicks) * 80}px` }}
                            />
                            <div
                              className="w-full bg-violet-600 rounded-t-sm"
                              style={{ height: `${(d.signups / maxClicks) * 80}px` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="flex gap-3 mt-3">
                      {weeklyData.map((d) => (
                        <div key={d.day} className="flex-1 text-center text-xs text-white/30">{d.day}</div>
                      ))}
                    </div>
                    <div className="flex items-center gap-4 mt-3">
                      <div className="flex items-center gap-1.5 text-xs text-white/40">
                        <div className="w-3 h-2 bg-violet-600/30 rounded-sm" /> Clicks
                      </div>
                      <div className="flex items-center gap-1.5 text-xs text-white/40">
                        <div className="w-3 h-2 bg-violet-600 rounded-sm" /> Signups
                      </div>
                    </div>
                  </div>
                </div>

                {/* Referrals table */}
                <div>
                  <h3 className="text-sm font-medium text-white/60 mb-4">Recent referrals</h3>
                  <div className="bg-white/[0.02] border border-white/5 rounded-xl overflow-hidden">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-white/5">
                          <th className="text-left p-3 text-xs text-white/30 font-medium">Name</th>
                          <th className="text-left p-3 text-xs text-white/30 font-medium hidden sm:table-cell">Email</th>
                          <th className="text-left p-3 text-xs text-white/30 font-medium hidden md:table-cell">Date</th>
                          <th className="text-left p-3 text-xs text-white/30 font-medium">Status</th>
                          <th className="text-right p-3 text-xs text-white/30 font-medium">Reward</th>
                        </tr>
                      </thead>
                      <tbody>
                        {sampleReferrals.map((r) => (
                          <tr key={r.name} className="border-b border-white/5 last:border-0">
                            <td className="p-3 text-white/80 font-medium">{r.name}</td>
                            <td className="p-3 text-white/40 hidden sm:table-cell font-mono text-xs">{r.email}</td>
                            <td className="p-3 text-white/40 hidden md:table-cell text-xs">{r.date}</td>
                            <td className="p-3">
                              <span className={`text-xs px-2 py-0.5 rounded-full ${
                                r.status === "converted"
                                  ? "bg-green-500/10 text-green-400"
                                  : "bg-yellow-500/10 text-yellow-400"
                              }`}>
                                {r.status}
                              </span>
                            </td>
                            <td className="p-3 text-right text-white/60 font-mono text-xs">{r.reward}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "widget" && (
            <div className="max-w-sm mx-auto">
              <div className="bg-[#0d0d18] border border-white/10 rounded-2xl p-6 mb-8">
                <h3 className="text-sm font-medium text-white/50 mb-4">
                  Try the referral link generator
                </h3>
                <div className="flex gap-2 mb-4">
                  <input
                    type="email"
                    placeholder="your@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && generateLink()}
                    className="flex-1 bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white placeholder-white/30 outline-none focus:border-violet-500/50"
                  />
                  <button
                    onClick={generateLink}
                    className="bg-violet-600 hover:bg-violet-500 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
                  >
                    Generate
                  </button>
                </div>

                {refLink && (
                  <div className="bg-[#13131e] border border-violet-500/20 rounded-xl p-5">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <div className="w-5 h-5 rounded bg-violet-600 flex items-center justify-center">
                          <svg width="10" height="10" viewBox="0 0 14 14" fill="none">
                            <path d="M7 1L12 4V10L7 13L2 10V4L7 1Z" stroke="white" strokeWidth="1.5" strokeLinejoin="round"/>
                          </svg>
                        </div>
                        <span className="text-xs font-medium text-white">Your Referral Link</span>
                      </div>
                      <span className="text-xs text-violet-400 bg-violet-600/10 px-2 py-0.5 rounded-full">Active</span>
                    </div>
                    <div className="bg-[#09090f] border border-white/10 rounded-lg p-3 flex items-center justify-between gap-2 mb-4">
                      <span className="text-xs text-white/60 font-mono truncate">{refLink}</span>
                      <button
                        onClick={copyLink}
                        className={`text-xs shrink-0 transition-colors ${copied ? "text-green-400" : "text-violet-400 hover:text-violet-300"}`}
                      >
                        {copied ? "Copied!" : "Copy"}
                      </button>
                    </div>
                    <div className="grid grid-cols-3 gap-3 text-center">
                      {[["5", "Clicks"], ["2", "Signups"], ["$40", "Earned"]].map(([val, lbl]) => (
                        <div key={lbl} className="bg-[#09090f] rounded-lg p-2">
                          <div className="text-sm font-bold text-white">{val}</div>
                          <div className="text-xs text-white/40">{lbl}</div>
                        </div>
                      ))}
                    </div>
                    <div className="mt-4 pt-4 border-t border-white/5">
                      <p className="text-xs text-white/40 text-center">
                        Earn <span className="text-violet-400">$20</span> for every paying customer you refer
                      </p>
                    </div>
                  </div>
                )}

                {!refLink && (
                  <p className="text-xs text-white/30 text-center">
                    Enter your email above to see what your referral widget would look like
                  </p>
                )}
              </div>

              <div className="bg-white/[0.02] border border-white/10 rounded-xl p-5">
                <h4 className="text-xs text-white/40 uppercase tracking-wide mb-3">Your stats</h4>
                <div className="space-y-3">
                  {[
                    { label: "Referral links shared", value: "5" },
                    { label: "Signups attributed", value: "2" },
                    { label: "Conversions", value: "2" },
                    { label: "Total rewards earned", value: "$40" },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center justify-between">
                      <span className="text-sm text-white/50">{item.label}</span>
                      <span className="text-sm font-medium text-white">{item.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

        </div>
      </main>
      <Footer />
    </>
  );
}
