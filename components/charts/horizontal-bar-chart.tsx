"use client"

interface BarData {
  name: string
  value: number
  percentage: number
}

interface HorizontalBarChartProps {
  data: BarData[]
}

const barColors = ["#007AFF", "#FF9500", "#5856D6"]

export function HorizontalBarChart({ data }: HorizontalBarChartProps) {
  return (
    <div className="space-y-3">
      {data.map((item, index) => (
        <div key={item.name} className="space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <span className="text-muted-foreground">{item.name}</span>
            <span className="font-medium tabular-nums">{item.percentage}%</span>
          </div>
          <div className="h-2 bg-secondary rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{
                width: `${item.percentage}%`,
                backgroundColor: barColors[index % barColors.length],
              }}
            />
          </div>
        </div>
      ))}
    </div>
  )
}
