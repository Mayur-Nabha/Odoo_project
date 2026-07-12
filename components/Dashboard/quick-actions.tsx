import {
  Plus,
  Truck,
  Users,
  Fuel,
  Wrench,
} from "lucide-react";

import { Button } from "@/components/ui/button";

export default function QuickActions() {
  return (
    <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6">

      <div className="mb-5">
        <h2 className="text-xl font-semibold text-white">
          Quick Actions
        </h2>

        <p className="mt-1 text-sm text-zinc-400">
          Frequently used operations for fleet managers.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">

        <Button className="h-14 justify-start gap-3 rounded-xl bg-indigo-600 hover:bg-indigo-700">
          <Plus className="h-5 w-5" />
          Register Vehicle
        </Button>

        <Button
          variant="outline"
          className="h-14 justify-start gap-3 border-zinc-700 bg-zinc-950 hover:bg-zinc-800"
        >
          <Truck className="h-5 w-5" />
          Create Trip
        </Button>

        <Button
          variant="outline"
          className="h-14 justify-start gap-3 border-zinc-700 bg-zinc-950 hover:bg-zinc-800"
        >
          <Users className="h-5 w-5" />
          Add Driver
        </Button>

        <Button
          variant="outline"
          className="h-14 justify-start gap-3 border-zinc-700 bg-zinc-950 hover:bg-zinc-800"
        >
          <Fuel className="h-5 w-5" />
          Fuel Log
        </Button>

        <Button
          variant="outline"
          className="h-14 justify-start gap-3 border-zinc-700 bg-zinc-950 hover:bg-zinc-800"
        >
          <Wrench className="h-5 w-5" />
          Maintenance
        </Button>

      </div>
    </div>
  );
}