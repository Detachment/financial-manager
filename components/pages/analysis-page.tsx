"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { LineChart } from "@/components/charts/line-chart"

const timeRanges = ["1M", "3M", "6M", "1Y", "All"]

const performanceData = {
  "1M": [
    { date: "Dec 10", value: 142000 },
    { date: "Dec 17", value: 145000 },
    { date: "Dec 24", value: 143500 },
    { date: "Dec 31", value: 148000 },
    { date: "Jan 7", value: 150000 },
  ],
  "3M": [
    { date: "Oct", value: 135000 },
    { date: "Nov", value: 140000 },
    { date: "Dec", value: 145000 },
    { date: "Jan", value: 150000 },
  ],
  "6M": [
    { date: "Aug", value: 125000 },
    { date: "Sep", value: 130000 },
    { date: "Oct", value: 135000 },
    { date: "Nov", value: 140000 },
    { date: "Dec", value: 145000 },
    { date: "Jan", value: 150000 },
  ],
  "1Y": [
    { date: "Q1", value: 110000 },
    { date: "Q2", value: 120000 },
    { date: "Q3", value: 130000 },
    { date: "Q4", value: 145000 },
    { date: "Now", value: 150000 },
  ],
  All: [
    { date: "2022", value: 80000 },
    { date: "2023", value: 110000 },
    { date: "2024", value: 135000 },
    { date: "2025", value: 150000 },
  ],
}

const assetPerformance = [
  { name: "Cash", return: 2.1, color: "#007AFF" },
  { name: "A-Shares", return: 8.5, color: "#34C759" },
  { name: "HK Stocks", return: -3.2, color: "#FF9500" },
  { name: "US Stocks", return: 15.8, color: "#5856D6" },
  { name: "Funds", return: 5.2, color: "#FF2D55" },
]

export function AnalysisPage() {
  const [selectedRange, setSelectedRange] = useState("1Y")

  return (
    <div className="px-4 pt-12 pb-6 max-w-lg mx-auto space-y-4">
      {/* Header */}
      <div className="mb-2">
        <p className="text-muted-foreground text-sm">Performance</p>
        <h1 className="text-2xl font-semibold text-foreground">Analysis</h1>
      </div>

      {/* Time Range Selector */}
      <div className="flex gap-2">
        {timeRanges.map((range) => (
          <button
            key={range}
            onClick={() => setSelectedRange(range)}
            className={`flex-1 py-2 text-sm font-medium rounded-lg transition-colors ${
              selectedRange === range ? "bg-foreground text-primary-foreground" : "bg-secondary text-muted-foreground"
            }`}
          >
            {range}
          </button>
        ))}
      </div>

      {/* Asset Value Chart */}
      <Card className="p-5 rounded-2xl border-0 shadow-sm">
        <div className="flex items-baseline justify-between mb-4">
          <div>
            <p className="text-xs text-muted-foreground uppercase tracking-wide">Portfolio Value</p>
            <p className="text-2xl font-semibold tabular-nums mt-1">¥150,000</p>
          </div>
          <div className="text-right">
            <span className="text-success text-sm font-medium">+36.36%</span>
            <p className="text-xs text-muted-foreground">{selectedRange}</p>
          </div>
        </div>
        <LineChart data={performanceData[selectedRange as keyof typeof performanceData]} />
      </Card>

      {/* Performance Metrics */}
      <Card className="p-5 rounded-2xl border-0 shadow-sm">
        <h2 className="text-sm font-medium text-foreground mb-4">Performance Metrics</h2>
        <div className="grid grid-cols-3 gap-4">
          <div>
            <p className="text-[10px] text-muted-foreground uppercase tracking-wide">Annualized</p>
            <p className="text-lg font-semibold text-success tabular-nums mt-1">+12.8%</p>
          </div>
          <div>
            <p className="text-[10px] text-muted-foreground uppercase tracking-wide">Max Drawdown</p>
            <p className="text-lg font-semibold text-destructive tabular-nums mt-1">-8.5%</p>
          </div>
          <div>
            <p className="text-[10px] text-muted-foreground uppercase tracking-wide">Volatility</p>
            <p className="text-lg font-semibold tabular-nums mt-1">14.2%</p>
          </div>
        </div>
      </Card>

      {/* Asset Type Performance */}
      <Card className="p-5 rounded-2xl border-0 shadow-sm">
        <h2 className="text-sm font-medium text-foreground mb-4">Asset Performance</h2>
        <div className="space-y-3">
          {assetPerformance.map((asset) => (
            <div key={asset.name} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: asset.color }} />
                <span className="text-sm text-foreground">{asset.name}</span>
              </div>
              <span
                className={`text-sm font-medium tabular-nums ${
                  asset.return >= 0 ? "text-success" : "text-destructive"
                }`}
              >
                {asset.return >= 0 ? "+" : ""}
                {asset.return.toFixed(1)}%
              </span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
