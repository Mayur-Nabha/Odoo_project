import {
  Truck,
  Wrench,
  Fuel,
  UserCheck,
} from "lucide-react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const activities = [
  {
    title: "Vehicle KA-01-AB-1234 dispatched",
    time: "5 min ago",
    icon: Truck,
    color: "text-blue-400",
  },
  {
    title: "Maintenance completed for Truck TR-204",
    time: "20 min ago",
    icon: Wrench,
    color: "text-emerald-400",
  },
  {
    title: "Fuel log added • 58 Litres",
    time: "45 min ago",
    icon: Fuel,
    color: "text-orange-400",
  },
  {
    title: "Driver Rahul Kumar checked in",
    time: "1 hour ago",
    icon: UserCheck,
    color: "text-violet-400",
  },
];

export default function RecentActivity() {
  return (
    <Card className="border-zinc-800 bg-zinc-900">
      <CardHeader>
        <CardTitle className="text-white">
          Recent Activity
        </CardTitle>
      </CardHeader>

      <CardContent>
        <div className="space-y-6">
          {activities.map((activity, index) => {
            const Icon = activity.icon;

            return (
              <div
                key={index}
                className="flex items-start gap-4"
              >
                <div className="rounded-xl bg-zinc-800 p-3">
                  <Icon
                    className={`h-5 w-5 ${activity.color}`}
                  />
                </div>

                <div className="flex-1">
                  <p className="font-medium text-white">
                    {activity.title}
                  </p>

                  <p className="mt-1 text-sm text-zinc-500">
                    {activity.time}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}