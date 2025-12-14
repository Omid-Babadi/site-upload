
<<<<<<< HEAD
import { useState, useEffect, useCallback } from "react"
import { AdminSidebar } from "@/app/(admin)/_components/admin-sidebar"
import { DashboardView } from "@/app/(admin)/_components/dashboard-view"
import { ModelView } from "@/app/(admin)/_components/model-view"
import { SettingsView } from "@/app/(admin)/_components/settings-view"
import type { Model, ModelRecord } from "@/lib/types"

export default function AdminPanel() {
  const [models, setModels] = useState<Model[]>([])
  const [records, setRecords] = useState<Record<string, ModelRecord[]>>({})
  const [selectedModelId, setSelectedModelId] = useState<string | null>(null)
  const [currentView, setCurrentView] = useState<"dashboard" | "models" | "settings">("dashboard")

  const loadData = useCallback(async () => {
    try {
      const modelsRes = await fetch("/api/admin/models")
      const loadedModels = await modelsRes.json()
      setModels(loadedModels)

      const recordsMap: Record<string, ModelRecord[]> = {}
      for (const model of loadedModels) {
        const recordsRes = await fetch(`/api/admin/models/${model.id}/records`)
        recordsMap[model.id] = await recordsRes.json()
      }
      setRecords(recordsMap)
    } catch (error) {
      console.error("Failed to load data:", error)
    }
  }, [])

  useEffect(() => {
    loadData()
  }, [loadData])

  const selectedModel = models.find((m) => m.id === selectedModelId)
  const selectedRecords = selectedModelId ? records[selectedModelId] || [] : []

  const handleCreateRecord = async (data: Omit<ModelRecord, "id">) => {
    if (!selectedModelId) return
    try {
      const res = await fetch(`/api/admin/models/${selectedModelId}/records`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })
      const newRecord = await res.json()
      setRecords({
        ...records,
        [selectedModelId]: [...(records[selectedModelId] || []), newRecord],
      })
    } catch (error) {
      console.error("Failed to create record:", error)
    }
  }

  const handleUpdateRecord = async (recordId: string, data: Partial<ModelRecord>) => {
    if (!selectedModelId) return
    try {
      const res = await fetch(`/api/admin/models/${selectedModelId}/records/${recordId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })
      const updated = await res.json()
      setRecords({
        ...records,
        [selectedModelId]: records[selectedModelId].map((r) => (r.id === recordId ? updated : r)),
      })
    } catch (error) {
      console.error("Failed to update record:", error)
    }
  }

  const handleDeleteRecord = async (recordId: string) => {
    if (!selectedModelId) return
    try {
      await fetch(`/api/admin/models/${selectedModelId}/records/${recordId}`, {
        method: "DELETE",
      })
      setRecords({
        ...records,
        [selectedModelId]: records[selectedModelId].filter((r) => r.id !== recordId),
      })
    } catch (error) {
      console.error("Failed to delete record:", error)
    }
  }

  const recordCounts = Object.fromEntries(Object.entries(records).map(([id, recs]) => [id, recs.length]))

  return (
    <div className="flex h-screen bg-background mt-50 mb-20">
      <AdminSidebar
        models={models}
        selectedModelId={selectedModelId}
        onSelectModel={(modelId) => {
          setSelectedModelId(modelId)
          setCurrentView("models")
        }}
        onAddModel={() => {
          // This functionality is removed for now
        }}
        currentView={currentView}
        onViewChange={setCurrentView}
      />

      <main className="flex-1 overflow-y-auto">
        {currentView === "dashboard" ? (
          <DashboardView models={models} recordCounts={recordCounts} />
        ) : currentView === "settings" ? (
          <SettingsView />
        ) : selectedModel ? (
          <ModelView
            model={selectedModel}
            records={selectedRecords}
            onEditModel={() => {
              // This functionality is removed for now
            }}
            onDeleteModel={() => {
              // This functionality is removed for now
            }}
            onCreateRecord={handleCreateRecord}
            onUpdateRecord={handleUpdateRecord}
            onDeleteRecord={handleDeleteRecord}
          />
        ) : (
          <DashboardView models={models} recordCounts={recordCounts} />
        )}
      </main>
    </div>
  )
}
=======
>>>>>>> 0803ac10d5eec9b2fc6aa18a88b9e26023e841c3
