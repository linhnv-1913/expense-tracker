// T160: App layout with navigation
// T163: Protected with AuthGuard
import { BottomNav } from "@/components/layout/bottom-nav";
import { AuthGuard } from "@/components/auth/auth-guard";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthGuard>
      <BottomNav />
      <div className="pt-20 pb-6">{children}</div>
    </AuthGuard>
  );
}
