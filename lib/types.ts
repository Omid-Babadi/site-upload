// ORM-ready type definitions - easily adaptable to Prisma, Drizzle, TypeORM, etc.

export type FieldType =
  | "string"
  | "number"
  | "boolean"
  | "date"
  | "datetime"
  | "text"
  | "email"
  | "url"
  | "json"
  | "relation"

export interface ModelField {
  id: string
  name: string
  type: FieldType
  required: boolean
  unique: boolean
  defaultValue?: string
  relationTo?: string // For relation fields - references another model
}

export interface Model {
  id: string
  name: string
  tableName: string // The actual database table name
  fields: ModelField[]
  createdAt: Date
  updatedAt: Date
}

export interface ModelRecord {
  id: string
  [key: string]: unknown
}

// ORM adapter interface - implement this to connect your database
export interface ORMAdapter {
  // Model operations
  createModel: (model: Omit<Model, "id" | "createdAt" | "updatedAt">) => Promise<Model>
  updateModel: (id: string, model: Partial<Model>) => Promise<Model>
  deleteModel: (id: string) => Promise<void>
  getModels: () => Promise<Model[]>

  // Record operations (CRUD)
  createRecord: (modelId: string, data: Omit<ModelRecord, "id">) => Promise<ModelRecord>
  updateRecord: (modelId: string, recordId: string, data: Partial<ModelRecord>) => Promise<ModelRecord>
  deleteRecord: (modelId: string, recordId: string) => Promise<void>
  getRecords: (modelId: string) => Promise<ModelRecord[]>
  getRecord: (modelId: string, recordId: string) => Promise<ModelRecord | null>
}
