import { Badge } from "@/components/ui/badge";

export default function VehiclesPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">
            Vehicle Registry
          </h1>

          <p className="mt-1 text-zinc-400">
            Register, manage and monitor your fleet vehicles.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <input
            placeholder="Search vehicles..."
            className="rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-3 text-white placeholder:text-zinc-500 outline-none focus:border-indigo-500"
          />

          <button className="rounded-xl border border-zinc-700 bg-zinc-900 px-5 py-3 text-white hover:bg-zinc-800">
            Export
          </button>

          <button className="rounded-xl bg-indigo-600 px-5 py-3 font-medium text-white hover:bg-indigo-700">
            + Add Vehicle
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900 shadow-xl">
        <table className="w-full">
          <thead className="bg-zinc-950 text-zinc-400">
            <tr>
              <th className="p-4 text-left">Registration</th>
              <th className="text-left">Vehicle</th>
              <th className="text-left">Type</th>
              <th className="text-left">Capacity</th>
              <th className="text-left">Status</th>
              <th className="text-left">Actions</th>
            </tr>
          </thead>

          <tbody>
            <tr className="border-t border-zinc-800 hover:bg-zinc-800/40">
              <td className="p-4 font-medium text-white">
                KA01AB1234
              </td>

              <td>Tata Ace</td>
              <td>Mini Truck</td>
              <td>500 kg</td>

              <td>
                <Badge className="bg-emerald-600">
                  Available
                </Badge>
              </td>

              <td>
                <div className="flex gap-2">
                  <button className="rounded-lg bg-blue-600 px-3 py-1 text-sm">
                    Edit
                  </button>

                  <button className="rounded-lg bg-red-600 px-3 py-1 text-sm">
                    Delete
                  </button>
                </div>
              </td>
            </tr>

            <tr className="border-t border-zinc-800 hover:bg-zinc-800/40">
              <td className="p-4 font-medium text-white">
                KA09XY5678
              </td>

              <td>Ashok Leyland Truck</td>
              <td>Heavy Truck</td>
              <td>2000 kg</td>

              <td>
                <Badge className="bg-blue-600">
                  On Trip
                </Badge>
              </td>

              <td>
                <div className="flex gap-2">
                  <button className="rounded-lg bg-blue-600 px-3 py-1 text-sm">
                    Edit
                  </button>

                  <button className="rounded-lg bg-red-600 px-3 py-1 text-sm">
                    Delete
                  </button>
                </div>
              </td>
            </tr>

            <tr className="border-t border-zinc-800 hover:bg-zinc-800/40">
              <td className="p-4 font-medium text-white">
                KA05PQ1111
              </td>

              <td>Volvo Bus</td>
              <td>Passenger Bus</td>
              <td>50 Seats</td>

              <td>
                <Badge className="bg-orange-500">
                  Maintenance
                </Badge>
              </td>

              <td>
                <div className="flex gap-2">
                  <button className="rounded-lg bg-blue-600 px-3 py-1 text-sm">
                    Edit
                  </button>

                  <button className="rounded-lg bg-red-600 px-3 py-1 text-sm">
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}