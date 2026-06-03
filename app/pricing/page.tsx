import { NavBar } from "@/components/NavBar";
import { PricingCard } from "@/components/PricingCard";
import { PLANS } from "@/lib/plans";
import { Check, X } from "lucide-react";

const COMPARISON = [
  { feature: "Dashboard access",         free: true,  basic: true,  premium: true  },
  { feature: "Signals per week",         free: "2",   basic: "14",  premium: "21"  },
  { feature: "All 6 indicators",         free: false, basic: true,  premium: true  },
  { feature: "AI macro analysis",        free: false, basic: true,  premium: true  },
  { feature: "SATS Quality screener",    free: false, basic: true,  premium: true  },
  { feature: "Paper execution",          free: false, basic: true,  premium: true  },
  { feature: "Live execution",           free: false, basic: false, premium: true  },
  { feature: "API token",                free: false, basic: false, premium: true  },
  { feature: "Priority signal feed",     free: false, basic: false, premium: true  },
];

function Cell({ val }: { val: boolean | string }) {
  if (typeof val === "string") return <span className="font-mono text-sm font-semibold text-white">{val}</span>;
  return val
    ? <Check className="mx-auto h-4 w-4 text-violet-400" />
    : <X className="mx-auto h-4 w-4 text-white/20" />;
}

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      <NavBar />

      <div className="mx-auto max-w-7xl px-6 pb-32 pt-40">
        <div className="mb-16 text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-widest text-violet-400">Pricing</p>
          <h1 className="text-4xl font-bold md:text-5xl">Simple, transparent pricing</h1>
          <p className="mx-auto mt-4 max-w-xl text-white/50">
            Start free. No credit card required. Upgrade when you&apos;re ready to execute.
          </p>
        </div>

        {/* Pricing cards */}
        <div className="mb-20 grid gap-6 md:grid-cols-3">
          {PLANS.map((plan) => <PricingCard key={plan.id} plan={plan} />)}
        </div>

        {/* Feature comparison */}
        <div className="overflow-hidden rounded-2xl border border-white/8">
          <div className="grid grid-cols-4 border-b border-white/8 bg-white/[0.02] px-6 py-4">
            <div className="text-sm font-semibold text-white/60">Feature</div>
            {PLANS.map((p) => (
              <div key={p.id} className="text-center text-sm font-semibold text-white/80">{p.name}</div>
            ))}
          </div>
          {COMPARISON.map((row, i) => (
            <div
              key={row.feature}
              className={`grid grid-cols-4 items-center px-6 py-3.5 ${i % 2 === 0 ? "" : "bg-white/[0.015]"} border-b border-white/5 last:border-0`}
            >
              <div className="text-sm text-white/60">{row.feature}</div>
              <div className="text-center"><Cell val={row.free} /></div>
              <div className="text-center"><Cell val={row.basic} /></div>
              <div className="text-center"><Cell val={row.premium} /></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
