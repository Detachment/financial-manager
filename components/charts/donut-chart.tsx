"use client"

interface DonutChartData {
  name: string
  value: number
  color: string
  percentage: number
}

interface DonutChartProps {
  data: DonutChartData[]
  size?: number
}

export function DonutChart({ data, size = 100 }: DonutChartProps) {
  const radius = size / 2
  const strokeWidth = size * 0.18
  const innerRadius = radius - strokeWidth
  const circumference = 2 * Math.PI * innerRadius

  let currentOffset = 0

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      {data.map((item, index) => {
        const strokeDasharray = (item.percentage / 100) * circumference
        const strokeDashoffset = -currentOffset
        currentOffset += strokeDasharray

        return (
          <circle
            key={index}
            cx={radius}
            cy={radius}
            r={innerRadius}
            fill="none"
            stroke={item.color}
            strokeWidth={strokeWidth}
            strokeDasharray={`${strokeDasharray} ${circumference}`}
            strokeDashoffset={strokeDashoffset}
            transform={`rotate(-90 ${radius} ${radius})`}
            strokeLinecap="round"
          />
        )
      })}
      <circle cx={radius} cy={radius} r={innerRadius - strokeWidth / 2} fill="var(--card)" />
    </svg>
  )
}
