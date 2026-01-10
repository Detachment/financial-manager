"use client"

import { useState } from "react"
import { ChevronDown, ChevronUp } from "lucide-react"
import { Card } from "@/components/ui/card"

type FilterType = "all" | "cash" | "stocks" | "funds"

interface Asset {
  id: string
  name: string
  symbol: string
  market: "CN" | "HK" | "US"
  type: "cash" | "stocks" | "funds"
  value: number
  quantity: number
  dailyChange: number
  dailyChangePercent: number
  currency: "CNY" | "HKD" | "USD"
  costPrice?: number
  totalPL?: number
}

const assets: Asset[] = [
  {
    id: "1",
    name: "China Merchants Bank",
    symbol: "600036.SH",
    market: "CN",
    type: "stocks",
    value: 125000,
    quantity: 2500,
    dailyChange: 1250,
    dailyChangePercent: 1.01,
    currency: "CNY",
    costPrice: 45.2,
    totalPL: 12000,
  },
  {
    id: "2",
    name: "Tencent Holdings",
    symbol: "0700.HK",
    market: "HK",
    type: "stocks",
    value: 150000,
    quantity: 400,
    dailyChange: -2100,
    dailyChangePercent: -1.38,
    currency: "HKD",
    costPrice: 350,
    totalPL: 8500,
  },
  {
    id: "3",
    name: "Apple Inc",
    symbol: "AAPL",
    market: "US",
    type: "stocks",
    value: 180000,
    quantity: 150,
    dailyChange: 2400,
    dailyChangePercent: 1.35,
    currency: "USD",
    costPrice: 165,
    totalPL: 15000,
  },
  {
    id: "4",
    name: "NVIDIA Corp",
    symbol: "NVDA",
    market: "US",
    type: "stocks",
    value: 100000,
    quantity: 80,
    dailyChange: 3500,
    dailyChangePercent: 3.63,
    currency: "USD",
    costPrice: 450,
    totalPL: 45000,
  },
  {
    id: "5",
    name: "BYD Company",
    symbol: "002594.SZ",
    market: "CN",
    type: "stocks",
    value: 95000,
    quantity: 300,
    dailyChange: -850,
    dailyChangePercent: -0.89,
    currency: "CNY",
    costPrice: 280,
    totalPL: 9500,
  },
  {
    id: "6",
    name: "CNY Savings",
    symbol: "Cash",
    market: "CN",
    type: "cash",
    value: 120000,
    quantity: 120000,
    dailyChange: 0,
    dailyChangePercent: 0,
    currency: "CNY",
  },
  {
    id: "7",
    name: "USD Account",
    symbol: "Cash",
    market: "US",
    type: "cash",
    value: 40000,
    quantity: 5500,
    dailyChange: 0,
    dailyChangePercent: 0,
    currency: "USD",
  },
  {
    id: "8",
    name: "HKD Account",
    symbol: "Cash",
    market: "HK",
    type: "cash",
    value: 20000,
    quantity: 21500,
    dailyChange: 0,
    dailyChangePercent: 0,
    currency: "HKD",
  },
  {
    id: "9",
    name: "E Fund CSI 300",
    symbol: "510300",
    market: "CN",
    type: "funds",
    value: 70000,
    quantity: 15000,
    dailyChange: 420,
    dailyChangePercent: 0.6,
    currency: "CNY",
    costPrice: 4.2,
    totalPL: 7000,
  },
]

const marketColors = {
  CN: "bg-chart-1",
  HK: "bg-chart-3",
  US: "bg-chart-4",
}

export function AssetsPage() {
  const [filter, setFilter] = useState<FilterType>("all")
  const [expandedId, setExpandedId] = useState<string | null>(null)

  const filteredAssets = assets.filter((asset) => {
    if (filter === "all") return true
    return asset.type === filter
  })

  const filters: { key: FilterType; label: string }[] = [
    { key: "all", label: "All" },
    { key: "cash", label: "Cash" },
    { key: "stocks", label: "Stocks" },
    { key: "funds", label: "Funds" },
  ]

  return (
    <div className="px-4 pt-12 pb-6 max-w-lg mx-auto space-y-4">
      {/* Header */}
      <div className="mb-2">
        <p className="text-muted-foreground text-sm">Portfolio</p>
        <h1 className="text-2xl font-semibold text-foreground">Holdings</h1>
      </div>

      {/* Filter Bar */}
      <div className="flex gap-2 p-1 bg-secondary rounded-xl">
        {filters.map((f) => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key)}
            className={`flex-1 py-2 px-3 text-sm font-medium rounded-lg transition-colors ${
              filter === f.key ? "bg-card text-foreground shadow-sm" : "text-muted-foreground"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Asset List */}
      <div className="space-y-3">
        {filteredAssets.map((asset) => (
          <Card
            key={asset.id}
            className="p-4 rounded-xl border-0 shadow-sm cursor-pointer"
            onClick={() => setExpandedId(expandedId === asset.id ? null : asset.id)}
          >
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-medium text-foreground">{asset.name}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded text-accent-foreground ${marketColors[asset.market]}`}
                  >
                    {asset.market}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground">{asset.symbol}</p>
              </div>
              <div className="text-right space-y-1">
                <p className="font-semibold tabular-nums">
                  {asset.currency === "CNY" ? "¥" : asset.currency === "USD" ? "$" : "HK$"}
                  {asset.value.toLocaleString()}
                </p>
                <div
                  className={`flex items-center justify-end gap-1 text-xs ${
                    asset.dailyChange >= 0 ? "text-success" : "text-destructive"
                  }`}
                >
                  <span className="tabular-nums">
                    {asset.dailyChange >= 0 ? "+" : ""}
                    {asset.dailyChange.toLocaleString()}
                  </span>
                  <span className="tabular-nums">
                    ({asset.dailyChangePercent >= 0 ? "+" : ""}
                    {asset.dailyChangePercent.toFixed(2)}%)
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between mt-2 pt-2 border-t border-border">
              <span className="text-xs text-muted-foreground">
                Qty: <span className="tabular-nums">{asset.quantity.toLocaleString()}</span>
              </span>
              {expandedId === asset.id ? (
                <ChevronUp className="w-4 h-4 text-muted-foreground" />
              ) : (
                <ChevronDown className="w-4 h-4 text-muted-foreground" />
              )}
            </div>

            {/* Expanded Details */}
            {expandedId === asset.id && asset.costPrice !== undefined && (
              <div className="mt-3 pt-3 border-t border-border space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-muted-foreground">Cost Price</span>
                  <span className="tabular-nums">{asset.costPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-muted-foreground">Total P/L</span>
                  <span className={`tabular-nums ${(asset.totalPL ?? 0) >= 0 ? "text-success" : "text-destructive"}`}>
                    {(asset.totalPL ?? 0) >= 0 ? "+" : ""}
                    {(asset.totalPL ?? 0).toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-muted-foreground">Currency</span>
                  <span>{asset.currency}</span>
                </div>
              </div>
            )}
          </Card>
        ))}
      </div>
    </div>
  )
}
