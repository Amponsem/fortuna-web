import Link from "next/link";

export default function CancelPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-[#0a0a0f] px-6 text-center text-white">
      <h1 className="text-3xl font-bold">No worries</h1>
      <p className="max-w-md text-white/50">
        Your checkout was cancelled. You can still use Fortuna free or upgrade whenever you&apos;re ready.
      </p>
      <div className="flex gap-4">
        <Link
          href="/pricing"
          className="rounded-xl bg-violet-600 px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-violet-500"
        >
          View pricing
        </Link>
        <Link
          href="/"
          className="rounded-xl border border-white/20 px-6 py-3 text-sm font-semibold text-white/70 transition-colors hover:text-white"
        >
          Back to home
        </Link>
      </div>
    </div>
  );
}
