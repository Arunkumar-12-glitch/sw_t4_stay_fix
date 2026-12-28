import type { Metadata } from "next";
import { AuthShell } from "@/components/AuthShell";
import { LoginForm } from "@/components/LoginForm";

export const metadata: Metadata = {
  title: "Login — StayFix",
  description:
    "Sign in to your StayFix account to submit hostel maintenance complaints or update repair statuses.",
};

export default function LoginPage() {
  return (
    <AuthShell
      heading="Welcome back"
      subheading="Sign in to track hostel complaints or manage maintenance updates."
      altPrompt="Don't have an account?"
      altLabel="Sign up"
      altHref="/signup"
    >
      <LoginForm />
    </AuthShell>
  );
}
