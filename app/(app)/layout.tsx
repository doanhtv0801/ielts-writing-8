import { DesktopSidebar } from "@/components/layout/sidebar-nav";
import { Topbar } from "@/components/layout/topbar";
import { getCurrentProfile } from "@/lib/repo/profile";
import { getDashboardData } from "@/lib/repo/profile";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const [profile, dashboard] = await Promise.all([getCurrentProfile(), getDashboardData()]);

  return (
    <div className="flex min-h-screen">
      <DesktopSidebar />
      <div className="flex min-h-screen flex-1 flex-col lg:pl-60">
        <Topbar fullName={profile.fullName || profile.email} currentStreak={dashboard.currentStreak} />
        <main className="flex-1 px-4 py-6 lg:px-8 lg:py-8">
          <div className="mx-auto w-full max-w-6xl">{children}</div>
        </main>
      </div>
    </div>
  );
}
