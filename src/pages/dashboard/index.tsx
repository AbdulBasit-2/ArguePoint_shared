import { RecentBadgesCard, UserStatsCard } from "@/components/dashboard/DahsboardHomeSidebarComponents";
import { DashboardHero } from "@/components/dashboard/DashboardHero";
import { LiveDebatesSection } from "@/components/dashboard/LiveDebatesSection";
import TrendingTopicsSection from "@/components/dashboard/TrendingTopicsSection";

export function Dashboard() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        
        {/* Top Hero Section */}
        <DashboardHero />

        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column: Feed Content */}
          <div className="lg:col-span-2 space-y-8">
            <TrendingTopicsSection />
            <LiveDebatesSection />
          </div>

          {/* Right Column: Sidebar */}
          <div className="space-y-6">
            <UserStatsCard />
            <RecentBadgesCard />
          </div>

        </div>
      </div>
    </div>
  );
}