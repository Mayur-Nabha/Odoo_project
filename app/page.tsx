import DashboardHeader from "@/components/Dashboard/dashboard-header";
import StatsCard from "@/components/Dashboard/stats-card";
import AlertBanner from "@/components/Dashboard/alert-banner";
import QuickActions from "@/components/Dashboard/quick-actions";
import RecentActivity from "@/components/Dashboard/recent-activity";
import ChartsSection from "@/components/Dashboard/charts-section";
import ActiveTrips from "@/components/Dashboard/active-trips";
import FleetStatus from "@/components/Dashboard/fleet-status";

const stats = [
  {
    title: "Available Assets",
    value: 128,
  },
  {
    title: "Allocated Assets",
    value: 76,
  },
  {
    title: "Available Resources",
    value: 4,
  },
  {
    title: "Active Bookings",
    value: 9,
  },
  {
    title: "Pending Transfers",
    value: 3,
  },
  {
    title: "Upcoming Returns",
    value: 12,
  },
];

export default function Home() {
  return (
    <div className="space-y-8">

      <DashboardHeader />

      {/* Stats Cards */}
      <section className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {stats.map((item) => (
          <StatsCard
            key={item.title}
            title={item.title}
            value={item.value}
          />
        ))}
      </section>

      {/* Alert Banner */}
      <AlertBanner />

      {/* Charts + Fleet Status */}
      <section className="grid gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <ChartsSection />
        </div>

        <FleetStatus />
      </section>

      {/* Active Trips + Recent Activity */}
      <section className="grid gap-6 lg:grid-cols-2">
        <ActiveTrips />
        <RecentActivity />
      </section>

      {/* Quick Actions */}
      <QuickActions />

    </div>
  );
}