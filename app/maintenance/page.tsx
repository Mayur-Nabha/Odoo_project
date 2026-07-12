export default function MaintenancePage() {
  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold text-white">
        Maintenance
      </h1>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6">
          <h2 className="mb-4 font-bold text-yellow-400">
            Scheduled
          </h2>

          <div className="space-y-3">
            <div className="rounded-xl bg-zinc-800 p-4">
              Oil Change - KA01AB1234
            </div>

            <div className="rounded-xl bg-zinc-800 p-4">
              Engine Inspection - KA09XY5678
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6">
          <h2 className="mb-4 font-bold text-blue-400">
            In Progress
          </h2>

          <div className="space-y-3">
            <div className="rounded-xl bg-zinc-800 p-4">
              Brake Service - KA11MN2211
            </div>

            <div className="rounded-xl bg-zinc-800 p-4">
              Tire Alignment - KA05PQ1111
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6">
          <h2 className="mb-4 font-bold text-emerald-400">
            Completed
          </h2>

          <div className="space-y-3">
            <div className="rounded-xl bg-zinc-800 p-4">
              Tyre Replacement - KA02CD7890
            </div>

            <div className="rounded-xl bg-zinc-800 p-4">
              Battery Replacement - KA07JK5544
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}