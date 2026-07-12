import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const bars = [65, 82, 76, 91, 58, 87, 73];

export default function ChartsSection() {
  return (
    <div className="grid gap-6 lg:grid-cols-2">

      {/* Fleet Utilization */}

      <Card className="border-zinc-800 bg-zinc-900">

        <CardHeader>
          <CardTitle>Fleet Utilization</CardTitle>
        </CardHeader>

        <CardContent>

          <div className="flex h-64 items-end justify-between">

            {bars.map((bar, index) => (
              <div
                key={index}
                className="flex flex-col items-center gap-3"
              >
                <div
                  className="w-10 rounded-xl bg-gradient-to-t from-indigo-600 to-cyan-400 transition-all hover:scale-105"
                  style={{
                    height: `${bar * 2}px`,
                  }}
                />

                <span className="text-xs text-zinc-500">
                  {["Mon","Tue","Wed","Thu","Fri","Sat","Sun"][index]}
                </span>
              </div>
            ))}

          </div>

        </CardContent>

      </Card>

      {/* Vehicle Status */}

      <Card className="border-zinc-800 bg-zinc-900">

        <CardHeader>

          <CardTitle>
            Vehicle Status
          </CardTitle>

        </CardHeader>

        <CardContent>

          <div className="space-y-6">

            {[
              {
                name:"Available",
                value:78,
                color:"bg-emerald-500"
              },
              {
                name:"On Trip",
                value:52,
                color:"bg-blue-500"
              },
              {
                name:"Maintenance",
                value:14,
                color:"bg-red-500"
              },
            ].map(item=>(

              <div key={item.name}>

                <div className="mb-2 flex justify-between">

                  <span>{item.name}</span>

                  <span>{item.value}</span>

                </div>

                <div className="h-3 rounded-full bg-zinc-800">

                  <div
                    className={`h-3 rounded-full ${item.color}`}
                    style={{
                      width:`${item.value}%`
                    }}
                  />

                </div>

              </div>

            ))}

          </div>

        </CardContent>

      </Card>

    </div>
  );
}