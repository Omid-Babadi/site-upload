"use client"

import type { Model } from "@/lib/types"
import { Database, Table, FileText, Activity } from "lucide-react"

interface DashboardViewProps {
  models: Model[]
  recordCounts: Record<string, number>
}

export function DashboardView({ models, recordCounts }: DashboardViewProps) {
  const totalRecords = Object.values(recordCounts).reduce((a, b) => a + b, 0)
  const totalFields = models.reduce((a, m) => a + m.fields.length, 0)

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground text-right">داشبورد</h1>
        <p className="text-muted-foreground mt-1 text-right">نمای کلی از مدل‌های داده شما</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-md bg-primary/10">
              <Database className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">کل مدل‌ها</p>
              <p className="text-2xl font-bold text-foreground">{models.length}</p>
            </div>
          </div>
        </div>

        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-md bg-primary/10">
              <FileText className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">کل رکوردها</p>
              <p className="text-2xl font-bold text-foreground">{totalRecords}</p>
            </div>
          </div>
        </div>

        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-md bg-primary/10">
              <Table className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">کل فیلدها</p>
              <p className="text-2xl font-bold text-foreground">{totalFields}</p>
            </div>
          </div>
        </div>

        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-md bg-primary/10">
              <Activity className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">وضعیت</p>
              <p className="text-sm font-medium text-primary text-right">● متصل</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-card border border-border rounded-lg">
        <div className="p-4 border-b border-border">
          <h2 className="font-semibold text-foreground text-right">نمای کلی مدل‌ها</h2>
        </div>
        <div className="divide-y divide-border">
          {models.map((model) => (
            <div key={model.id} className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-md bg-secondary">
                  <Table className="h-4 w-4 text-foreground" />
                </div>
                <div>
                  <p className="font-medium text-foreground text-right">{model.name}</p>
                  <p className="text-sm text-muted-foreground font-mono text-right">{model.tableName}</p>
                </div>
              </div>
              <div className="flex items-center gap-6 text-sm">
                <div className="text-left">
                  <p className="text-muted-foreground">فیلدها</p>
                  <p className="font-medium text-foreground">{model.fields.length}</p>
                </div>
                <div className="text-left">
                  <p className="text-muted-foreground">رکوردها</p>
                  <p className="font-medium text-foreground">{recordCounts[model.id] || 0}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}