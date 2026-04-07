"use client";

import { useState } from "react";
import Link from "next/link";
import Nav from "../components/Nav";
import Footer from "../components/Footer";

const plans = [
  {
    name: "Starter",
    monthlyPrice: 19,
    annualPrice: 15,
    desc: "For indie hackers and early-stage products",
    features: [
      "Up to 500 referral participants",
      "1 referral program",
      "Email notifications",
      "Basic analytics",
      "Standard widget",
      "Community support",
    ],
    notIncluded: ["Custom rewards", "Multiple programs", "Priority support", "White-label widget"],
    highlight: false,
    cta: "Start Free Trial",
  },
  {
    name: "Growth",
    monthlyPrice: 49,
    annualPrice: 39,
    desc: "For scaling SaaS with serious referral volume",
    features: [
      "Unlimited referral participants",
      "3 referral programs",
      "Email notifications",
      "Advanced analytics + exports",
      "Custom rewards (cash, credits, discounts)",
      "White-label widget",
      "Priority support",
      "Webhook integrations",
    ],
    notIncluded: [],
    highlight: true,
    cta: "Start Free Trial",
  },
];

const faqs = [
  {
    q: "Do I need a backend?",
    a: "Nope. ReferralKit is a drop-in script — no server-side code required. The embed.js handles all tracking, attribution, and reward triggering automatically. You just add the script tag.",
  },
  {
    q: "What happens when I hit my participant limit on Starter?",
    a: "New participants are queued but not tracked until you upgrade. Existing participants continue to work normally. We'll email you well before you hit the limit so you're never caught off guard.",
  },
  {
    q: "Can I customize the rewards?",
    a: "On Growth, yes — you can configure cash rewards (paid via Stripe), account credits (we notify your app via webhook), or discount codes. On Starter, you get a default 'thank you' reward message.",
  },
  {
    q: "How does the free trial work?",
    a: "14 days free, no credit card required. You get full access to the plan you choose. At the end of the trial, we'll ask for a card to continue. You can cancel anytime.",
  },
  {
    q: "Can I use ReferralKit on multiple products?",
    a: "Each product needs its own API key and counts as a separate account. If you have multiple products, reach out and we'll set up a multi-product discount.",
  },
  {
    q: "Is there an annual discount?",
    a: "Yes — pay annually and save 20%. Starter drops to $15/mo ($180/yr) and Growth drops to $39/mo ($468/yr).",
  },
];

export default function PricingPage() {
  const [annual, setAnnual] = useState(false);

  return (
    <>
      <Nav />
      <main className="flex-1 pt-24 pb-20 px-4">
        <div className="max-w-4xl mx-auto">

          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-white mb-4">Simple, transparent pricing</h1>
            <p className="text-white/50 max-w-xl mx-auto mb-8">
              Start for free. No credit card required. Upgrade when your referral program starts paying for itself.
            </p>

            {/* Toggle */}
            <div className="inline-flex items-center gap-3 bg-white/5 border border-white/10 rounded-full p-1">
              <button
                onClick={() => setAnnual(false)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                  !annual ? "bg-violet-600 text-white" : "text-white/50 hover:text-white"
                }`}
              >
                Monthly
              </button>
              <button
                onClick={() => setAnnual(true)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all flex items-center gap-2 ${
                  annual ? "bg-violet-600 text-white" : "text-white/50 hover:text-white"
                }`}
              >
                Annual
                <span className={`text-xs px-1.5 py-0.5 rounded-full ${annual ? "bg-white/20 text-white" : "bg-green-500/20 text-green-400"}`}>
                  −20%
                </span>
              </button>
            </div>
          </div>

          {/* Plans */}
          <div className="grid md:grid-cols-2 gap-6 mb-16">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`rounded-xl p-7 ${
                  plan.highlight
                    ? "bg-violet-600/10 border border-violet-500/40 relative"
                    : "bg-white/[0.02] border border-white/10"
                }`}
              >
                {plan.highlight && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="bg-violet-600 text-white text-xs font-medium px-3 py-1 rounded-full">Most Popular</span>
                  </div>
                )}

                <div className="mb-6">
                  <div className="text-sm text-white/50 mb-1">{plan.name}</div>
                  <div className="flex items-baseline gap-1 mb-2">
                    <span className="text-4xl font-bold text-white">
                      ${annual ? plan.annualPrice : plan.monthlyPrice}
                    </span>
                    <span className="text-white/40 text-sm">/mo</span>
                    {annual && (
                      <span className="ml-2 text-xs text-green-400">billed annually</span>
                    )}
                  </div>
                  <p className="text-xs text-white/40">{plan.desc}</p>
                </div>

                <ul className="space-y-2.5 mb-6">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-white/70">
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="shrink-0">
                        <path d="M2.5 7L5.5 10L11.5 4" stroke="#7C3AED" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                      {f}
                    </li>
                  ))}
                  {plan.notIncluded.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-white/20">
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="shrink-0">
                        <path d="M3.5 3.5L10.5 10.5M10.5 3.5L3.5 10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                      </svg>
                      {f}
                    </li>
                  ))}
                </ul>

                <Link
                  href="/signup"
                  className={`block text-center text-sm font-semibold py-3 rounded-lg transition-colors ${
                    plan.highlight
                      ? "bg-violet-600 hover:bg-violet-500 text-white"
                      : "bg-white/5 hover:bg-white/10 text-white border border-white/10"
                  }`}
                >
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>

          {/* Comparison table */}
          <div className="mb-16">
            <h2 className="text-xl font-semibold text-white mb-6 text-center">Compare with alternatives</h2>
            <div className="bg-white/[0.02] border border-white/10 rounded-xl overflow-hidden">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="text-left p-4 text-white/40 font-medium">Product</th>
                    <th className="text-center p-4 text-white/40 font-medium">Starting Price</th>
                    <th className="text-center p-4 text-white/40 font-medium">Setup Time</th>
                    <th className="text-center p-4 text-white/40 font-medium">Script Tag</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { name: "FirstPromoter", price: "$49/mo", setup: "2–4 hrs", scriptTag: false },
                    { name: "Rewardful", price: "$49/mo", setup: "2–4 hrs", scriptTag: false },
                    { name: "ReferralKit", price: "$19/mo", setup: "5 min", scriptTag: true, highlight: true },
                  ].map((row) => (
                    <tr key={row.name} className={`border-b border-white/5 last:border-0 ${row.highlight ? "bg-violet-600/5" : ""}`}>
                      <td className={`p-4 font-medium ${row.highlight ? "text-violet-300" : "text-white/60"}`}>{row.name}</td>
                      <td className={`p-4 text-center font-mono ${row.highlight ? "text-green-400 font-semibold" : "text-white/50"}`}>{row.price}</td>
                      <td className={`p-4 text-center ${row.highlight ? "text-green-400" : "text-white/50"}`}>{row.setup}</td>
                      <td className="p-4 text-center">
                        {row.scriptTag
                          ? <span className="text-green-400">✓</span>
                          : <span className="text-red-400/60">✗</span>}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* FAQ */}
          <div>
            <h2 className="text-xl font-semibold text-white mb-8 text-center">Frequently asked questions</h2>
            <div className="space-y-4 max-w-2xl mx-auto">
              {faqs.map((faq) => (
                <div key={faq.q} className="bg-white/[0.02] border border-white/10 rounded-xl p-5">
                  <h3 className="font-medium text-white mb-2">{faq.q}</h3>
                  <p className="text-sm text-white/50 leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </main>
      <Footer />
    </>
  );
}
