import { Suspense } from "react";
import type { Metadata } from "next";
import { AuthShell } from "@/components/AuthShell";
import { SignupForm } from "@/components/SignupForm";

export const metadata: Metadata = {
  title: "Sign Up — StayFix",
  description:
    "Create a StayFix account as a hostel resident or operator to report and track maintenance complaints.",
};

function SignupFormFallback() {
  return (
    <div className="space-y-4 animate-pulse" aria-hidden="true">
      <div className="h-11 rounded-xl bg-stone-100" />
      <div className="h-10 rounded-xl bg-stone-100" />
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="h-10 rounded-xl bg-stone-100" />
        <div className="h-10 rounded-xl bg-stone-100" />
      </div>
      <div className="h-10 rounded-xl bg-stone-100" />
      <div className="h-10 rounded-xl bg-stone-100" />
      <div className="h-11 rounded-xl bg-blue-100" />
    </div>
  );
}

export default function SignupPage() {
  return (
    <AuthShell
      heading="Create your account"
      subheading="Choose your role to get started with the right StayFix setup."
      altPrompt="Already have an account?"
      altLabel="Login"
      altHref="/login"
      maxWidthClass="max-w-lg"
    >
      <Suspense fallback={<SignupFormFallback />}>
        <SignupForm />
      </Suspense>
    </AuthShell>
  );
}
