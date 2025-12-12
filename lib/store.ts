// In-memory store - Replace this with your ORM implementation
import type { Model, ModelRecord, ORMAdapter } from "./types"

// Sample data for demonstration with more users
const initialModels: Model[] = [
  {
    id: "1",
    name: "User",
    tableName: "users",
    fields: [
      { id: "1", name: "id", type: "string", required: true, unique: true },
      { id: "2", name: "email", type: "email", required: true, unique: true },
      { id: "3", name: "name", type: "string", required: true, unique: false },
      { id: "4", name: "role", type: "string", required: true, unique: false },
      { id: "5", name: "active", type: "boolean", required: true, unique: false },
      { id: "6", name: "createdAt", type: "datetime", required: true, unique: false },
    ],
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: "2",
    name: "Post",
    tableName: "posts",
    fields: [
      { id: "1", name: "id", type: "string", required: true, unique: true },
      { id: "2", name: "title", type: "string", required: true, unique: false },
      { id: "3", name: "content", type: "text", required: false, unique: false },
      { id: "4", name: "published", type: "boolean", required: true, unique: false, defaultValue: "false" },
      { id: "5", name: "authorId", type: "relation", required: true, unique: false, relationTo: "User" },
    ],
    createdAt: new Date(),
    updatedAt: new Date(),
  },
]

const initialRecords: Record<string, ModelRecord[]> = {
  "1": [
    {
      id: "1",
      email: "john@example.com",
      name: "John Doe",
      role: "Admin",
      active: true,
      createdAt: "2024-01-15T10:30:00Z",
    },
    {
      id: "2",
      email: "jane@example.com",
      name: "Jane Smith",
      role: "Editor",
      active: true,
      createdAt: "2024-02-20T14:45:00Z",
    },
    {
      id: "3",
      email: "bob@example.com",
      name: "Bob Wilson",
      role: "Viewer",
      active: false,
      createdAt: "2024-03-10T09:15:00Z",
    },
    {
      id: "4",
      email: "alice@example.com",
      name: "Alice Brown",
      role: "Editor",
      active: true,
      createdAt: "2024-03-25T16:20:00Z",
    },
    {
      id: "5",
      email: "charlie@example.com",
      name: "Charlie Davis",
      role: "Admin",
      active: true,
      createdAt: "2024-04-05T11:00:00Z",
    },
    {
      id: "6",
      email: "diana@example.com",
      name: "Diana Miller",
      role: "Viewer",
      active: true,
      createdAt: "2024-04-18T13:30:00Z",
    },
    {
      id: "7",
      email: "edward@example.com",
      name: "Edward Garcia",
      role: "Editor",
      active: false,
      createdAt: "2024-05-02T08:45:00Z",
    },
    {
      id: "8",
      email: "fiona@example.com",
      name: "Fiona Martinez",
      role: "Viewer",
      active: true,
      createdAt: "2024-05-15T15:10:00Z",
    },
    {
      id: "9",
      email: "george@example.com",
      name: "George Lee",
      role: "Admin",
      active: true,
      createdAt: "2024-06-01T10:00:00Z",
    },
    {
      id: "10",
      email: "hannah@example.com",
      name: "Hannah Taylor",
      role: "Editor",
      active: true,
      createdAt: "2024-06-20T12:30:00Z",
    },
    {
      id: "11",
      email: "ivan@example.com",
      name: "Ivan Chen",
      role: "Viewer",
      active: false,
      createdAt: "2024-07-08T09:45:00Z",
    },
    {
      id: "12",
      email: "julia@example.com",
      name: "Julia Anderson",
      role: "Editor",
      active: true,
      createdAt: "2024-07-22T14:15:00Z",
    },
  ],
  "2": [
    {
      id: "1",
      title: "Getting Started with React",
      content: "Learn the basics of React development...",
      published: true,
      authorId: "1",
    },
    {
      id: "2",
      title: "Advanced TypeScript Patterns",
      content: "Explore advanced TypeScript features...",
      published: true,
      authorId: "2",
    },
    { id: "3", title: "Draft: Next.js 14 Features", content: "Work in progress...", published: false, authorId: "1" },
    {
      id: "4",
      title: "Building Scalable APIs",
      content: "Best practices for API design...",
      published: true,
      authorId: "5",
    },
    {
      id: "5",
      title: "CSS Grid Mastery",
      content: "Complete guide to CSS Grid layout...",
      published: true,
      authorId: "4",
    },
  ],
}

// In-memory implementation of ORMAdapter
class InMemoryAdapter implements ORMAdapter {
  private models: Model[] = [...initialModels]
  private records: Record<string, ModelRecord[]> = JSON.parse(JSON.stringify(initialRecords))

  async createModel(model: Omit<Model, "id" | "createdAt" | "updatedAt">): Promise<Model> {
    const newModel: Model = {
      ...model,
      id: crypto.randomUUID(),
      createdAt: new Date(),
      updatedAt: new Date(),
    }
    this.models.push(newModel)
    this.records[newModel.id] = []
    return newModel
  }

  async updateModel(id: string, updates: Partial<Model>): Promise<Model> {
    const index = this.models.findIndex((m) => m.id === id)
    if (index === -1) throw new Error("Model not found")
    this.models[index] = { ...this.models[index], ...updates, updatedAt: new Date() }
    return this.models[index]
  }

  async deleteModel(id: string): Promise<void> {
    this.models = this.models.filter((m) => m.id !== id)
    delete this.records[id]
  }

  async getModels(): Promise<Model[]> {
    return this.models
  }

  async createRecord(modelId: string, data: Omit<ModelRecord, "id">): Promise<ModelRecord> {
    const record: ModelRecord = { ...data, id: crypto.randomUUID() }
    if (!this.records[modelId]) this.records[modelId] = []
    this.records[modelId].push(record)
    return record
  }

  async updateRecord(modelId: string, recordId: string, data: Partial<ModelRecord>): Promise<ModelRecord> {
    const records = this.records[modelId] || []
    const index = records.findIndex((r) => r.id === recordId)
    if (index === -1) throw new Error("Record not found")
    records[index] = { ...records[index], ...data }
    return records[index]
  }

  async deleteRecord(modelId: string, recordId: string): Promise<void> {
    this.records[modelId] = (this.records[modelId] || []).filter((r) => r.id !== recordId)
  }

  async getRecords(modelId: string): Promise<ModelRecord[]> {
    return this.records[modelId] || []
  }

  async getRecord(modelId: string, recordId: string): Promise<ModelRecord | null> {
    return (this.records[modelId] || []).find((r) => r.id === recordId) || null
  }
}

// Export singleton instance - Replace with your actual ORM adapter
export const db = new InMemoryAdapter()
