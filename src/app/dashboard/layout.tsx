"use client"

import { useState } from "react"
import Sidebar from "@/layout/Sidebar/Sidebar"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [collapsed, setCollapsed] = useState(false)

  return (
    <div style={{ display: "flex" }}>
      <Sidebar
        collapsed={collapsed}
        onToggle={() => setCollapsed(!collapsed)}
      />

      <main
        style={{
          marginLeft: collapsed ? "80px" : "260px",
          padding: "24px",
          width: "100%",
          transition: "margin 0.3s ease",
        }}
      >
        {children}
      </main>
    </div>
  )
}