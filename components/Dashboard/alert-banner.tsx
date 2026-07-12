import { AlertTriangle, Wrench, ShieldAlert } from "lucide-react";

export default function AlertBanner() {
  return (
    <div className="grid gap-4 lg:grid-cols-3">

      <div className="flex items-center gap-4 rounded-2xl border border-red-500/20 bg-red-500/10 p-5">
        <AlertTriangle className="h-8 w-8 text-red-400" />

        <div>
          <h3 className="font-semibold text-red-300">
            High Priority
          </h3>

          <p className="text-sm text-red-200/80">
            3 vehicles require immediate maintenance.
          </p>
        </div>
      </div>

      <div className="flex items-center gap-4 rounded-2xl border border-amber-500/20 bg-amber-500/10 p-5">
        <ShieldAlert className="h-8 w-8 text-amber-400" />

        <div>
          <h3 className="font-semibold text-amber-300">
            License Alerts
          </h3>

          <p className="text-sm text-amber-200/80">
            2 driver licenses expire this week.
          </p>
        </div>
      </div>

      <div className="flex items-center gap-4 rounded-2xl border border-blue-500/20 bg-blue-500/10 p-5">
        <Wrench className="h-8 w-8 text-blue-400" />

        <div>
          <h3 className="font-semibold text-blue-300">
            Scheduled Service
          </h3>

          <p className="text-sm text-blue-200/80">
            5 vehicles have maintenance planned.
          </p>
        </div>
      </div>

    </div>
  );
}