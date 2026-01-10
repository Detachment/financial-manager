"use client"

import { Card } from "@/components/ui/card"

const cashBreakdown = [
  { currency: "CNY", amount: 120000, symbol: "¥" },
  { currency: "HKD", amount: 21500, symbol: "HK$" },
  { currency: "USD", amount: 5500, symbol: "$" },
]

export function CashPage() {
  const totalCashCNY = 180000

  return (
    <div className="px-4 pt-12 pb-6 max-w-lg mx-auto space-y-4">
      {/* Header */}
      <div className="mb-2">
        <p className="text-muted-foreground text-sm">Liquidity</p>
        <h1 className="text-2xl font-semibold text-foreground">Cash & Mortgage</h1>
      </div>

      {/* Cash Summary */}
      <Card className="p-5 rounded-2xl border-0 shadow-sm">
        <p className="text-xs text-muted-foreground uppercase tracking-wide">Total Cash (CNY Equiv.)</p>
        <p className="text-3xl font-semibold tabular-nums mt-1 text-foreground">¥{totalCashCNY.toLocaleString()}</p>
        <div className="mt-4 space-y-3">
          {cashBreakdown.map((item) => (
            <div
              key={item.currency}
              className="flex items-center justify-between py-2 border-b border-border last:border-0"
            >
              <span className="text-sm text-foreground">{item.currency}</span>
              <span className="text-sm font-medium tabular-nums">
                {item.symbol}
                {item.amount.toLocaleString()}
              </span>
            </div>
          ))}
        </div>
      </Card>

      {/* Mortgage Section */}
      <Card className="p-5 rounded-2xl border-0 shadow-sm">
        <h2 className="text-sm font-medium text-foreground mb-4">Mortgage Details</h2>
        <div className="space-y-4">
          <div>
            <p className="text-xs text-muted-foreground uppercase tracking-wide">Remaining Principal</p>
            <p className="text-2xl font-semibold tabular-nums mt-1 text-foreground">¥850,000</p>
          </div>

          <div className="grid grid-cols-3 gap-4 pt-3 border-t border-border">
            <div>
              <p className="text-[10px] text-muted-foreground uppercase tracking-wide">Interest Rate</p>
              <p className="text-base font-semibold tabular-nums mt-1">3.85%</p>
            </div>
            <div>
              <p className="text-[10px] text-muted-foreground uppercase tracking-wide">Years Left</p>
              <p className="text-base font-semibold tabular-nums mt-1">18</p>
            </div>
            <div>
              <p className="text-[10px] text-muted-foreground uppercase tracking-wide">Monthly</p>
              <p className="text-base font-semibold tabular-nums mt-1">¥5,280</p>
            </div>
          </div>
        </div>
      </Card>

      {/* Comparison Card */}
      <Card className="p-5 rounded-2xl border-0 shadow-sm">
        <h2 className="text-sm font-medium text-foreground mb-4">Comparison Analysis</h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between py-3 border-b border-border">
            <div>
              <p className="text-sm text-foreground">Early Repayment Savings</p>
              <p className="text-xs text-muted-foreground">Interest saved over 10 years</p>
            </div>
            <p className="text-lg font-semibold tabular-nums text-success">¥182,400</p>
          </div>
          <div className="flex items-center justify-between py-3">
            <div>
              <p className="text-sm text-foreground">Expected Investment Return</p>
              <p className="text-xs text-muted-foreground">8% annual return, same period</p>
            </div>
            <p className="text-lg font-semibold tabular-nums text-accent">¥268,000</p>
          </div>
        </div>
        <div className="mt-4 p-3 bg-secondary rounded-lg">
          <p className="text-xs text-muted-foreground text-center">
            Difference: <span className="font-medium text-foreground tabular-nums">+¥85,600</span> (Investing)
          </p>
        </div>
      </Card>
    </div>
  )
}
