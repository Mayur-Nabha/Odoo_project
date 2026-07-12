import { Card, CardContent } from "@/components/ui/card";
import {
  Truck,
  Wrench,
  Route,
  Users,
  Activity,
  TrendingUp,
  LucideIcon,
} from "lucide-react";

interface StatsCardProps {
  title: string;
  value: string | number;
}

const iconMap: Record<
  string,
  { icon: LucideIcon; color: string; bg: string }
> = {
  "Available Assets": {
    icon: Truck,
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
  },
  "Allocated Assets": {
    icon: Route,
    color: "text-blue-400",
    bg: "bg-blue-500/10",
  },
  "Available Resources": {
    icon: Users,
    color: "text-violet-400",
    bg: "bg-violet-500/10",
  },
  "Active Bookings": {
    icon: Activity,
    color: "text-orange-400",
    bg: "bg-orange-500/10",
  },
  "Pending Transfers": {
    icon: TrendingUp,
    color: "text-yellow-400",
    bg: "bg-yellow-500/10",
  },
  "Upcoming Returns": {
    icon: Wrench,
    color: "text-red-400",
    bg: "bg-red-500/10",
  },
};

export default function StatsCard({
  title,
  value,
}: StatsCardProps) {
  const config =
    iconMap[title] ?? {
      icon: Truck,
      color: "text-indigo-400",
      bg: "bg-indigo-500/10",
    };

  const Icon = config.icon;

  return (
    <Card className="group overflow-hidden border border-zinc-800 bg-zinc-900 transition-all duration-300 hover:-translate-y-1 hover:border-indigo-500/40 hover:shadow-xl hover:shadow-indigo-500/10">
      <CardContent className="p-6">
        <div className="flex items-start justify-between">

          <div>
            <p className="text-sm font-medium text-zinc-400">
              {title}
            </p>

            <h2 className="mt-3 text-4xl font-bold text-white">
              {value}
            </h2>

            <div className="mt-4 inline-flex items-center rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400">
              +12% this week
            </div>
          </div>

          <div
            className={`rounded-2xl p-4 ${config.bg}`}
          >
            <Icon className={`h-7 w-7 ${config.color}`} />
          </div>

        </div>
      </CardContent>
    </Card>
  );
}