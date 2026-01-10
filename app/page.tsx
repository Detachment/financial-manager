"use client"

import { useState } from "react"
import { BottomNav } from "@/components/bottom-nav"
import { HomePage } from "@/components/pages/home-page"
import { AssetsPage } from "@/components/pages/assets-page"
import { AnalysisPage } from "@/components/pages/analysis-page"
import { CashPage } from "@/components/pages/cash-page"
import { FxPage } from "@/components/pages/fx-page"
import { SettingsPage } from "@/components/pages/settings-page"

export default function App() {
  const [activeTab, setActiveTab] = useState("home")

  return (
    <div className="min-h-screen bg-background pb-20">
      <main>
        {activeTab === "home" && <HomePage />}
        {activeTab === "assets" && <AssetsPage />}
        {activeTab === "analysis" && <AnalysisPage />}
        {activeTab === "cash" && <CashPage />}
        {activeTab === "fx" && <FxPage />}
        {activeTab === "settings" && <SettingsPage />}
      </main>
      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  )
}
