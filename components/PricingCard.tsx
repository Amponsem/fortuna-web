"use client";
import Link from "next/link";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Plan } from "@/lib/plans";

export function PricingCard({ plan }: { plan: Plan }) {
  return (
    <div
      className={cn(
        "relative flex flex-col rounded-2xl border p-8 transition-all",
        plan.highlighted
          ? "border-violet-500/60 bg-violet-500/5 shadow-[0_0_60px_-15px_rgba(139,92,246,0.3)]"
          : "border-white/10 bg-white/[0.02] hover:border-white/20",
      )}
    >
      {plan.highlighted && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
          <span className="rounded-full bg-violet-600 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-white">
            Most Popular
          </span>
        </div>
      )}

      <div className="mb-6">
        <p className="text-sm font-semibold uppercase tracking-widest text-white/40">{plan.name}</p>
        <div className="mt-2 flex items-baseline gap-1">
          {plan.price == null ? (
            <span className="text-4xl font-bold">Free</span>
          ) : (
            <>
              <span className="text-4xl font-bold">${plan.price}</span>
              <span className="text-sm text-white/40">/month</span>
            </>
          )}
        </div>
        <p className="mt-2 text-sm text-white/50">
          {plan.signalsDay != null
            ? `${plan.signalsDay} signals/day`
            : `${plan.signalsWeek} signals/week`}
        </p>
      </div>

      <ul className="mb-8 flex-1 space-y-3">
        {plan.features.map((f) => (
          <li key={f} className="flex items-start gap-2.5 text-sm text-white/70">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-violet-400" />
            {f}
          </li>
        ))}
      </ul>

      <Link
        href={plan.ctaHref}
        className={cn(
          "block rounded-xl py-3 text-center text-sm font-semibold transition-all",
          plan.highlighted
            ? "bg-violet-600 text-white hover:bg-violet-500"
            : "border border-white/20 text-white hover:border-white/40 hover:bg-white/5",
        )}
      >
        {plan.cta}
      </Link>
    </div>
  );
}
