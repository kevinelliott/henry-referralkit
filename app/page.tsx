import Link from "next/link";
import Nav from "./components/Nav";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main className="flex-1">
        {/* Hero */}
        <section className="relative pt-28 pb-20 px-4 overflow-hidden">
          <div className="absolute inset-0 bg-grid opacity-50" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-violet-700/10 rounded-full blur-[100px] pointer-events-none" />
          <div className="relative max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-violet-600/10 border border-violet-500/20 rounded-full px-3 py-1 text-xs text-violet-400 mb-6">
              <span className="w-1.5 h-1.5 bg-violet-400 rounded-full" />
              Now in early access — 847 founders on the waitlist
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white mb-6 leading-tight">
              Add a referral program to<br />
              <span className="gradient-text">your SaaS in 5 minutes</span>
            </h1>
            <p className="text-lg text-white/60 max-w-2xl mx-auto mb-10">
              Stop leaving word-of-mouth growth on the table. Drop in one script tag and get a full
              referral system — tracking, rewards, dashboard — without building it yourself.
            </p>

            {/* Code snippet */}
            <div className="bg-[#0f0f1a] border border-violet-500/20 rounded-xl p-4 mb-10 max-w-2xl mx-auto text-left">
              <div className="flex items-center gap-1.5 mb-3">
                <div className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
                <div className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
                <span className="ml-2 text-xs text-white/30">index.html</span>
              </div>
              <pre className="text-sm leading-relaxed">
                <code>
                  <span className="text-white/40">{"<head>"}</span>{"\n"}
                  {"  "}
                  <span className="text-violet-400">{"<script"}</span>
                  {" "}
                  <span className="text-blue-300">src</span>
                  <span className="text-white/60">=</span>
                  <span className="text-green-300">{'"https://referralkit.io/embed.js"'}</span>
                  {"\n  "}
                  {"         "}
                  <span className="text-blue-300">data-key</span>
                  <span className="text-white/60">=</span>
                  <span className="text-green-300">{'"YOUR_API_KEY"'}</span>
                  <span className="text-violet-400">{"></script>"}</span>
                  {"\n"}
                  <span className="text-white/40">{"</head>"}</span>
                </code>
              </pre>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/signup"
                className="bg-violet-600 hover:bg-violet-500 text-white font-semibold px-6 py-3 rounded-lg transition-colors text-sm"
              >
                Start Free Trial — No Credit Card
              </Link>
              <Link
                href="/demo"
                className="text-white/60 hover:text-white text-sm flex items-center gap-2 transition-colors"
              >
                See the demo
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M2.5 7H11.5M8 3.5L11.5 7L8 10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </Link>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="py-20 px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-14">
              <h2 className="text-3xl font-bold text-white mb-3">Everything you need, nothing you don&apos;t</h2>
              <p className="text-white/50 text-sm">Built for indie hackers and early-stage founders who move fast.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  icon: (
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <path d="M4 5h12M4 10h12M4 15h6" stroke="#7C3AED" strokeWidth="1.5" strokeLinecap="round"/>
                    </svg>
                  ),
                  title: "One Script Tag",
                  desc: `Drop it in your <head>, done. Tracks referrals automatically via URL params — no backend code required.`,
                },
                {
                  icon: (
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <rect x="3" y="5" width="14" height="12" rx="2" stroke="#7C3AED" strokeWidth="1.5"/>
                      <path d="M7 9h2M7 13h6M11 9h2" stroke="#7C3AED" strokeWidth="1.5" strokeLinecap="round"/>
                      <path d="M7 3v4M13 3v4" stroke="#7C3AED" strokeWidth="1.5" strokeLinecap="round"/>
                    </svg>
                  ),
                  title: "Referral Dashboard",
                  desc: "Your users get their own referral link. Track who referred who, conversion rates, and reward status in real time.",
                },
                {
                  icon: (
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <circle cx="10" cy="10" r="7" stroke="#7C3AED" strokeWidth="1.5"/>
                      <path d="M10 7v3l2 2" stroke="#7C3AED" strokeWidth="1.5" strokeLinecap="round"/>
                    </svg>
                  ),
                  title: "Flexible Rewards",
                  desc: "Set cash rewards, credits, or discounts. We handle the tracking — you decide what motivates your users.",
                },
              ].map((feature) => (
                <div
                  key={feature.title}
                  className="bg-white/[0.02] card-border rounded-xl p-6"
                >
                  <div className="w-9 h-9 bg-violet-600/10 rounded-lg flex items-center justify-center mb-4">
                    {feature.icon}
                  </div>
                  <h3 className="font-semibold text-white mb-2">{feature.title}</h3>
                  <p className="text-sm text-white/50 leading-relaxed">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="py-20 px-4 border-t border-white/5">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-14">
              <h2 className="text-3xl font-bold text-white mb-3">Up and running in minutes</h2>
              <p className="text-white/50 text-sm">Three steps from zero to viral growth loop.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { step: "01", title: "Add the script", desc: "Paste one script tag into your HTML head. Works with React, Next.js, plain HTML — anything." },
                { step: "02", title: "Users get links", desc: "Every signed-in user automatically gets a unique referral link they can share anywhere." },
                { step: "03", title: "Referrals tracked", desc: "We track clicks, signups, and conversions via URL params. You see everything in your dashboard." },
              ].map((step) => (
                <div key={step.step} className="relative">
                  <div className="text-5xl font-black text-violet-600/10 mb-3 font-mono">{step.step}</div>
                  <h3 className="font-semibold text-white mb-2">{step.title}</h3>
                  <p className="text-sm text-white/50 leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonial */}
        <section className="py-20 px-4 border-t border-white/5">
          <div className="max-w-2xl mx-auto text-center">
            <svg width="32" height="24" viewBox="0 0 32 24" fill="none" className="mx-auto mb-6 opacity-30">
              <path d="M0 24V14.4C0 10.56 0.96 7.36 2.88 4.8C4.88 2.24 7.76 0.64 11.52 0L13.44 3.36C11.04 3.92 9.2 5.04 7.92 6.72C6.72 8.4 6.12 10.32 6.12 12.48H12V24H0ZM20 24V14.4C20 10.56 20.96 7.36 22.88 4.8C24.88 2.24 27.76 0.64 31.52 0L33.44 3.36C31.04 3.92 29.2 5.04 27.92 6.72C26.72 8.4 26.12 10.32 26.12 12.48H32V24H20Z" fill="white"/>
            </svg>
            <p className="text-lg text-white/80 leading-relaxed mb-6">
              We added ReferralKit in 20 minutes. Within a week, 30% of our new signups came from
              referrals. It&apos;s the highest-ROI thing we&apos;ve done this quarter.
            </p>
            <div className="flex items-center justify-center gap-3">
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-violet-500 to-purple-700 flex items-center justify-center text-xs font-bold text-white">JM</div>
              <div className="text-left">
                <p className="text-sm font-medium text-white">Jordan M.</p>
                <p className="text-xs text-white/40">Founder, B2B SaaS</p>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing preview */}
        <section className="py-20 px-4 border-t border-white/5">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-14">
              <h2 className="text-3xl font-bold text-white mb-3">Simple, honest pricing</h2>
              <p className="text-white/50 text-sm">Less than what you&apos;d pay for lunch with your co-founder.</p>
            </div>
            <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto mb-10">
              {[
                {
                  name: "Starter",
                  price: "$19",
                  desc: "For indie hackers and early-stage products",
                  features: ["Up to 500 referral participants", "1 referral program", "Email notifications", "Basic analytics"],
                  highlight: false,
                },
                {
                  name: "Growth",
                  price: "$49",
                  desc: "For scaling SaaS with serious referral volume",
                  features: ["Unlimited participants", "3 referral programs", "Custom rewards", "Priority support", "Advanced analytics"],
                  highlight: true,
                },
              ].map((plan) => (
                <div
                  key={plan.name}
                  className={`rounded-xl p-6 ${
                    plan.highlight
                      ? "bg-violet-600/10 border border-violet-500/40"
                      : "bg-white/[0.02] border border-white/10"
                  }`}
                >
                  {plan.highlight && (
                    <div className="text-xs text-violet-400 font-medium mb-3 uppercase tracking-wide">Most Popular</div>
                  )}
                  <div className="text-2xl font-bold text-white mb-1">{plan.price}<span className="text-sm font-normal text-white/40">/mo</span></div>
                  <div className="font-medium text-white mb-1">{plan.name}</div>
                  <p className="text-xs text-white/40 mb-5">{plan.desc}</p>
                  <ul className="space-y-2 mb-6">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-sm text-white/60">
                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                          <path d="M2.5 7L5.5 10L11.5 4" stroke="#7C3AED" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/signup"
                    className={`block text-center text-sm font-medium py-2.5 rounded-lg transition-colors ${
                      plan.highlight
                        ? "bg-violet-600 hover:bg-violet-500 text-white"
                        : "bg-white/5 hover:bg-white/10 text-white"
                    }`}
                  >
                    Start Free Trial
                  </Link>
                </div>
              ))}
            </div>

            {/* Competitor comparison */}
            <div className="bg-white/[0.02] border border-white/10 rounded-xl p-6 max-w-2xl mx-auto">
              <h3 className="text-sm font-medium text-white/60 text-center mb-5">How we compare</h3>
              <div className="space-y-3">
                {[
                  { name: "FirstPromoter", price: "$49/mo", good: false },
                  { name: "Rewardful", price: "$49/mo", good: false },
                  { name: "ReferralKit", price: "$19/mo", good: true },
                ].map((comp) => (
                  <div key={comp.name} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className={`text-lg ${comp.good ? "text-green-400" : "text-red-400"}`}>
                        {comp.good ? "✓" : "✗"}
                      </span>
                      <span className={`text-sm ${comp.good ? "text-white font-medium" : "text-white/50"}`}>
                        {comp.name}
                      </span>
                    </div>
                    <span className={`text-sm font-mono ${comp.good ? "text-green-400 font-semibold" : "text-white/40"}`}>
                      {comp.price}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 px-4 border-t border-white/5">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-white mb-4">Ready to grow faster?</h2>
            <p className="text-white/50 mb-8">Join 847 founders who&apos;ve already signed up. Takes 5 minutes to integrate.</p>
            <Link
              href="/signup"
              className="inline-flex items-center gap-2 bg-violet-600 hover:bg-violet-500 text-white font-semibold px-8 py-3 rounded-lg transition-colors"
            >
              Start Free Trial
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M2.5 7H11.5M8 3.5L11.5 7L8 10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
