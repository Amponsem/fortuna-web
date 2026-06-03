import { SignIn } from "@clerk/nextjs";

export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#0a0a0f] px-4">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <h1 className="text-2xl font-bold">Welcome back</h1>
          <p className="mt-2 text-sm text-white/50">Sign in to your Fortuna account</p>
        </div>
        <SignIn
          appearance={{
            variables: {
              colorPrimary: "#7c3aed",
              colorBackground: "#111118",
              colorText: "#ffffff",
              colorTextSecondary: "rgba(255,255,255,0.5)",
              colorInputBackground: "#1a1a24",
              colorInputText: "#ffffff",
              borderRadius: "12px",
            },
          }}
        />
      </div>
    </div>
  );
}
