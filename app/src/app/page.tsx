export default function Home() {
  const highlights = [
    { label: "Creators Paid", value: "$4.2M+" },
    { label: "Clips Published", value: "98k" },
    { label: "Active Campaigns", value: "212" },
  ];

  const features = [
    {
      title: "Instant Campaign Matching",
      description:
        "Get paired with brands based on your niche, platform metrics, and creative style. Spend your time creating instead of chasing briefs.",
      icon: "⚡️",
    },
    {
      title: "Fair, Transparent Payouts",
      description:
        "Every campaign lists the exact rate per clip, revision policy, and weekly payout schedule. No hidden fees or late transfers.",
      icon: "💸",
    },
    {
      title: "Automated Rights Management",
      description:
        "Upload once, and our smart licensing handles brand approvals, watermark removal, and usage tracking across every platform.",
      icon: "🛡️",
    },
    {
      title: "Analytics Built for Creators",
      description:
        "Live dashboards show earnings velocity, clip performance, and upcoming campaign milestones so you always know what’s next.",
      icon: "📈",
    },
  ];

  const steps = [
    {
      title: "Craft Your Profile",
      detail:
        "Connect TikTok, YouTube, and Twitch to showcase your style and performance metrics. The more context you add, the better the briefs.",
    },
    {
      title: "Accept Tailored Briefs",
      detail:
        "Browse open campaigns or accept auto-matched offers. Each brief includes tone, talking points, target length, and brand assets.",
    },
    {
      title: "Upload & Get Paid",
      detail:
        "Deliver clips via our collaborative review workspace. Brands approve, request tweaks, or schedule posts—then payouts land in 48 hours.",
    },
  ];

  const tiers = [
    {
      name: "Starter",
      price: "Free",
      caption: "Perfect for new creators shipping 1-3 clips a week.",
      benefits: [
        "2 active campaigns",
        "Instant payouts via Stripe",
        "Smart brief templates",
        "Weekly performance summary",
      ],
      highlight: false,
    },
    {
      name: "Pro",
      price: "$49/mo",
      caption: "Scale production with managed briefs and team tools.",
      benefits: [
        "10 active campaigns",
        "Priority campaign matching",
        "AI-assisted script drafts",
        "Client-facing review links",
      ],
      highlight: true,
    },
    {
      name: "Studio",
      price: "Let’s talk",
      caption: "White-glove partnership for agencies and clip studios.",
      benefits: [
        "Unlimited campaigns",
        "Dedicated success manager",
        "Custom SLA & billing",
        "On-demand editing bench",
      ],
      highlight: false,
    },
  ];

  const faqs = [
    {
      question: "How quickly do creators get paid?",
      answer:
        "Approved clips pay out within 48 hours via Stripe, PayPal, or direct transfer. You can also request instant payouts for a small fee.",
    },
    {
      question: "Do I keep ownership of my clips?",
      answer:
        "Yes. Brands receive usage rights outlined in each brief while you retain portfolio rights. You can opt into full buyout fees when available.",
    },
    {
      question: "What platforms are supported?",
      answer:
        "We support vertical clips for TikTok, Shorts, and Reels, plus horizontal edits for Twitch and YouTube VOD highlights.",
    },
    {
      question: "I’m a brand. Can I launch campaigns here?",
      answer:
        "Absolutely. Build a campaign in minutes, define your clip requirements, set budgets, and review creatives in a shared workspace.",
    },
  ];

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 text-white">
      <div className="pointer-events-none absolute inset-0 -z-20 overflow-hidden">
        <div className="absolute -left-40 top-0 h-80 w-80 rounded-full bg-fuchsia-500/40 blur-3xl" />
        <div className="absolute bottom-20 right-[-120px] h-[420px] w-[420px] rounded-full bg-indigo-500/30 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(124,58,237,0.12),transparent_55%)]" />
        <div className="absolute inset-0 [background-image:linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:38px_38px]" />
      </div>

      <main className="relative mx-auto flex w-full max-w-6xl flex-col gap-24 px-6 pb-20 pt-10 sm:px-8 lg:px-12 lg:pt-16">
        <header className="sticky top-6 z-10 flex items-center justify-between rounded-2xl border border-white/10 bg-slate-900/70 px-6 py-4 backdrop-blur-lg">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-fuchsia-500 to-indigo-500 text-lg font-bold">
              CR
            </div>
            <div>
              <p className="text-lg font-semibold tracking-tight">ClipReward</p>
              <p className="text-xs text-white/60">
                Get paid to turn streams into viral clips.
              </p>
            </div>
          </div>
          <nav className="hidden gap-6 text-sm font-medium text-white/70 md:flex">
            <a href="#features" className="transition hover:text-white">
              Features
            </a>
            <a href="#workflow" className="transition hover:text-white">
              Workflow
            </a>
            <a href="#pricing" className="transition hover:text-white">
              Pricing
            </a>
            <a href="#faq" className="transition hover:text-white">
              FAQ
            </a>
          </nav>
          <div className="flex items-center gap-3">
            <a
              href="#waitlist"
              className="hidden rounded-full border border-white/20 px-4 py-2 text-sm font-semibold text-white/80 transition hover:border-white/40 hover:text-white sm:block"
            >
              For Brands
            </a>
            <a
              href="#waitlist"
              className="rounded-full bg-gradient-to-r from-fuchsia-500 via-purple-500 to-indigo-500 px-5 py-2 text-sm font-semibold shadow-lg shadow-fuchsia-500/20 transition hover:scale-[1.02]"
            >
              Join as Creator
            </a>
          </div>
        </header>

        <section className="grid gap-16 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="flex flex-col gap-8">
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-white/70 backdrop-blur">
              <span className="inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              Paying out daily to creators worldwide
            </span>
            <h1 className="text-4xl font-semibold leading-tight sm:text-5xl md:text-6xl">
              Turn raw streams into revenue-generating clips in days, not weeks.
            </h1>
            <p className="text-lg text-white/70 sm:text-xl">
              ClipReward connects editors and streamers with high-intent brands,
              offers guaranteed payouts per clip, and automates the entire review
              pipeline so you can focus on storytelling.
            </p>
            <form
              id="waitlist"
              className="flex w-full flex-col gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur md:flex-row md:items-center md:p-5"
            >
              <input
                type="email"
                placeholder="you@creatorhub.gg"
                className="h-12 flex-1 rounded-xl border border-white/10 bg-white/5 px-4 text-sm text-white placeholder:text-white/40 focus:border-fuchsia-400 focus:outline-none focus:ring-2 focus:ring-fuchsia-500/50"
              />
              <button
                type="submit"
                className="h-12 rounded-xl bg-gradient-to-r from-fuchsia-500 via-purple-500 to-indigo-500 px-6 text-sm font-semibold shadow-lg shadow-fuchsia-500/20 transition hover:scale-[1.02]"
              >
                Join the waitlist
              </button>
            </form>
            <div className="grid gap-4 sm:grid-cols-3">
              {highlights.map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur"
                >
                  <p className="text-2xl font-semibold text-white">
                    {item.value}
                  </p>
                  <p className="text-xs uppercase tracking-wide text-white/50">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative flex items-center justify-center">
            <div className="relative w-full max-w-[420px] rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900 to-slate-950 p-6 shadow-[0_25px_80px_-30px_rgba(124,58,237,0.6)]">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-white/80">
                  Live Campaigns
                </p>
                <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
                  Auto-match
                </span>
              </div>
              <div className="mt-6 space-y-4">
                {[
                  {
                    brand: "Nova Energy Drink",
                    platform: "TikTok · 30s hook",
                    rate: "$250/clip",
                    slots: "12 creators needed",
                  },
                  {
                    brand: "Raid HQ",
                    platform: "YouTube Shorts · 45s breakdown",
                    rate: "$320/clip",
                    slots: "8 creators needed",
                  },
                  {
                    brand: "Nebula PC",
                    platform: "Twitch Highlight · 60s story",
                    rate: "$180/clip",
                    slots: "20 creators needed",
                  },
                ].map((campaign) => (
                  <div
                    key={campaign.brand}
                    className="rounded-2xl border border-white/10 bg-white/5 p-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-base font-medium text-white">
                        {campaign.brand}
                      </p>
                      <span className="text-sm font-semibold text-fuchsia-300">
                        {campaign.rate}
                      </span>
                    </div>
                    <p className="mt-2 text-xs text-white/60">
                      {campaign.platform}
                    </p>
                    <p className="mt-1 text-xs text-white/40">
                      {campaign.slots}
                    </p>
                  </div>
                ))}
              </div>
              <div className="mt-6 rounded-2xl border border-white/10 bg-[#101425] p-4">
                <p className="text-sm font-semibold text-white/80">
                  Upcoming payout
                </p>
                <p className="mt-2 text-3xl font-semibold text-white">
                  $1,920.00
                </p>
                <p className="mt-2 text-xs text-white/50">
                  Based on 8 clips pending approval
                </p>
                <div className="mt-4 h-2 rounded-full bg-white/10">
                  <div className="h-2 w-3/4 rounded-full bg-gradient-to-r from-fuchsia-500 to-indigo-500" />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="space-y-12">
          <div className="flex flex-col gap-4">
            <span className="text-sm font-semibold uppercase tracking-[0.3em] text-fuchsia-300">
              Why creators choose ClipReward
            </span>
            <h2 className="text-3xl font-semibold text-white sm:text-4xl">
              Monetization infrastructure designed around short-form storytellers
            </h2>
            <p className="max-w-3xl text-lg text-white/60">
              From talent discovery to licensing and payouts, ClipReward empowers
              creators with the tooling brands already expect. Ship polished
              content faster, keep your rights, and unlock new revenue streams.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="group rounded-3xl border border-white/10 bg-white/5 p-6 transition hover:border-fuchsia-400/60 hover:bg-white/10"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-fuchsia-500/30 to-indigo-500/30 text-lg">
                  {feature.icon}
                </div>
                <h3 className="mt-6 text-xl font-semibold text-white">
                  {feature.title}
                </h3>
                <p className="mt-3 text-sm text-white/60">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section
          id="workflow"
          className="grid gap-10 rounded-[40px] border border-white/10 bg-gradient-to-br from-slate-900 to-slate-950 p-10 md:grid-cols-[1fr_1.1fr]"
        >
          <div className="flex flex-col gap-6">
            <span className="inline-flex w-fit items-center gap-2 rounded-full bg-white/5 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
              Workflow
            </span>
            <h2 className="text-3xl font-semibold text-white">
              A platform that feels like a creative partner
            </h2>
            <p className="text-base text-white/60">
              ClipReward eliminates back-and-forth by combining briefs, reviews,
              and payment tracking in one workspace. Focus on the craft—your ops
              are already handled.
            </p>
            <div className="rounded-2xl border border-white/10 bg-[#0e152b] p-6">
              <p className="text-sm font-semibold text-white/70">
                Creator Score
              </p>
              <p className="mt-3 text-4xl font-semibold text-white">92</p>
              <p className="mt-1 text-xs text-white/40">
                Updated 12 minutes ago • Based on 37 campaign ratings
              </p>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                  <p className="text-xs text-white/50">On-time delivery</p>
                  <p className="text-sm font-semibold text-emerald-300">
                    98% success
                  </p>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                  <p className="text-xs text-white/50">Brand approvals</p>
                  <p className="text-sm font-semibold text-emerald-300">
                    93% first pass
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-6">
            {steps.map((step, index) => (
              <div
                key={step.title}
                className="relative rounded-3xl border border-white/10 bg-white/5 p-6 pl-14 transition hover:border-fuchsia-400/60 hover:bg-white/10"
              >
                <div className="absolute left-6 top-6 flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-sm font-semibold text-white">
                  {index + 1}
                </div>
                <h3 className="text-lg font-semibold text-white">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm text-white/60">{step.detail}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-6 rounded-[40px] border border-white/10 bg-white/[0.03] p-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="flex flex-col gap-6">
            <h2 className="text-2xl font-semibold text-white sm:text-3xl">
              A revenue cockpit that updates in real time
            </h2>
            <p className="text-base text-white/65">
              Track clip revisions, invoices, and performance benchmarks—without
              juggling spreadsheets. Invite your editor or manager with granular
              permissions for seamless collaboration.
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-[#101425] p-5">
                <p className="text-xs uppercase tracking-wide text-white/50">
                  Daily earnings
                </p>
                <p className="mt-2 text-3xl font-semibold text-white">
                  $640
                </p>
                <p className="mt-2 text-xs text-emerald-300">
                  +32% vs. last week
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-[#101425] p-5">
                <p className="text-xs uppercase tracking-wide text-white/50">
                  Fill rate
                </p>
                <p className="mt-2 text-3xl font-semibold text-white">
                  86%
                </p>
                <p className="mt-2 text-xs text-sky-300">
                  14 briefs pending edits
                </p>
              </div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-[#101425] p-5">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-white/80">
                  Top performing clip
                </p>
                <span className="rounded-full bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-300">
                  Viral
                </span>
              </div>
              <p className="mt-3 text-base text-white/70">
                “How I built a 6-figure streaming setup” · 1.4M organic views
              </p>
              <div className="mt-4 h-2 rounded-full bg-white/10">
                <div className="h-2 w-5/6 rounded-full bg-gradient-to-r from-sky-400 to-emerald-400" />
              </div>
            </div>
          </div>
          <div className="flex flex-col justify-between gap-6">
            <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-fuchsia-500/10 via-purple-500/5 to-indigo-500/10 p-6">
              <p className="text-lg font-semibold text-white">
                Collaborate with brands like a creative studio.
              </p>
              <p className="mt-3 text-sm text-white/60">
                Share review links, collect timestamped feedback, and deliver
                separate captions per platform automatically.
              </p>
              <ul className="mt-5 space-y-3 text-sm text-white/65">
                <li>• Unlimited revision threads</li>
                <li>• Auto-generated platform formatting</li>
                <li>• Side-by-side before/after comparison</li>
              </ul>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/60">
                Trusted by top teams
              </p>
              <div className="mt-4 grid grid-cols-2 gap-3 text-white/50 sm:grid-cols-3">
                {["Loaded", "Pipeline", "Atlas", "Pulse", "GamerFuel", "Aria"]
                  .sort()
                  .map((brand) => (
                    <div
                      key={brand}
                      className="rounded-xl border border-white/5 bg-white/5 px-3 py-3 text-center text-xs font-medium uppercase tracking-wide"
                    >
                      {brand}
                    </div>
                  ))}
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-12">
          <div className="flex flex-col gap-4">
            <span className="text-sm font-semibold uppercase tracking-[0.3em] text-fuchsia-300">
              Voices from the community
            </span>
            <h2 className="text-3xl font-semibold text-white sm:text-4xl">
              Creators, editors, and teams scaling their clip revenue
            </h2>
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
            {[
              {
                name: "Mia Tang",
                role: "Esports Host & Streamer",
                quote:
                  "I turned what used to be side income into $7k/month. Brands love that the creative workflow lives in one place, and I love that payouts hit before rent is due.",
              },
              {
                name: "Waveform Collective",
                role: "Creative Studio",
                quote:
                  "ClipReward lets us manage a team of editors with real accountability dashboards. We’re booking higher retainers because we can guarantee turnaround times.",
              },
              {
                name: "Jules Carter",
                role: "UGC Creator",
                quote:
                  "The AI brief assistant is wild—I get bulletproof scripts and shot lists in minutes. I can ship 5 clips a day without burning out.",
              },
            ].map((testimonial) => (
              <div
                key={testimonial.name}
                className="flex h-full flex-col justify-between rounded-3xl border border-white/10 bg-white/5 p-6"
              >
                <p className="text-sm text-white/70">{testimonial.quote}</p>
                <div className="mt-6">
                  <p className="text-base font-semibold text-white">
                    {testimonial.name}
                  </p>
                  <p className="text-xs uppercase tracking-wide text-white/40">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="pricing" className="space-y-12">
          <div className="flex flex-col gap-4">
            <span className="text-sm font-semibold uppercase tracking-[0.3em] text-fuchsia-300">
              Pricing
            </span>
            <h2 className="text-3xl font-semibold text-white sm:text-4xl">
              Choose the stack that matches your clip volume
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {tiers.map((tier) => (
              <div
                key={tier.name}
                className={`flex h-full flex-col justify-between rounded-3xl border border-white/10 p-6 ${
                  tier.highlight
                    ? "bg-gradient-to-br from-fuchsia-500/20 via-purple-500/10 to-indigo-500/20"
                    : "bg-white/5"
                }`}
              >
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/60">
                    {tier.name}
                  </p>
                  <p className="mt-4 text-3xl font-semibold text-white">
                    {tier.price}
                  </p>
                  <p className="mt-2 text-sm text-white/60">{tier.caption}</p>
                  <ul className="mt-6 space-y-3 text-sm text-white/70">
                    {tier.benefits.map((benefit) => (
                      <li key={benefit} className="flex items-start gap-2">
                        <span className="mt-1 inline-flex h-2 w-2 rounded-full bg-fuchsia-400" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <a
                  href="#waitlist"
                  className={`mt-8 inline-flex w-full items-center justify-center rounded-full px-6 py-2 text-sm font-semibold transition ${
                    tier.highlight
                      ? "bg-white text-slate-900 hover:bg-slate-100"
                      : "border border-white/20 text-white/80 hover:border-white/40 hover:text-white"
                  }`}
                >
                  {tier.highlight ? "Start free trial" : "Talk to sales"}
                </a>
              </div>
            ))}
          </div>
        </section>

        <section
          id="faq"
          className="grid gap-8 rounded-[40px] border border-white/10 bg-white/[0.03] p-8 lg:grid-cols-[0.9fr_1.1fr]"
        >
          <div className="flex flex-col gap-4">
            <span className="text-sm font-semibold uppercase tracking-[0.3em] text-fuchsia-300">
              FAQ
            </span>
            <h2 className="text-3xl font-semibold text-white sm:text-4xl">
              Answers before you ship your first clip
            </h2>
            <p className="text-base text-white/60">
              Can’t find what you need? DM us on X @clipreward or send a note to
              hello@clipreward.com.
            </p>
          </div>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <div
                key={faq.question}
                className="rounded-3xl border border-white/10 bg-white/5 p-6"
              >
                <p className="text-base font-semibold text-white">
                  {faq.question}
                </p>
                <p className="mt-2 text-sm text-white/60">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-[40px] border border-white/10 bg-gradient-to-r from-fuchsia-600 to-indigo-600 p-10 text-center">
          <h2 className="text-3xl font-semibold text-white sm:text-4xl">
            Ready to get paid for every clip you create?
          </h2>
          <p className="mt-4 text-base text-white/80 sm:text-lg">
            Ship your first campaign in under 24 hours. Brands are waiting—bring
            your creative voice and start earning instantly.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="#waitlist"
              className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100"
            >
              Claim your spot
            </a>
            <a
              href="#pricing"
              className="inline-flex items-center justify-center rounded-full border border-white/60 px-6 py-3 text-sm font-semibold text-white transition hover:border-white hover:text-white"
            >
              Explore pricing
            </a>
          </div>
        </section>

        <footer className="flex flex-col gap-4 border-t border-white/10 pt-6 text-sm text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} ClipReward Labs. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="transition hover:text-white">
              Terms
            </a>
            <a href="#" className="transition hover:text-white">
              Privacy
            </a>
            <a href="#" className="transition hover:text-white">
              Support
            </a>
          </div>
        </footer>
      </main>
    </div>
  );
}
