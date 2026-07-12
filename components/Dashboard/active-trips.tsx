import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Badge } from "@/components/ui/badge";

const trips = [
  {
    vehicle: "KA-01-AB-1234",
    driver: "Rahul Kumar",
    route: "Mysuru → Bengaluru",
    status: "On Trip",
    eta: "1h 25m",
  },
  {
    vehicle: "KA-05-XY-8891",
    driver: "Ankit Singh",
    route: "Hubli → Mysuru",
    status: "Loading",
    eta: "35m",
  },
  {
    vehicle: "KA-09-AA-5522",
    driver: "Ramesh",
    route: "Bengaluru → Hassan",
    status: "Completed",
    eta: "-",
  },
];

export default function ActiveTrips() {
  return (
    <Card className="border-zinc-800 bg-zinc-900">
      <CardHeader>
        <CardTitle>Active Trips</CardTitle>
      </CardHeader>

      <CardContent>

        <div className="overflow-x-auto">

          <table className="w-full">

            <thead>

              <tr className="border-b border-zinc-800 text-left text-zinc-500">

                <th className="pb-3">Vehicle</th>
                <th className="pb-3">Driver</th>
                <th className="pb-3">Route</th>
                <th className="pb-3">Status</th>
                <th className="pb-3">ETA</th>

              </tr>

            </thead>

            <tbody>

              {trips.map((trip) => (

                <tr
                  key={trip.vehicle}
                  className="border-b border-zinc-800 last:border-none"
                >

                  <td className="py-4 font-medium">
                    {trip.vehicle}
                  </td>

                  <td>{trip.driver}</td>

                  <td>{trip.route}</td>

                  <td>

                    <Badge
                      className={
                        trip.status === "On Trip"
                          ? "bg-blue-600"
                          : trip.status === "Loading"
                          ? "bg-orange-600"
                          : "bg-emerald-600"
                      }
                    >
                      {trip.status}
                    </Badge>

                  </td>

                  <td>{trip.eta}</td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </CardContent>
    </Card>
  );
}