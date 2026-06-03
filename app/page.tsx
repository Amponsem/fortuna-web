import Link from "next/link";
import { NavBar } from "@/components/NavBar";
import { FeatureGrid } from "@/components/FeatureGrid";
import { PricingCard } from "@/components/PricingCard";
import { PLANS } from "@/lib/plans";
import { TrendingUp, Shield, Zap } from "lucide-react";

const STATS = [
  { label: "Indicators", value: "6" },
  { label: "Timeframes", value: "4" },
  { label: "Avg signal score", value: "62" },
  { label: "AI agents per analysis", value: "5" },
];

const SIGNAL_PREVIEW = [
  { ticker: "NUE", action: "BUY", indicator: "SATS", tf: "4h", tqi: "0.791", score: "74" },
  { ticker: "BBY", action: "BUY", indicator: "SATS", tf: "4h", tqi: "0.907", score: "81" },
  { ticker: "MARA", action: "BUY", indicator: "BRKT", tf: "1h", tqi: "0.734", score: "68" },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      <NavBar />

      {/* Hero */}
      <section className="relative mx-auto max-w-7xl px-6 pb-24 pt-40 text-center">
        {/* Glow */}
        <div className="pointer-events-none absolute left-1/2 top-32 h-96 w-96 -translate-x-1/2 rounded-full bg-violet-600/20 blur-[120px]" />

        <div className="relative">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-1.5 text-xs font-medium text-violet-300">
            <span className="h-1.5 w-1.5 rounded-full bg-violet-400 animate-pulse" />
            Live signals · Updated every 15 minutes
          </div>

          <h1 className="mx-auto max-w-4xl text-5xl font-bold leading-tight tracking-tight md:text-6xl lg:text-7xl">
            Institutional-grade<br />
            <span className="bg-gradient-to-r from-violet-400 to-blue-400 bg-clip-text text-transparent">
              trading signals
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-white/50 md:text-xl">
            6 self-aware indicators. AI macro analysis. Algorithmic execution.
            Built for traders who want an edge — not noise.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/signup"
              className="w-full rounded-xl bg-violet-600 px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-violet-500/25 transition-all hover:bg-violet-500 sm:w-auto"
            >
              Start free — no card required
            </Link>
            <Link
              href="/pricing"
              className="w-full rounded-xl border border-white/15 px-8 py-3.5 text-sm font-semibold text-white/80 transition-colors hover:border-white/30 hover:text-white sm:w-auto"
            >
              View pricing →
            </Link>
          </div>

          {/* Signal preview */}
          <div className="mx-auto mt-16 max-w-2xl overflow-hidden rounded-2xl border border-white/8 bg-white/[0.02]">
            <div className="flex items-center gap-2 border-b border-white/8 px-4 py-3">
              <span className="h-2 w-2 rounded-full bg-green-400 animate-pulse" />
              <span className="font-mono text-[11px] text-white/40">Live signal feed</span>
            </div>
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/5 text-left">
                  {["Ticker", "Action", "Indicator", "TF", "TQI", "Score"].map((h) => (
                    <th key={h} className="px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-white/30">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {SIGNAL_PREVIEW.map((s) => (
                  <tr key={s.ticker} className="border-b border-white/5 last:border-0">
                    <td className="px-4 py-2.5 font-semibold text-sm">{s.ticker}</td>
                    <td className="px-4 py-2.5">
                      <span className="rounded-full bg-green-500/15 px-2 py-0.5 font-mono text-[10px] font-bold text-green-400">{s.action}</span>
                    </td>
                    <td className="px-4 py-2.5 font-mono text-[11px] text-white/50">{s.indicator}</td>
                    <td className="px-4 py-2.5 font-mono text-[11px] text-white/50">{s.tf}</td>
                    <td className="px-4 py-2.5 font-mono text-sm font-semibold">{s.tqi}</td>
                    <td className="px-4 py-2.5 font-mono text-sm text-violet-300">{s.score}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="px-4 py-3 text-center">
              <Link href="/signup" className="text-xs text-violet-400 hover:text-violet-300">
                Sign up to see full live feed →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <section className="border-y border-white/5 bg-white/[0.02]">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-white/5 md:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label} className="px-8 py-6 text-center">
              <p className="text-3xl font-bold text-violet-400">{s.value}</p>
              <p className="mt-1 text-xs text-white/40 uppercase tracking-wider">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <FeatureGrid />

      {/* How it works */}
      <section id="how-it-works" className="mx-auto max-w-7xl px-6 py-24">
        <div className="mb-14 text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-widest text-violet-400">The pipeline</p>
          <h2 className="text-3xl font-bold md:text-4xl">From market data to executed trade</h2>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {[
            { step: "01", icon: Zap, title: "Signal Generation", desc: "6 indicators scan 300+ tickers across 4 timeframes every 15 minutes. Only signals passing the TQI quality gate reach your feed." },
            { step: "02", icon: Shield, title: "AI Macro Filter", desc: "A 5-agent LLM pipeline delivers a daily Buy/Hold/Sell rating per ticker. Signals opposing the macro view are size-penalized." },
            { step: "03", icon: TrendingUp, title: "Execution", desc: "Basic and Premium subscribers connect their Alpaca account. The executor routes approved signals with ATR-based stops and targets." },
          ].map((s) => {
            const Icon = s.icon;
            return (
              <div key={s.step} className="rounded-2xl border border-white/8 bg-white/[0.02] p-8">
                <div className="mb-4 flex items-center gap-3">
                  <span className="font-mono text-3xl font-bold text-white/10">{s.step}</span>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/10">
                    <Icon className="h-5 w-5 text-violet-400" />
                  </div>
                </div>
                <h3 className="mb-2 text-lg font-semibold">{s.title}</h3>
                <p className="text-sm leading-relaxed text-white/50">{s.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Pricing teaser */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="mb-14 text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-widest text-violet-400">Pricing</p>
          <h2 className="text-3xl font-bold md:text-4xl">Simple, transparent pricing</h2>
          <p className="mx-auto mt-4 max-w-xl text-white/50">Start free. Upgrade when you're ready to execute.</p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {PLANS.map((plan) => <PricingCard key={plan.id} plan={plan} />)}
        </div>
      </section>

      {/* Footer CTA */}
      <section className="border-t border-white/5 bg-white/[0.02]">
        <div className="mx-auto max-w-2xl px-6 py-20 text-center">
          <h2 className="text-3xl font-bold">Ready to trade smarter?</h2>
          <p className="mt-4 text-white/50">Join Fortuna free. No credit card required.</p>
          <Link
            href="/signup"
            className="mt-8 inline-block rounded-xl bg-violet-600 px-10 py-4 text-sm font-semibold text-white shadow-lg shadow-violet-500/25 transition-all hover:bg-violet-500"
          >
            Create free account →
          </Link>
        </div>
      </section>

      <footer className="border-t border-white/5">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-8 text-xs text-white/30">
          <span>© 2026 Fortuna. All rights reserved.</span>
          <div className="flex gap-6">
            <Link href="/pricing" className="hover:text-white/60">Pricing</Link>
            <Link href="/login" className="hover:text-white/60">Login</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
