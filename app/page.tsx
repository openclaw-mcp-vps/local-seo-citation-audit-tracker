export default function Page() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Local SEO Tool
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Track NAP Inconsistencies<br />
          <span className="text-[#58a6ff]">Across Local Directories</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          Monitor your business Name, Address &amp; Phone across 50+ local directories. Get instant email alerts when citations drift out of sync and hurt your local rankings.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors duration-150"
        >
          Start Monitoring — $19/mo
        </a>
        <p className="mt-4 text-sm text-[#8b949e]">No contracts. Cancel anytime.</p>

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
          {[
            { stat: "50+", label: "Directories monitored" },
            { stat: "24h", label: "Alert turnaround" },
            { stat: "100%", label: "Automated audits" }
          ].map(({ stat, label }) => (
            <div key={label} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <div className="text-3xl font-bold text-[#58a6ff]">{stat}</div>
              <div className="text-sm text-[#8b949e] mt-1">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features strip */}
      <section className="max-w-3xl mx-auto px-6 pb-16">
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            "Crawls Google Business, Yelp, Bing Places & 47 more",
            "Detects name, address, phone & website mismatches",
            "Weekly automated audit reports via email",
            "Side-by-side comparison of all citation variants",
            "Priority inconsistency scoring to fix what matters first",
            "Multi-location support for agencies"
          ].map((f) => (
            <li key={f} className="flex items-start gap-3 bg-[#161b22] border border-[#30363d] rounded-lg px-4 py-3 text-sm">
              <span className="text-[#58a6ff] font-bold mt-0.5">✓</span>
              <span>{f}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20" id="pricing">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border-2 border-[#58a6ff] rounded-2xl p-8 text-center">
          <div className="text-sm text-[#58a6ff] font-semibold uppercase tracking-widest mb-2">Pro Plan</div>
          <div className="text-5xl font-bold text-white mb-1">$19</div>
          <div className="text-[#8b949e] text-sm mb-6">per month</div>
          <ul className="text-sm text-left space-y-3 mb-8">
            {[
              "Up to 5 business locations",
              "50+ directories monitored",
              "Email alerts on inconsistencies",
              "Weekly audit reports",
              "Priority support"
            ].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="text-[#58a6ff]">✓</span> {item}
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors duration-150"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24" id="faq">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            {
              q: "Which directories do you monitor?",
              a: "We monitor 50+ directories including Google Business Profile, Yelp, Bing Places, Apple Maps, Facebook, Foursquare, Yellow Pages, Angi, and many more niche and regional directories."
            },
            {
              q: "How quickly will I be alerted to inconsistencies?",
              a: "Our system runs automated audits every 24 hours. If a citation mismatch is detected, you'll receive an email alert within the same day with details on what changed and where."
            },
            {
              q: "Can I manage multiple business locations?",
              a: "Yes. The Pro plan supports up to 5 business locations, making it ideal for multi-location businesses and marketing agencies managing several clients."
            }
          ].map(({ q, a }) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <div className="font-semibold text-white mb-2">{q}</div>
              <div className="text-sm text-[#8b949e]">{a}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-8 text-xs text-[#8b949e]">
        © {new Date().getFullYear()} Citation Audit Tracker. All rights reserved.
      </footer>
    </main>
  );
}
