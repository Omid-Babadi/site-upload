"use client"

import { cn } from "@/lib/utils"
import { Database, Plus, Settings, Table, LayoutDashboard } from "lucide-react"
import type { Model } from "@/lib/types"

interface AdminSidebarProps {
  models: Model[]
  selectedModelId: string | null
  onSelectModel: (id: string | null) => void
  onAddModel: () => void
  currentView: "dashboard" | "models" | "settings"
  onViewChange: (view: "dashboard" | "models" | "settings") => void
}

export function AdminSidebar({
  models,
  selectedModelId,
  onSelectModel,
  onAddModel,
  currentView,
  onViewChange,
}: AdminSidebarProps) {
  return (
    <aside className="w-64 border-r border-border bg-sidebar flex flex-col h-screen">
      <div className="p-4 border-b border-border">
        <div className="flex items-center gap-2">
          <Database className="h-6 w-6 text-primary" />
          <span className="font-semibold text-lg text-sidebar-foreground">پنل مدیریت</span>
        </div>
      </div>

      <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
        <button
          onClick={() => onViewChange("dashboard")}
          className={cn(
            "w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors",
            currentView === "dashboard"
              ? "bg-sidebar-accent text-primary"
              : "text-sidebar-foreground hover:bg-sidebar-accent/50",
          )}
        >
          <LayoutDashboard className="h-4 w-4" />
          داشبورد
        </button>

        <div className="pt-4">
          <div className="flex items-center justify-between px-3 py-2">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">مدل‌ها</span>
            <button
              onClick={onAddModel}
              className="p-1 rounded hover:bg-sidebar-accent text-muted-foreground hover:text-primary transition-colors"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>

          <div className="space-y-1">
            {models.map((model) => (
              <button
                key={model.id}
                onClick={() => {
                  onSelectModel(model.id)
                  onViewChange("models")
                }}
                className={cn(
                  "w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors",
                  selectedModelId === model.id && currentView === "models"
                    ? "bg-sidebar-accent text-primary"
                    : "text-sidebar-foreground hover:bg-sidebar-accent/50",
                )}
              >
                <Table className="h-4 w-4" />
                {model.name}
                <span className="ml-auto text-xs text-muted-foreground">{model.fields.length}</span>
              </button>
            ))}
          </div>
        </div>
      </nav>

      <div className="p-3 border-t border-border">
        <button
          onClick={() => onViewChange("settings")}
          className={cn(
            "w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors",
            currentView === "settings"
              ? "bg-sidebar-accent text-primary"
              : "text-sidebar-foreground hover:bg-sidebar-accent/50",
          )}
        >
          <Settings className="h-4 w-4" />
          تنظیمات
        </button>
      </div>
    </aside>
  )
}