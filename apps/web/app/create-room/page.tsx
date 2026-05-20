import { AuthCard } from "@/components/auth/AuthCard";
import { RoomForm } from "@/components/auth/RoomForm";

export default function RoomPage() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] flex items-center justify-center px-4">
      <AuthCard title="Join a room" subtitle="// enter room id">
        <RoomForm />
      </AuthCard>
    </main>
  );
}
