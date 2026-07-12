import { Badge } from "@/components/ui/badge";

export default function TripsPage() {
  return (
    <div className="space-y-8">

      {/* Header */}

      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

        <div>
          <h1 className="text-3xl font-bold text-white">
            Trip Management
          </h1>

          <p className="mt-1 text-zinc-400">
            Monitor all ongoing, scheduled and completed trips.
          </p>
        </div>

        <div className="flex gap-3">

          <input
            placeholder="Search trips..."
            className="rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-3 text-white placeholder:text-zinc-500"
          />

          <button className="rounded-xl border border-zinc-700 bg-zinc-900 px-5 py-3 hover:bg-zinc-800">
            Export
          </button>

          <button className="rounded-xl bg-indigo-600 px-5 py-3 hover:bg-indigo-700">
            + Create Trip
          </button>

        </div>

      </div>

      {/* Table */}

      <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900">

        <table className="w-full">

          <thead className="bg-zinc-950 text-zinc-400">

            <tr>

              <th className="p-4 text-left">Trip ID</th>
              <th className="text-left">Vehicle</th>
              <th className="text-left">Driver</th>
              <th className="text-left">Route</th>
              <th className="text-left">ETA</th>
              <th className="text-left">Status</th>

            </tr>

          </thead>

          <tbody>

            <tr className="border-t border-zinc-800 hover:bg-zinc-800/40">

              <td className="p-4 font-medium">TR-001</td>
              <td>KA01AB1234</td>
              <td>Rahul Kumar</td>
              <td>Mysuru → Bengaluru</td>
              <td>1h 20m</td>

              <td>
                <Badge className="bg-blue-600">
                  On Trip
                </Badge>
              </td>

            </tr>

            <tr className="border-t border-zinc-800 hover:bg-zinc-800/40">

              <td className="p-4 font-medium">TR-002</td>
              <td>KA09XY5678</td>
              <td>Priya Sharma</td>
              <td>Bengaluru → Hubli</td>
              <td>35m</td>

              <td>
                <Badge className="bg-emerald-600">
                  Completed
                </Badge>
              </td>

            </tr>

            <tr className="border-t border-zinc-800 hover:bg-zinc-800/40">

              <td className="p-4 font-medium">TR-003</td>
              <td>KA05PQ1111</td>
              <td>Arjun Reddy</td>
              <td>Mangaluru → Mysuru</td>
              <td>2h 10m</td>

              <td>
                <Badge className="bg-orange-500">
                  Delayed
                </Badge>
              </td>

            </tr>

          </tbody>

        </table>

      </div>

    </div>
  );
}