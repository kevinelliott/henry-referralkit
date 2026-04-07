import Nav from "../components/Nav";
import Footer from "../components/Footer";

export const metadata = {
  title: "How It Works — ReferralKit",
  description: "Learn how ReferralKit's embed approach works. One script tag, automatic referral tracking via URL params.",
};

export default function HowItWorksPage() {
  return (
    <>
      <Nav />
      <main className="flex-1 pt-24 pb-20 px-4">
        <div className="max-w-4xl mx-auto">

          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl font-bold text-white mb-4">How ReferralKit Works</h1>
            <p className="text-lg text-white/50 max-w-xl mx-auto">
              A single script tag gives your users their own referral links and automatically tracks every signup.
            </p>
          </div>

          {/* Step 1 */}
          <section className="mb-16">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 rounded-full bg-violet-600 flex items-center justify-center text-sm font-bold text-white">1</div>
              <h2 className="text-xl font-semibold text-white">Add the script to your page</h2>
            </div>
            <p className="text-white/60 mb-6 leading-relaxed">
              Paste one script tag into your HTML <code className="text-violet-400 bg-violet-600/10 px-1.5 py-0.5 rounded text-xs">&lt;head&gt;</code>.
              ReferralKit detects signed-in users via your API key and automatically generates their referral links.
            </p>

            <div className="bg-[#0d0d18] border border-white/10 rounded-xl overflow-hidden mb-6">
              <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5">
                <div className="w-2 h-2 rounded-full bg-red-500/60" />
                <div className="w-2 h-2 rounded-full bg-yellow-500/60" />
                <div className="w-2 h-2 rounded-full bg-green-500/60" />
                <span className="ml-2 text-xs text-white/30 font-mono">Plain HTML</span>
              </div>
              <pre className="p-5 text-sm text-white/80 leading-loose overflow-x-auto"><code>{`<head>
  <title>My App</title>
  <script
    src="https://referralkit.io/embed.js"
    data-key="rk_live_abc123xyz"
  ></script>
</head>`}</code></pre>
            </div>

            <div className="bg-[#0d0d18] border border-white/10 rounded-xl overflow-hidden mb-6">
              <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5">
                <div className="w-2 h-2 rounded-full bg-red-500/60" />
                <div className="w-2 h-2 rounded-full bg-yellow-500/60" />
                <div className="w-2 h-2 rounded-full bg-green-500/60" />
                <span className="ml-2 text-xs text-white/30 font-mono">Next.js (App Router)</span>
              </div>
              <pre className="p-5 text-sm text-white/80 leading-loose overflow-x-auto"><code>{`// app/layout.tsx
import Script from 'next/script'

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <Script
          src="https://referralkit.io/embed.js"
          data-key={process.env.NEXT_PUBLIC_REFERRALKIT_KEY}
          strategy="afterInteractive"
        />
      </head>
      <body>{children}</body>
    </html>
  )
}`}</code></pre>
            </div>

            <div className="bg-[#0d0d18] border border-white/10 rounded-xl overflow-hidden">
              <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5">
                <div className="w-2 h-2 rounded-full bg-red-500/60" />
                <div className="w-2 h-2 rounded-full bg-yellow-500/60" />
                <div className="w-2 h-2 rounded-full bg-green-500/60" />
                <span className="ml-2 text-xs text-white/30 font-mono">React (CRA / Vite)</span>
              </div>
              <pre className="p-5 text-sm text-white/80 leading-loose overflow-x-auto"><code>{`// index.html (in /public)
<head>
  <script
    src="https://referralkit.io/embed.js"
    data-key="%REACT_APP_REFERRALKIT_KEY%"
  ></script>
</head>

// Or in your React component:
useEffect(() => {
  window.ReferralKit?.init({
    apiKey: process.env.REACT_APP_REFERRALKIT_KEY,
    userId: currentUser.id,
    email: currentUser.email,
  })
}, [currentUser])`}</code></pre>
            </div>
          </section>

          {/* Step 2 */}
          <section className="mb-16">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 rounded-full bg-violet-600 flex items-center justify-center text-sm font-bold text-white">2</div>
              <h2 className="text-xl font-semibold text-white">Users get unique referral links</h2>
            </div>
            <p className="text-white/60 mb-6 leading-relaxed">
              Once the script loads and detects a signed-in user, it automatically generates a unique referral link.
              The link uses a <code className="text-violet-400 bg-violet-600/10 px-1.5 py-0.5 rounded text-xs">?ref=</code> URL parameter
              tied to that user&apos;s account.
            </p>

            {/* Widget mockup */}
            <div className="bg-[#0d0d18] border border-white/10 rounded-xl p-6 mb-6">
              <div className="text-xs text-white/40 mb-4 font-mono">Widget preview (rendered in your app)</div>
              <div className="bg-[#13131e] border border-violet-500/20 rounded-xl p-5 max-w-sm">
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
                  <span className="text-xs text-white/60 font-mono truncate">myapp.com/?ref=jordan_abc</span>
                  <button className="text-xs text-violet-400 hover:text-violet-300 shrink-0">Copy</button>
                </div>
                <div className="grid grid-cols-3 gap-3 text-center">
                  {[["12", "Clicks"], ["4", "Signups"], ["$80", "Earned"]].map(([val, lbl]) => (
                    <div key={lbl} className="bg-[#09090f] rounded-lg p-2">
                      <div className="text-sm font-bold text-white">{val}</div>
                      <div className="text-xs text-white/40">{lbl}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-[#0d0d18] border border-white/10 rounded-xl overflow-hidden">
              <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5">
                <span className="text-xs text-white/30 font-mono">URL param structure</span>
              </div>
              <pre className="p-5 text-sm leading-loose overflow-x-auto"><code>
<span className="text-white/50">{`# When a user shares their link:`}</span>
{"\n"}<span className="text-green-300">https://yourapp.com/signup</span><span className="text-yellow-300">?ref=</span><span className="text-violet-300">jordan_abc123</span>

{"\n"}<span className="text-white/50">{`# ReferralKit reads this param on page load`}</span>
{"\n"}<span className="text-white/50">{`# and stores it in a cookie for 30 days`}</span>
{"\n"}<span className="text-white/50">{`# When the referred user signs up, the referral`}</span>
{"\n"}<span className="text-white/50">{`# is automatically credited to jordan_abc123`}</span>
              </code></pre>
            </div>
          </section>

          {/* Step 3 */}
          <section className="mb-16">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 rounded-full bg-violet-600 flex items-center justify-center text-sm font-bold text-white">3</div>
              <h2 className="text-xl font-semibold text-white">Referrals tracked automatically</h2>
            </div>
            <p className="text-white/60 mb-6 leading-relaxed">
              No webhook setup, no backend code. ReferralKit&apos;s script handles all attribution.
              When a referred user completes signup, the conversion is tracked and rewards are queued automatically.
            </p>

            <div className="grid md:grid-cols-2 gap-4">
              {[
                { title: "Cookie-based attribution", desc: "30-day cookie window so referrals work even if the user comes back later." },
                { title: "Fraud detection", desc: "We detect and block self-referrals, duplicate signups, and suspicious patterns." },
                { title: "Reward automation", desc: "Cash, credit, or discount rewards are triggered automatically on conversion." },
                { title: "Real-time dashboard", desc: "You and your users see clicks, conversions, and earnings update live." },
              ].map((item) => (
                <div key={item.title} className="bg-white/[0.02] border border-white/10 rounded-xl p-5">
                  <div className="flex items-start gap-3">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="mt-0.5 shrink-0">
                      <path d="M3 8L6.5 11.5L13 5" stroke="#7C3AED" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    <div>
                      <div className="text-sm font-medium text-white mb-1">{item.title}</div>
                      <p className="text-xs text-white/50 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

        </div>
      </main>
      <Footer />
    </>
  );
}
