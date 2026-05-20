import { AuthCard } from "@/components/auth/AuthCard";
import { SigninForm } from "@/components/auth/SigninForm";

export default function SigninPage() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] flex items-center justify-center px-4">
      <AuthCard title="Welcome back" subtitle="// pick up where you left off">
        <SigninForm />
      </AuthCard>
    </main>
  );
}
