import { AuthCard } from "@/components/auth/AuthCard";
import { SignupForm } from "@/components/auth/SignupForm";

export default function SignupPage() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] flex items-center justify-center px-4">
      <AuthCard title="Create account" subtitle="// new here">
        <SignupForm />
      </AuthCard>
    </main>
  );
}
