import { createFileRoute, redirect } from "@tanstack/react-router"
import { isLoggedIn } from "@/hooks/useAuth"

import { Chart, useChart } from "@chakra-ui/charts"
import {
  CartesianGrid,
  Label,
  Legend,
  Line,
  LineChart,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"

export const Route = createFileRoute("/_test")({
  component: Demo,
  beforeLoad: async () => {
    if (!isLoggedIn()) {
      throw redirect({
        to: "/login",
      })
    }
  },
})

function Demo ()  {
  const chart = useChart({
    data: [
      { windows: 186, mac: 20, linux: 14, month: "January" },
      { windows: 165, mac: 45, linux: 14, month: "February" },
      { windows: 190, mac: 37, linux: 14, month: "March" },
      { windows: 195, mac: 28, linux: 14, month: "May" },
      { windows: 182, mac: 48, linux: 14, month: "June" },
      { windows: 175, mac: 30, linux: 14, month: "August" },
      { windows: 180, mac: 26, linux: 14, month: "October" },
      { windows: 185, mac: 41, linux: 140, month: "November" },
    ],
    series: [
      { name: "windows", color: "teal.solid", yAxisId: "left" },
      { name: "mac", color: "purple.solid", yAxisId: "right" },
      { name: "linux", color: "purple.solid", yAxisId: "right" },
    ],
  })

  return (
    <Chart.Root maxH="sm" chart={chart}>
      <LineChart
        data={chart.data}
        margin={{ left: 20, bottom: 20, right: 20, top: 20 }}
      >
        <CartesianGrid stroke={chart.color("border")} vertical={false} />
        <XAxis
          axisLine={false}
          dataKey={chart.key("month")}
          tickFormatter={(value) => value.slice(0, 3)}
          stroke={chart.color("border")}
        >
          <Label value="Month" position="bottom" />
        </XAxis>

        <YAxis
          axisLine={true}
          tickMargin={10}
          yAxisId="left"
        />

        <YAxis
          axisLine={true}
          tickMargin={10}
          yAxisId="right"
          orientation="right"
          domain={[0, 200]}
        />

        <Tooltip
          animationDuration={100}
          cursor={{ stroke: chart.color("border") }}
          content={<Chart.Tooltip />}
        />
        <Legend
          verticalAlign="top"
          align="right"
          wrapperStyle={{ marginTop: -20, marginRight: 20 }}
          content={<Chart.Legend />}
        />

        {chart.series.map((item) => (
          <Line
            yAxisId={item.yAxisId}
            key={item.name}
            isAnimationActive={false}
            dataKey={chart.key(item.name)}
            fill={chart.color(item.color)}
            stroke={chart.color(item.color)}
            strokeWidth={2}
          />
        ))}
      </LineChart>
    </Chart.Root>
  )
}


export default Demo
