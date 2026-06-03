import { SignUp } from "@clerk/nextjs";

export default function SignUpPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#0a0a0f] px-4">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <h1 className="text-2xl font-bold">Create your account</h1>
          <p className="mt-2 text-sm text-white/50">Start free — no credit card required</p>
        </div>
        <SignUp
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
