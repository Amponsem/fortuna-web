"use client";
import Link from "next/link";
import { useUser, UserButton, SignInButton } from "@clerk/nextjs";
import { cn } from "@/lib/utils";

export function NavBar() {
  const { isSignedIn, isLoaded } = useUser();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-[#0a0a0f]/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-500/20 text-violet-400">
            <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" stroke="currentColor" strokeWidth={2}>
              <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
              <polyline points="16 7 22 7 22 13" />
            </svg>
          </div>
          <span className="text-sm font-bold tracking-tight">Fortuna</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          <Link href="/#features" className="text-sm text-white/60 transition-colors hover:text-white">Features</Link>
          <Link href="/pricing" className="text-sm text-white/60 transition-colors hover:text-white">Pricing</Link>
          <Link href="/#how-it-works" className="text-sm text-white/60 transition-colors hover:text-white">How it works</Link>
        </nav>

        <div className="flex items-center gap-3">
          {isLoaded && (
            isSignedIn ? (
              <div className="flex items-center gap-3">
                <Link
                  href={process.env.NEXT_PUBLIC_FORTUNA_APP_URL ?? "#"}
                  className="rounded-lg bg-violet-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-violet-500"
                >
                  Dashboard →
                </Link>
                <UserButton />
              </div>
            ) : (
              <>
                <SignInButton mode="modal">
                  <button className="text-sm text-white/60 transition-colors hover:text-white">Log in</button>
                </SignInButton>
                <Link
                  href="/signup"
                  className="rounded-lg bg-violet-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-violet-500"
                >
                  Start free
                </Link>
              </>
            )
          )}
        </div>
      </div>
    </header>
  );
}
