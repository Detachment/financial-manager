"use client"

import { Card } from "@/components/ui/card"
import { DonutChart } from "@/components/charts/donut-chart"

const currencyExposure = [
  { name: "CNY", value: 535000, color: "#007AFF", percentage: 53.5 },
  { name: "HKD", value: 150000, color: "#FF9500", percentage: 15 },
  { name: "USD", value: 315000, color: "#5856D6", percentage: 31.5 },
]

export function FxPage() {
  const annualQuota = 50000
  const usedQuota = 18500
  const remainingQuota = annualQuota - usedQuota
  const quotaPercentage = (usedQuota / annualQuota) * 100

  return (
    <div className="px-4 pt-12 pb-6 max-w-lg mx-auto space-y-4">
      {/* Header */}
      <div className="mb-2">
        <p className="text-muted-foreground text-sm">Foreign Exchange</p>
        <h1 className="text-2xl font-semibold text-foreground">Currency Exposure</h1>
      </div>

      {/* Currency Exposure */}
      <Card className="p-5 rounded-2xl border-0 shadow-sm">
        <h2 className="text-sm font-medium text-foreground mb-4">Exposure by Currency</h2>
        <div className="flex items-center gap-6">
          <DonutChart data={currencyExposure} size={120} />
          <div className="flex-1 space-y-3">
            {currencyExposure.map((item) => (
              <div key={item.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-sm text-foreground">{item.name}</span>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium tabular-nums">{item.percentage}%</p>
                  <p className="text-xs text-muted-foreground tabular-nums">¥{item.value.toLocaleString()}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Card>

      {/* FX Quota Tracking */}
      <Card className="p-5 rounded-2xl border-0 shadow-sm">
        <h2 className="text-sm font-medium text-foreground mb-4">Annual FX Quota (USD)</h2>
        <div className="space-y-4">
          <div className="flex items-baseline justify-between">
            <div>
              <p className="text-xs text-muted-foreground">Used</p>
              <p className="text-xl font-semibold tabular-nums">${usedQuota.toLocaleString()}</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-muted-foreground">Remaining</p>
              <p className="text-xl font-semibold tabular-nums text-success">${remainingQuota.toLocaleString()}</p>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="space-y-2">
            <div className="h-2 bg-secondary rounded-full overflow-hidden">
              <div className="h-full bg-accent rounded-full transition-all" style={{ width: `${quotaPercentage}%` }} />
            </div>
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>{quotaPercentage.toFixed(0)}% Used</span>
              <span>Annual Limit: ${annualQuota.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </Card>

      {/* FX Rates */}
      <Card className="p-5 rounded-2xl border-0 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-medium text-foreground">Exchange Rates</h2>
          <span className="text-xs text-muted-foreground">Updated: Jan 9, 15:30</span>
        </div>
        <div className="space-y-3">
          <div className="flex items-center justify-between py-3 border-b border-border">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-chart-4/10 flex items-center justify-center">
                <span className="text-xs font-medium text-chart-4">$</span>
              </div>
              <span className="text-sm text-foreground">USD/CNY</span>
            </div>
            <div className="text-right">
              <p className="font-semibold tabular-nums">7.2985</p>
              <p className="text-xs text-destructive tabular-nums">-0.12%</p>
            </div>
          </div>
          <div className="flex items-center justify-between py-3">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-chart-3/10 flex items-center justify-center">
                <span className="text-xs font-medium text-chart-3">HK$</span>
              </div>
              <span className="text-sm text-foreground">HKD/CNY</span>
            </div>
            <div className="text-right">
              <p className="font-semibold tabular-nums">0.9358</p>
              <p className="text-xs text-success tabular-nums">+0.05%</p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}
