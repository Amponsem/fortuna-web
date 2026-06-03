"use client";
import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useUser } from "@clerk/nextjs";
import { PLANS, type PlanId } from "@/lib/plans";
import { Loader2 } from "lucide-react";

function CheckoutInner() {
  const params = useSearchParams();
  const { user, isLoaded } = useUser();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const planId = (params.get("plan") ?? "basic") as PlanId;
  const plan = PLANS.find((p) => p.id === planId && p.price != null);

  useEffect(() => {
    if (!isLoaded || !user || !plan) return;
    handleCheckout();
  }, [isLoaded, user, plan]);

  const handleCheckout = async () => {
    if (!plan?.priceId) return;
    setLoading(true);
    try {
      const res = await fetch("/checkout-session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          priceId: plan.priceId,
          planId: plan.id,
          email: user?.primaryEmailAddress?.emailAddress,
          clerkId: user?.id,
        }),
      });
      const { url, error: err } = await res.json();
      if (err) throw new Error(err);
      window.location.href = url;
    } catch (e) {
      setError(e instanceof Error ? e.message : "Checkout failed");
      setLoading(false);
    }
  };

  if (!plan) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0a0a0f] text-white">
        <p className="text-white/50">Invalid plan selected.</p>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-[#0a0a0f] text-white">
      {loading ? (
        <>
          <Loader2 className="h-8 w-8 animate-spin text-violet-400" />
          <p className="text-white/60">Redirecting to checkout…</p>
        </>
      ) : error ? (
        <div className="text-center">
          <p className="text-destructive">{error}</p>
          <button onClick={handleCheckout} className="mt-4 rounded-lg bg-violet-600 px-6 py-2.5 text-sm font-semibold">
            Try again
          </button>
        </div>
      ) : (
        <>
          <Loader2 className="h-8 w-8 animate-spin text-violet-400" />
          <p className="text-white/60">Preparing your {plan.name} checkout…</p>
        </>
      )}
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense fallback={
      <div className="flex min-h-screen items-center justify-center bg-[#0a0a0f]">
        <Loader2 className="h-8 w-8 animate-spin text-violet-400" />
      </div>
    }>
      <CheckoutInner />
    </Suspense>
  );
}
