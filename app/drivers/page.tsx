import { Badge } from "@/components/ui/badge";

export default function DriversPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">
            Driver Management
          </h1>

          <p className="text-zinc-400">
            Manage drivers, licenses and availability.
          </p>
        </div>

        <div className="flex gap-3">
          <input
            placeholder="Search drivers..."
            className="rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-3 text-white"
          />

          <button className="rounded-xl border border-zinc-700 bg-zinc-900 px-5 py-3">
            Export
          </button>

          <button className="rounded-xl bg-indigo-600 px-5 py-3">
            + Add Driver
          </button>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900">
        <table className="w-full">
          <thead className="bg-zinc-950">
            <tr>
              <th className="p-4 text-left">Driver</th>
              <th>License</th>
              <th>Phone</th>
              <th>Safety</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            <tr className="border-t border-zinc-800">
              <td className="p-4">Rahul Kumar</td>
              <td>DL983445</td>
              <td>9876543210</td>
              <td>95%</td>

              <td>
                <Badge className="bg-emerald-600">
                  Available
                </Badge>
              </td>

              <td>Edit | Delete</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}