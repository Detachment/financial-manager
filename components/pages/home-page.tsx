"use client"

import { TrendingUp, TrendingDown } from "lucide-react"
import { Card } from "@/components/ui/card"
import { DonutChart } from "@/components/charts/donut-chart"
import { HorizontalBarChart } from "@/components/charts/horizontal-bar-chart"

const allocationData = [
  { name: "Cash", value: 180000, color: "#007AFF", percentage: 18 },
  { name: "A-Shares", value: 320000, color: "#34C759", percentage: 32 },
  { name: "HK Stocks", value: 150000, color: "#FF9500", percentage: 15 },
  { name: "US Stocks", value: 280000, color: "#5856D6", percentage: 28 },
  { name: "Funds", value: 70000, color: "#FF2D55", percentage: 7 },
]

const marketData = [
  { name: "China", value: 500000, percentage: 50 },
  { name: "Hong Kong", value: 150000, percentage: 15 },
  { name: "United States", value: 350000, percentage: 35 },
]

export function HomePage() {
  const totalAssets = 1000000
  const totalLiabilities = 850000
  const netWorth = totalAssets - totalLiabilities
  const dailyChange = 2456
  const dailyChangePercent = 1.67

  return (
    <div className="px-4 pt-12 pb-6 max-w-lg mx-auto space-y-4">
      {/* Header */}
      <div className="mb-2">
        <p className="text-muted-foreground text-sm">Overview</p>
        <h1 className="text-2xl font-semibold text-foreground">Net Worth</h1>
      </div>

      {/* Net Worth Card */}
      <Card className="p-5 rounded-2xl border-0 shadow-sm">
        <div className="space-y-1">
          <p className="text-muted-foreground text-xs uppercase tracking-wide">Total Net Worth</p>
          <p className="text-3xl font-semibold tabular-nums text-foreground">¥{netWorth.toLocaleString()}</p>
          <p className="text-xs text-muted-foreground">
            Assets ¥{totalAssets.toLocaleString()} − Liabilities ¥{totalLiabilities.toLocaleString()}
          </p>
        </div>
        <div className="flex items-center gap-1.5 mt-3">
          {dailyChange >= 0 ? (
            <TrendingUp className="w-4 h-4 text-success" />
          ) : (
            <TrendingDown className="w-4 h-4 text-destructive" />
          )}
          <span
            className={`text-sm font-medium tabular-nums ${dailyChange >= 0 ? "text-success" : "text-destructive"}`}
          >
            {dailyChange >= 0 ? "+" : ""}¥{dailyChange.toLocaleString()}
          </span>
          <span className={`text-sm tabular-nums ${dailyChange >= 0 ? "text-success" : "text-destructive"}`}>
            ({dailyChange >= 0 ? "+" : ""}
            {dailyChangePercent.toFixed(2)}%)
          </span>
          <span className="text-xs text-muted-foreground ml-1">Today</span>
        </div>
      </Card>

      {/* Asset Allocation */}
      <Card className="p-5 rounded-2xl border-0 shadow-sm">
        <h2 className="text-sm font-medium text-foreground mb-4">Asset Allocation</h2>
        <div className="flex items-center gap-6">
          <DonutChart data={allocationData} size={120} />
          <div className="flex-1 space-y-2">
            {allocationData.map((item) => (
              <div key={item.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-xs text-muted-foreground">{item.name}</span>
                </div>
                <span className="text-xs font-medium tabular-nums">{item.percentage}%</span>
              </div>
            ))}
          </div>
        </div>
      </Card>

      {/* Market Distribution */}
      <Card className="p-5 rounded-2xl border-0 shadow-sm">
        <h2 className="text-sm font-medium text-foreground mb-4">Market Distribution</h2>
        <HorizontalBarChart data={marketData} />
      </Card>

      {/* Key Metrics */}
      <div className="grid grid-cols-3 gap-3">
        <Card className="p-4 rounded-xl border-0 shadow-sm">
          <p className="text-[10px] text-muted-foreground uppercase tracking-wide">Cash Ratio</p>
          <p className="text-lg font-semibold tabular-nums mt-1">18%</p>
        </Card>
        <Card className="p-4 rounded-xl border-0 shadow-sm">
          <p className="text-[10px] text-muted-foreground uppercase tracking-wide">Stock Ratio</p>
          <p className="text-lg font-semibold tabular-nums mt-1">75%</p>
        </Card>
        <Card className="p-4 rounded-xl border-0 shadow-sm">
          <p className="text-[10px] text-muted-foreground uppercase tracking-wide">Mortgage</p>
          <p className="text-lg font-semibold tabular-nums mt-1">¥850K</p>
        </Card>
      </div>
    </div>
  )
}
