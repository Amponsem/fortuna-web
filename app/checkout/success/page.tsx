import Link from "next/link";
import { CheckCircle } from "lucide-react";

export default function SuccessPage() {
  const appUrl = process.env.NEXT_PUBLIC_FORTUNA_APP_URL ?? "#";
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-[#0a0a0f] px-6 text-center text-white">
      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-green-500/10">
        <CheckCircle className="h-10 w-10 text-green-400" />
      </div>
      <h1 className="text-3xl font-bold">You&apos;re in!</h1>
      <p className="max-w-md text-white/50">
        Your subscription is active. Head to the dashboard to see your live signal feed and connect your Alpaca account.
      </p>
      <Link
        href={appUrl}
        className="mt-2 rounded-xl bg-violet-600 px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-violet-500/25 transition-all hover:bg-violet-500"
      >
        Open dashboard →
      </Link>
      <Link href="/" className="text-xs text-white/30 hover:text-white/60">
        Back to home
      </Link>
    </div>
  );
}
