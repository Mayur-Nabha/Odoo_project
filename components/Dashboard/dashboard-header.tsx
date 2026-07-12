import { CalendarDays, Truck } from "lucide-react";

export default function DashboardHeader() {
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

      <div>
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-indigo-600/20 p-3">
            <Truck className="h-6 w-6 text-indigo-400" />
          </div>

          <div>
            <h1 className="text-4xl font-bold text-white">
              TransitOps Dashboard
            </h1>

            <p className="mt-1 text-zinc-400">
              Monitor fleet operations, drivers, trips and maintenance in real
              time.
            </p>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3">

        <div className="flex items-center gap-2 rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-3">

          <CalendarDays className="h-5 w-5 text-indigo-400" />

          <div>
            <p className="text-xs text-zinc-500">
              Today
            </p>

            <p className="text-sm font-medium text-white">
              {today}
            </p>
          </div>

        </div>

        <div className="rounded-xl bg-emerald-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-600/20">
          Fleet Status • Healthy
        </div>

      </div>

    </div>
  );
}