import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function FleetStatus() {
  const vehicles = [
    { name: "Available", value: 92, color: "bg-emerald-500" },
    { name: "On Trip", value: 24, color: "bg-blue-500" },
    { name: "Maintenance", value: 12, color: "bg-orange-500" },
  ];

  return (
    <Card className="border-zinc-800 bg-zinc-900">
      <CardHeader>
        <CardTitle>Fleet Status</CardTitle>
      </CardHeader>

      <CardContent className="space-y-5">
        {vehicles.map((item) => (
          <div key={item.name}>
            <div className="mb-2 flex justify-between text-sm">
              <span>{item.name}</span>
              <span>{item.value}</span>
            </div>

            <div className="h-3 rounded-full bg-zinc-800">
              <div
                className={`${item.color} h-3 rounded-full`}
                style={{ width: `${item.value}%` }}
              />
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}