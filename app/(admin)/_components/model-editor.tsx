"use client"

import { useState } from "react"
import type { Model, ModelField, FieldType } from "@/lib/types"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Plus, Trash2, Save, X } from "lucide-react"

const FIELD_TYPES: { value: FieldType; label: string }[] = [
  { value: "string", label: "رشته" },
  { value: "number", label: "عدد" },
  { value: "boolean", label: "بولین" },
  { value: "date", label: "تاریخ" },
  { value: "datetime", label: "تاریخ-زمان" },
  { value: "text", label: "متن (طولانی)" },
  { value: "email", label: "ایمیل" },
  { value: "url", label: "آدرس اینترنتی" },
  { value: "json", label: "JSON" },
  { value: "relation", label: "ارتباط" },
]

interface ModelEditorProps {
  model?: Model
  models: Model[]
  onSave: (model: Omit<Model, "id" | "createdAt" | "updatedAt">) => void
  onCancel: () => void
}

export function ModelEditor({ model, models, onSave, onCancel }: ModelEditorProps) {
  const [name, setName] = useState(model?.name || "")
  const [tableName, setTableName] = useState(model?.tableName || "")
  const [fields, setFields] = useState<ModelField[]>(
    model?.fields || [{ id: crypto.randomUUID(), name: "id", type: "string", required: true, unique: true }],
  )

  const addField = () => {
    setFields([
      ...fields,
      {
        id: crypto.randomUUID(),
        name: "",
        type: "string",
        required: false,
        unique: false,
      },
    ])
  }

  const updateField = (id: string, updates: Partial<ModelField>) => {
    setFields(fields.map((f) => (f.id === id ? { ...f, ...updates } : f)))
  }

  const removeField = (id: string) => {
    setFields(fields.filter((f) => f.id !== id))
  }

  const handleSave = () => {
    if (!name || !tableName) return
    onSave({ name, tableName, fields })
  }

  const otherModels = models.filter((m) => m.id !== model?.id)

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground text-right">{model ? "ویرایش مدل" : "ایجاد مدل"}</h1>
          <p className="text-muted-foreground mt-1 text-right">اسکیما مدل خود را تعریف کنید</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={onCancel}>
            <X className="h-4 w-4 mr-2" />
            لغو
          </Button>
          <Button onClick={handleSave} disabled={!name || !tableName}>
            <Save className="h-4 w-4 mr-2" />
            ذخیره مدل
          </Button>
        </div>
      </div>

      <div className="bg-card border border-border rounded-lg p-6 space-y-6">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="name" className="text-right">نام مدل</Label>
            <Input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="مثال: کاربر"
              className="bg-input text-right"
            />
            <p className="text-xs text-muted-foreground text-right">PascalCase توصیه می‌شود</p>
          </div>
          <div className="space-y-2">
            <Label htmlFor="tableName" className="text-right">نام جدول</Label>
            <Input
              id="tableName"
              value={tableName}
              onChange={(e) => setTableName(e.target.value)}
              placeholder="مثال: users"
              className="bg-input font-mono text-right"
            />
            <p className="text-xs text-muted-foreground text-right">نام واقعی جدول پایگاه داده</p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <Label className="text-right">فیلدها</Label>
            <Button variant="outline" size="sm" onClick={addField}>
              <Plus className="h-4 w-4 mr-2" />
              افزودن فیلد
            </Button>
          </div>

          <div className="space-y-3">
            {fields.map((field, index) => (
              <div key={field.id} className="flex items-center gap-3 p-3 bg-secondary/50 rounded-lg">
                <span className="text-xs text-muted-foreground w-6">{index + 1}</span>

                <Input
                  value={field.name}
                  onChange={(e) => updateField(field.id, { name: e.target.value })}
                  placeholder="نام فیلد"
                  className="flex-1 bg-input font-mono text-sm text-right"
                />

                <Select value={field.type} onValueChange={(value: FieldType) => updateField(field.id, { type: value })}>
                  <SelectTrigger className="w-32 bg-input">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {FIELD_TYPES.map((type) => (
                      <SelectItem key={type.value} value={type.value}>
                        {type.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                {field.type === "relation" && (
                  <Select
                    value={field.relationTo || ""}
                    onValueChange={(value) => updateField(field.id, { relationTo: value })}
                  >
                    <SelectTrigger className="w-32 bg-input">
                      <SelectValue placeholder="ارتباط با" />
                    </SelectTrigger>
                    <SelectContent>
                      {otherModels.map((m) => (
                        <SelectItem key={m.id} value={m.name}>
                          {m.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}

                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1">
                    <Switch
                      checked={field.required}
                      onCheckedChange={(checked) => updateField(field.id, { required: checked })}
                    />
                    <span className="text-xs text-muted-foreground">اجباری</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Switch
                      checked={field.unique}
                      onCheckedChange={(checked) => updateField(field.id, { unique: checked })}
                    />
                    <span className="text-xs text-muted-foreground">یکتا</span>
                  </div>
                </div>

                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => removeField(field.id)}
                  className="text-muted-foreground hover:text-destructive"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-card border border-border rounded-lg p-4">
        <p className="text-sm font-medium text-foreground mb-2 text-right">پیش‌نمایش اسکیما</p>
        <pre className="text-xs font-mono text-muted-foreground bg-secondary/50 p-3 rounded overflow-x-auto text-right">
          {`// اسکیما ${name || "مدل"}
{
  tableName: "${tableName || "نام_جدول"}",
  fields: {
${fields.map((f) => `    ${f.name}: { type: "${f.type}"${f.required ? ", required: true" : ""}${f.unique ? ", unique: true" : ""}${f.relationTo ? `, references: "${f.relationTo}"` : ""} }`).join(",\n")}
  }
}`}
        </pre>
      </div>
    </div>
  )
}