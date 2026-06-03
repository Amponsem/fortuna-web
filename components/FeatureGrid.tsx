import { TrendingUp, Brain, Zap, Shield, BarChart2, Activity } from "lucide-react";

const FEATURES = [
  {
    icon: Zap,
    title: "6 Self-Aware Indicators",
    desc: "SATS, RSI-SA, SQZ-MOM, BRKT, BJKL, WYCK — each gated by TQI to fire only in quality regimes.",
  },
  {
    icon: Brain,
    title: "AI Macro Analysis",
    desc: "Multi-agent LLM pipeline synthesizes bull/bear/neutral perspectives and delivers a daily Portfolio Manager decision per ticker.",
  },
  {
    icon: Activity,
    title: "Real-Time Signal Feed",
    desc: "Signals computed on 15m, 1h, 4h, and 1D timeframes from live Alpaca bar data. No lag, no repainting.",
  },
  {
    icon: Shield,
    title: "VIX Regime Filter",
    desc: "Position sizing automatically modulated by VIX regime — momentum boosted in low-VIX, mean-reversion favored in elevated environments.",
  },
  {
    icon: TrendingUp,
    title: "Algorithmic Execution",
    desc: "Connect your own Alpaca account. The executor routes approved signals to paper or live with ATR-based SL/TP levels.",
  },
  {
    icon: BarChart2,
    title: "Backtested Edge",
    desc: "Every indicator has a live backtest report. Win rate, avg R, expected value, and Sharpe ratio — all transparent.",
  },
];

export function FeatureGrid() {
  return (
    <section id="features" className="mx-auto max-w-7xl px-6 py-24">
      <div className="mb-14 text-center">
        <p className="mb-3 text-xs font-bold uppercase tracking-widest text-violet-400">Built different</p>
        <h2 className="text-3xl font-bold md:text-4xl">Everything serious traders need</h2>
        <p className="mx-auto mt-4 max-w-xl text-white/50">
          Not another indicator. A complete pipeline from signal generation to broker execution.
        </p>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map((f) => {
          const Icon = f.icon;
          return (
            <div
              key={f.title}
              className="rounded-2xl border border-white/8 bg-white/[0.02] p-6 transition-colors hover:border-white/15"
            >
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/10">
                <Icon className="h-5 w-5 text-violet-400" />
              </div>
              <h3 className="mb-2 font-semibold">{f.title}</h3>
              <p className="text-sm leading-relaxed text-white/50">{f.desc}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
