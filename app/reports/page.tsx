import ChartsSection from "@/components/Dashboard/charts-section";

export default function ReportsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white">
          Reports & Analytics
        </h1>

        <p className="mt-2 text-zinc-400">
          Monitor fleet performance, maintenance and operational insights.
        </p>
      </div>

      <ChartsSection />

      <div className="grid gap-6 md:grid-cols-3">

        <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6">
          <p className="text-zinc-400">Fleet Utilization</p>

          <h2 className="mt-3 text-3xl font-bold text-white">
            92%
          </h2>
        </div>

        <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6">
          <p className="text-zinc-400">Completed Trips</p>

          <h2 className="mt-3 text-3xl font-bold text-white">
            148
          </h2>
        </div>

        <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6">
          <p className="text-zinc-400">Maintenance Cost</p>

          <h2 className="mt-3 text-3xl font-bold text-white">
            ₹1.24L
          </h2>
        </div>

      </div>
    </div>
  );
}