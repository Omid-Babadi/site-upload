"use client"

import { useState, useMemo } from "react"
import type { Model, ModelRecord } from "@/lib/types"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Trash2,
  Plus,
  Pencil,
  Settings2,
  Search,
  Filter,
  ChevronLeft,
  ChevronRight,
  X,
  AlertTriangle,
} from "lucide-react"

interface ModelViewProps {
  model: Model
  records: ModelRecord[]
  onEditModel: () => void
  onDeleteModel: () => void
  onCreateRecord: (data: Omit<ModelRecord, "id">) => void
  onUpdateRecord: (id: string, data: Partial<ModelRecord>) => void
  onDeleteRecord: (id: string) => void
}

export function ModelView({
  model,
  records,
  onEditModel,
  onDeleteModel,
  onCreateRecord,
  onUpdateRecord,
  onDeleteRecord,
}: ModelViewProps) {
  const [showAddRecord, setShowAddRecord] = useState(false)
  const [editingRecord, setEditingRecord] = useState<ModelRecord | null>(null)
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null)
  const [formData, setFormData] = useState<Record<string, unknown>>({})

  // حالت جستجو و فیلتر
  const [searchQuery, setSearchQuery] = useState("")
  const [filterField, setFilterField] = useState<string>("all")
  const [filterValue, setFilterValue] = useState("")
  const [showFilters, setShowFilters] = useState(false)

  // حالت صفحه‌بندی
  const [currentPage, setCurrentPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)

  // فیلتر و جستجوی رکوردها
  const filteredRecords = useMemo(() => {
    let result = [...records]

    // اعمال جستجو در همه فیلدها
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      result = result.filter((record) =>
        model.fields.some((field) => {
          const value = record[field.name]
          if (value === null || value === undefined) return false
          return String(value).toLowerCase().includes(query)
        }),
      )
    }

    // اعمال فیلتر خاص فیلد
    if (filterField !== "all" && filterValue) {
      result = result.filter((record) => {
        const value = record[filterField]
        if (value === null || value === undefined) return false
        return String(value).toLowerCase().includes(filterValue.toLowerCase())
      })
    }

    return result
  }, [records, searchQuery, filterField, filterValue, model.fields])

  // صفحه‌بندی رکوردها
  const paginatedRecords = useMemo(() => {
    const start = (currentPage - 1) * pageSize
    return filteredRecords.slice(start, start + pageSize)
  }, [filteredRecords, currentPage, pageSize])

  const totalPages = Math.ceil(filteredRecords.length / pageSize)

  const openAddDialog = () => {
    setFormData({})
    setShowAddRecord(true)
  }

  const openEditDialog = (record: ModelRecord) => {
    setFormData({ ...record })
    setEditingRecord(record)
  }

  const handleSaveRecord = () => {
    if (editingRecord) {
      onUpdateRecord(editingRecord.id, formData)
      setEditingRecord(null)
    } else {
      onCreateRecord(formData)
      setShowAddRecord(false)
    }
    setFormData({})
  }

  const handleDeleteRecord = (id: string) => {
    onDeleteRecord(id)
    setDeleteConfirm(null)
  }

  const clearFilters = () => {
    setSearchQuery("")
    setFilterField("all")
    setFilterValue("")
    setCurrentPage(1)
  }

  const renderFieldInput = (fieldName: string, fieldType: string) => {
    const value = formData[fieldName]

    if (fieldType === "boolean") {
      return (
        <Switch
          checked={Boolean(value)}
          onCheckedChange={(checked) => setFormData({ ...formData, [fieldName]: checked })}
        />
      )
    }

    return (
      <Input
        type={
          fieldType === "number"
            ? "number"
            : fieldType === "date" || fieldType === "datetime"
              ? "datetime-local"
              : fieldType === "email"
                ? "email"
                : "text"
        }
        value={String(value || "")}
        onChange={(e) =>
          setFormData({
            ...formData,
            [fieldName]: fieldType === "number" ? Number(e.target.value) : e.target.value,
          })
        }
        className="bg-background border-border text-right"
        placeholder={`${fieldName} را وارد کنید...`}
      />
    )
  }

  const formatCellValue = (value: unknown, type: string) => {
    if (value === null || value === undefined) return <span className="text-muted-foreground">-</span>
    if (type === "boolean") {
      return value ? (
        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary">
          بله
        </span>
      ) : (
        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-muted text-muted-foreground">
          خیر
        </span>
      )
    }
    if (type === "datetime" || type === "date") {
      return new Date(String(value)).toLocaleString('fa-IR')
    }
    if (type === "email") {
      return <span className="text-primary">{String(value)}</span>
    }
    if (typeof value === "object") return JSON.stringify(value)
    return String(value)
  }

  return (
    <div className="p-6 space-y-6">
      {/* هدر */}
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-semibold text-foreground text-right">{model.name}</h1>
            <span className="px-2 py-1 text-xs font-mono bg-muted text-muted-foreground rounded">
              {model.tableName}
            </span>
          </div>
          <p className="text-muted-foreground mt-1 text-right">
            {model.fields.length} فیلد · {records.length} رکورد کل
            {filteredRecords.length !== records.length && (
              <span className="text-primary"> · {filteredRecords.length} فیلتر شده</span>
            )}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={onEditModel} className="border-border bg-transparent">
            <Settings2 className="h-4 w-4 mr-2" />
            ویرایش اسکیما
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="text-destructive hover:text-destructive hover:bg-destructive/10 border-border bg-transparent"
            onClick={onDeleteModel}
          >
            <Trash2 className="h-4 w-4 mr-2" />
            حذف مدل
          </Button>
          <Button size="sm" onClick={openAddDialog} className="bg-primary hover:bg-primary/90">
            <Plus className="h-4 w-4 mr-2" />
            افزودن {model.name}
          </Button>
        </div>
      </div>

      {/* نوار جستجو و فیلتر */}
      <div className="flex items-center gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder={`جستجوی ${model.name}...`}
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value)
              setCurrentPage(1)
            }}
            className="pr-10 bg-background border-border text-right"
          />
        </div>

        <Button
          variant={showFilters ? "secondary" : "outline"}
          size="sm"
          onClick={() => setShowFilters(!showFilters)}
          className="border-border"
        >
          <Filter className="h-4 w-4 mr-2" />
          فیلترها
          {(filterField !== "all" || filterValue) && <span className="ml-2 h-2 w-2 rounded-full bg-primary" />}
        </Button>

        {(searchQuery || filterField !== "all" || filterValue) && (
          <Button variant="ghost" size="sm" onClick={clearFilters} className="text-muted-foreground">
            <X className="h-4 w-4 mr-1" />
            پاک کردن
          </Button>
        )}

        <div className="mr-auto flex items-center gap-2">
          <span className="text-sm text-muted-foreground">نمایش</span>
          <Select
            value={String(pageSize)}
            onValueChange={(v) => {
              setPageSize(Number(v))
              setCurrentPage(1)
            }}
          >
            <SelectTrigger className="w-20 h-9 border-border">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="5">۵</SelectItem>
              <SelectItem value="10">۱۰</SelectItem>
              <SelectItem value="25">۲۵</SelectItem>
              <SelectItem value="50">۵۰</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* پنل فیلتر */}
      {showFilters && (
        <div className="flex items-center gap-3 p-4 bg-muted/50 rounded-lg border border-border">
          <span className="text-sm font-medium text-foreground">فیلتر بر اساس:</span>
          <Select value={filterField} onValueChange={setFilterField}>
            <SelectTrigger className="w-40 border-border bg-background">
              <SelectValue placeholder="انتخاب فیلد" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">همه فیلدها</SelectItem>
              {model.fields.map((field) => (
                <SelectItem key={field.id} value={field.name}>
                  {field.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {filterField !== "all" && (
            <Input
              placeholder="مقدار فیلتر..."
              value={filterValue}
              onChange={(e) => {
                setFilterValue(e.target.value)
                setCurrentPage(1)
              }}
              className="w-48 bg-background border-border text-right"
            />
          )}
        </div>
      )}

      {/* جدول داده */}
      <div className="bg-card border border-border rounded-lg overflow-hidden shadow-sm">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/50 hover:bg-muted/50">
              <TableHead className="w-28 text-foreground">عملیات</TableHead>
              {model.fields.map((field) => (
                <TableHead key={field.id} className="font-medium text-foreground">
                  <div className="flex items-center gap-1">
                    {field.name}
                    {field.required && <span className="text-primary">*</span>}
                    {field.unique && <span className="text-xs text-muted-foreground">(یکتا)</span>}
                  </div>
                  <span className="text-xs text-muted-foreground font-normal">{field.type}</span>
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {paginatedRecords.length === 0 ? (
              <TableRow>
                <TableCell colSpan={model.fields.length + 1} className="text-center py-12">
                  <div className="flex flex-col items-center gap-2">
                    <div className="h-12 w-12 rounded-full bg-muted flex items-center justify-center">
                      <Search className="h-6 w-6 text-muted-foreground" />
                    </div>
                    <p className="text-muted-foreground">
                      {searchQuery || filterValue
                        ? "هیچ رکوردی با معیارهای جستجوی شما مطابقت ندارد"
                        : `هنوز ${model.name} وجود ندارد`}
                    </p>
                    {!searchQuery && !filterValue && (
                      <Button size="sm" variant="outline" onClick={openAddDialog} className="mt-2 bg-transparent">
                        <Plus className="h-4 w-4 mr-2" />
                        اولین {model.name} خود را اضافه کنید
                      </Button>
                    )}
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              paginatedRecords.map((record) => (
                <TableRow key={record.id} className="hover:bg-muted/30">
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => openEditDialog(record)}
                        className="h-8 w-8 text-muted-foreground hover:text-foreground"
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setDeleteConfirm(record.id)}
                        className="h-8 w-8 text-muted-foreground hover:text-destructive"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                  {model.fields.map((field) => (
                    <TableCell key={field.id} className="font-mono text-sm">
                      {formatCellValue(record[field.name], field.type)}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {/* صفحه‌بندی */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            نمایش {(currentPage - 1) * pageSize + 1} تا {Math.min(currentPage * pageSize, filteredRecords.length)} از{" "}
            {filteredRecords.length} نتیجه
          </p>
          <div className="flex items-center gap-1">
            <Button
              variant="outline"
              size="icon"
              className="h-8 w-8 border-border bg-transparent"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(currentPage - 1)}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
              let pageNum: number
              if (totalPages <= 5) {
                pageNum = i + 1
              } else if (currentPage <= 3) {
                pageNum = i + 1
              } else if (currentPage >= totalPages - 2) {
                pageNum = totalPages - 4 + i
              } else {
                pageNum = currentPage - 2 + i
              }
              return (
                <Button
                  key={pageNum}
                  variant={currentPage === pageNum ? "default" : "outline"}
                  size="icon"
                  className={`h-8 w-8 ${currentPage === pageNum ? "bg-primary" : "border-border"}`}
                  onClick={() => setCurrentPage(pageNum)}
                >
                  {pageNum}
                </Button>
              )
            })}
            <Button
              variant="outline"
              size="icon"
              className="h-8 w-8 border-border bg-transparent"
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(currentPage + 1)}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}

      {/* دیالوگ افزودن/ویرایش رکورد */}
      <Dialog
        open={showAddRecord || !!editingRecord}
        onOpenChange={(open) => {
          if (!open) {
            setShowAddRecord(false)
            setEditingRecord(null)
            setFormData({})
          }
        }}
      >
        <DialogContent className="bg-background border-border max-w-lg">
          <DialogHeader>
            <DialogTitle className="text-foreground text-right">
              {editingRecord ? `ویرایش ${model.name}` : `افزودن ${model.name} جدید`}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4 max-h-[60vh] overflow-y-auto">
            {model.fields
              .filter((f) => f.name !== "id")
              .map((field) => (
                <div key={field.id} className="space-y-2">
                  <Label className="flex items-center gap-1 text-foreground text-right">
                    {field.name}
                    {field.required && <span className="text-primary">*</span>}
                    <span className="text-xs text-muted-foreground mr-2">({field.type})</span>
                  </Label>
                  {renderFieldInput(field.name, field.type)}
                </div>
              ))}
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                setShowAddRecord(false)
                setEditingRecord(null)
                setFormData({})
              }}
              className="border-border"
            >
              لغو
            </Button>
            <Button onClick={handleSaveRecord} className="bg-primary hover:bg-primary/90">
              {editingRecord ? "ذخیره تغییرات" : `ایجاد ${model.name}`}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* دیالوگ تأیید حذف */}
      <Dialog open={!!deleteConfirm} onOpenChange={(open) => !open && setDeleteConfirm(null)}>
        <DialogContent className="bg-background border-border max-w-sm">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-foreground">
              <AlertTriangle className="h-5 w-5 text-destructive" />
              حذف رکورد
            </DialogTitle>
          </DialogHeader>
          <p className="text-muted-foreground text-right">
            آیا مطمئن هستید که می‌خواهید این رکورد را حذف کنید؟ این عمل قابل برگشت نیست.
          </p>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteConfirm(null)} className="border-border">
              لغو
            </Button>
            <Button variant="destructive" onClick={() => deleteConfirm && handleDeleteRecord(deleteConfirm)}>
              حذف
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}