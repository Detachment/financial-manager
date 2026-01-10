"use client"

import { useState } from "react"
import { ChevronRight, Download, Trash2 } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"

export function SettingsPage() {
  const [baseCurrency, setBaseCurrency] = useState<"CNY" | "HKD" | "USD">("CNY")
  const [showCash, setShowCash] = useState(true)
  const [showStocks, setShowStocks] = useState(true)
  const [showFunds, setShowFunds] = useState(true)
  const [riskWarnings, setRiskWarnings] = useState(true)

  const currencies = [
    { key: "CNY" as const, label: "CNY", symbol: "¥" },
    { key: "HKD" as const, label: "HKD", symbol: "HK$" },
    { key: "USD" as const, label: "USD", symbol: "$" },
  ]

  return (
    <div className="px-4 pt-12 pb-6 max-w-lg mx-auto space-y-4">
      {/* Header */}
      <div className="mb-2">
        <p className="text-muted-foreground text-sm">Preferences</p>
        <h1 className="text-2xl font-semibold text-foreground">Settings</h1>
      </div>

      {/* Base Currency */}
      <Card className="p-5 rounded-2xl border-0 shadow-sm">
        <h2 className="text-sm font-medium text-foreground mb-4">Base Currency</h2>
        <div className="flex gap-2">
          {currencies.map((c) => (
            <button
              key={c.key}
              onClick={() => setBaseCurrency(c.key)}
              className={`flex-1 py-3 rounded-xl text-sm font-medium transition-colors ${
                baseCurrency === c.key ? "bg-foreground text-primary-foreground" : "bg-secondary text-muted-foreground"
              }`}
            >
              {c.symbol} {c.label}
            </button>
          ))}
        </div>
      </Card>

      {/* Data Management */}
      <Card className="rounded-2xl border-0 shadow-sm overflow-hidden">
        <h2 className="text-sm font-medium text-foreground p-5 pb-3">Data Management</h2>
        <div>
          <button className="w-full flex items-center justify-between p-4 hover:bg-secondary/50 transition-colors">
            <span className="text-sm text-foreground">Edit Assets</span>
            <ChevronRight className="w-4 h-4 text-muted-foreground" />
          </button>
          <div className="h-px bg-border mx-4" />
          <button className="w-full flex items-center justify-between p-4 hover:bg-secondary/50 transition-colors">
            <span className="text-sm text-foreground">Edit Cash Accounts</span>
            <ChevronRight className="w-4 h-4 text-muted-foreground" />
          </button>
          <div className="h-px bg-border mx-4" />
          <button className="w-full flex items-center justify-between p-4 hover:bg-secondary/50 transition-colors">
            <span className="text-sm text-foreground">Edit Mortgage</span>
            <ChevronRight className="w-4 h-4 text-muted-foreground" />
          </button>
        </div>
      </Card>

      {/* Display Preferences */}
      <Card className="p-5 rounded-2xl border-0 shadow-sm">
        <h2 className="text-sm font-medium text-foreground mb-4">Display Preferences</h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-foreground">Show Cash</span>
            <Switch checked={showCash} onCheckedChange={setShowCash} />
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-foreground">Show Stocks</span>
            <Switch checked={showStocks} onCheckedChange={setShowStocks} />
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-foreground">Show Funds</span>
            <Switch checked={showFunds} onCheckedChange={setShowFunds} />
          </div>
          <div className="h-px bg-border" />
          <div className="flex items-center justify-between">
            <span className="text-sm text-foreground">Risk Warnings</span>
            <Switch checked={riskWarnings} onCheckedChange={setRiskWarnings} />
          </div>
        </div>
      </Card>

      {/* Data Control */}
      <Card className="rounded-2xl border-0 shadow-sm overflow-hidden">
        <h2 className="text-sm font-medium text-foreground p-5 pb-3">Data Control</h2>
        <div>
          <button className="w-full flex items-center justify-between p-4 hover:bg-secondary/50 transition-colors">
            <div className="flex items-center gap-3">
              <Download className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm text-foreground">Export Data</span>
            </div>
            <ChevronRight className="w-4 h-4 text-muted-foreground" />
          </button>
          <div className="h-px bg-border mx-4" />
          <button className="w-full flex items-center justify-between p-4 hover:bg-secondary/50 transition-colors">
            <div className="flex items-center gap-3">
              <Trash2 className="w-4 h-4 text-destructive" />
              <span className="text-sm text-destructive">Reset All Data</span>
            </div>
            <ChevronRight className="w-4 h-4 text-muted-foreground" />
          </button>
        </div>
      </Card>

      {/* Version */}
      <p className="text-center text-xs text-muted-foreground pt-4">Family Finance v1.0.0</p>
    </div>
  )
}
