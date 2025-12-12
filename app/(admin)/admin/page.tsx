"use client"

import { useState, useEffect, useCallback } from "react"
import { AdminSidebar } from "@/app/(admin)/_components/admin-sidebar"
import { DashboardView } from "@/app/(admin)/_components/dashboard-view"
import { ModelView } from "@/app/(admin)/_components/model-view"
import { ModelEditor } from "@/app/(admin)/_components/model-editor"
import { SettingsView } from "@/app/(admin)/_components/settings-view"
import { db } from "@/lib/store"
import type { Model, ModelRecord } from "@/lib/types"

export default function AdminPanel() {
  const [models, setModels] = useState<Model[]>([])
  const [records, setRecords] = useState<Record<string, ModelRecord[]>>({})
  const [selectedModelId, setSelectedModelId] = useState<string | null>(null)
  const [currentView, setCurrentView] = useState<"dashboard" | "models" | "settings">("dashboard")
  const [isEditing, setIsEditing] = useState(false)
  const [isCreating, setIsCreating] = useState(false)

  const loadData = useCallback(async () => {
    const loadedModels = await db.getModels()
    setModels(loadedModels)

    const recordsMap: Record<string, ModelRecord[]> = {}
    for (const model of loadedModels) {
      recordsMap[model.id] = await db.getRecords(model.id)
    }
    setRecords(recordsMap)
  }, [])

  useEffect(() => {
    loadData()
  }, [loadData])

  const selectedModel = models.find((m) => m.id === selectedModelId)
  const selectedRecords = selectedModelId ? records[selectedModelId] || [] : []

  const handleCreateModel = async (modelData: Omit<Model, "id" | "createdAt" | "updatedAt">) => {
    const newModel = await db.createModel(modelData)
    setModels([...models, newModel])
    setRecords({ ...records, [newModel.id]: [] })
    setSelectedModelId(newModel.id)
    setIsCreating(false)
    setCurrentView("models")
  }

  const handleUpdateModel = async (modelData: Omit<Model, "id" | "createdAt" | "updatedAt">) => {
    if (!selectedModelId) return
    const updated = await db.updateModel(selectedModelId, modelData)
    setModels(models.map((m) => (m.id === selectedModelId ? updated : m)))
    setIsEditing(false)
  }

  const handleDeleteModel = async () => {
    if (!selectedModelId) return
    await db.deleteModel(selectedModelId)
    setModels(models.filter((m) => m.id !== selectedModelId))
    const newRecords = { ...records }
    delete newRecords[selectedModelId]
    setRecords(newRecords)
    setSelectedModelId(null)
    setCurrentView("dashboard")
  }

  const handleCreateRecord = async (data: Omit<ModelRecord, "id">) => {
    if (!selectedModelId) return
    const newRecord = await db.createRecord(selectedModelId, data)
    setRecords({
      ...records,
      [selectedModelId]: [...(records[selectedModelId] || []), newRecord],
    })
  }

  const handleUpdateRecord = async (recordId: string, data: Partial<ModelRecord>) => {
    if (!selectedModelId) return
    const updated = await db.updateRecord(selectedModelId, recordId, data)
    setRecords({
      ...records,
      [selectedModelId]: records[selectedModelId].map((r) => (r.id === recordId ? updated : r)),
    })
  }

  const handleDeleteRecord = async (recordId: string) => {
    if (!selectedModelId) return
    await db.deleteRecord(selectedModelId, recordId)
    setRecords({
      ...records,
      [selectedModelId]: records[selectedModelId].filter((r) => r.id !== recordId),
    })
  }

  const recordCounts = Object.fromEntries(Object.entries(records).map(([id, recs]) => [id, recs.length]))

  return (
    <div className="flex h-screen bg-background mt-50 mb-20">
      <AdminSidebar
        models={models}
        selectedModelId={selectedModelId}
        onSelectModel={setSelectedModelId}
        onAddModel={() => {
          setIsCreating(true)
          setIsEditing(false)
          setCurrentView("models")
        }}
        currentView={currentView}
        onViewChange={setCurrentView}
      />

      <main className="flex-1 overflow-y-auto">
        {isCreating ? (
          <ModelEditor models={models} onSave={handleCreateModel} onCancel={() => setIsCreating(false)} />
        ) : isEditing && selectedModel ? (
          <ModelEditor
            model={selectedModel}
            models={models}
            onSave={handleUpdateModel}
            onCancel={() => setIsEditing(false)}
          />
        ) : currentView === "dashboard" ? (
          <DashboardView models={models} recordCounts={recordCounts} />
        ) : currentView === "settings" ? (
          <SettingsView />
        ) : selectedModel ? (
          <ModelView
            model={selectedModel}
            records={selectedRecords}
            onEditModel={() => setIsEditing(true)}
            onDeleteModel={handleDeleteModel}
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
