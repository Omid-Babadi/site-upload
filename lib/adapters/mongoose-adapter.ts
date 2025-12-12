import mongoose, { Document, Model as MongooseModel } from "mongoose"
import { ORMAdapter, Model, ModelRecord } from "@/lib/types"
import UserModel from "@/models/User" // Your existing User model
import { Connection } from "@/lib/db/connection"

// Mongoose Schema Registry
const schemaRegistry = new Map<string, MongooseModel<any>>()

export class MongooseAdapter implements ORMAdapter {
  constructor() {
    // Ensure connection is established
    Connection().catch(console.error)
  }

  // Helper to convert Mongoose document to Model
  private docToModel(doc: any): Model {
    return {
      id: doc._id.toString(),
      name: doc.name,
      tableName: doc.tableName,
      fields: doc.fields || [],
      createdAt: doc.createdAt,
      updatedAt: doc.updatedAt
    }
  }

  // Helper to convert Mongoose document to ModelRecord
  private docToRecord(doc: any): ModelRecord {
    const record: ModelRecord = { id: doc._id.toString() }
    Object.keys(doc.toObject()).forEach(key => {
      if (key !== '_id' && key !== '__v') {
        const value = doc[key]
        record[key] = value instanceof Date ? value.toISOString() : value
      }
    })
    return record
  }

  // Model operations
  async getModels(): Promise<Model[]> {
    // For now, we'll return a static list or fetch from a models collection
    // You can create a Models collection to store dynamic models
    return [
      {
        id: "users",
        name: "User",
        tableName: "users",
        fields: [
          { id: "1", name: "name", type: "string", required: false, unique: false },
          { id: "2", name: "lastName", type: "string", required: false, unique: false },
          { id: "3", name: "userName", type: "string", required: true, unique: true },
          { id: "4", name: "email", type: "email", required: true, unique: true },
          { id: "5", name: "phoneNumber", type: "number", required: false, unique: false },
          { id: "6", name: "role", type: "string", required: true, unique: false },
          { id: "7", name: "isPremium", type: "boolean", required: true, unique: false },
          { id: "8", name: "premium_until", type: "datetime", required: false, unique: false },
          { id: "9", name: "createdAt", type: "datetime", required: false, unique: false },
          { id: "10", name: "updatedAt", type: "datetime", required: false, unique: false }
        ],
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ]
  }

  async createModel(model: Omit<Model, "id" | "createdAt" | "updatedAt">): Promise<Model> {
    // Implement dynamic model creation
    throw new Error("Dynamic model creation not implemented")
  }

  async updateModel(id: string, model: Partial<Model>): Promise<Model> {
    throw new Error("Dynamic model update not implemented")
  }

  async deleteModel(id: string): Promise<void> {
    throw new Error("Dynamic model deletion not implemented")
  }

  // User-specific operations
  async getUsers(): Promise<any[]> {
    const users = await UserModel.find({}).lean()
    return users.map(user => ({
      ...user,
      id: user._id.toString(),
      _id: user._id.toString()
    }))
  }

  async createUser(data: any): Promise<any> {
    const user = new UserModel(data)
    await user.save()
    return {
      ...user.toObject(),
      id: user._id.toString(),
      _id: user._id.toString()
    }
  }

  async updateUser(id: string, data: any): Promise<any> {
    const user = await UserModel.findByIdAndUpdate(
      id,
      data,
      { new: true }
    )
    if (!user) throw new Error("User not found")
    return {
      ...user.toObject(),
      id: user._id.toString(),
      _id: user._id.toString()
    }
  }

  async deleteUser(id: string): Promise<void> {
    await UserModel.findByIdAndDelete(id)
  }

  // Record operations for dynamic models
  async getRecords(modelId: string): Promise<ModelRecord[]> {
    if (modelId === "users") {
      const users = await this.getUsers()
      return users.map(user => ({
        id: user._id,
        name: user.name,
        lastName: user.lastName,
        userName: user.userName,
        email: user.email,
        phoneNumber: user.phoneNumber,
        role: user.role,
        isPremium: user.isPremium,
        premium_until: user.premium_until,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt
      }))
    }
    
    // For other dynamic models
    throw new Error(`Model ${modelId} not found`)
  }

  async createRecord(modelId: string, data: Omit<ModelRecord, "id">): Promise<ModelRecord> {
    if (modelId === "users") {
      const user = await this.createUser(data)
      return {
        id: user._id,
        ...data
      }
    }
    throw new Error(`Model ${modelId} not found`)
  }

  async updateRecord(modelId: string, recordId: string, data: Partial<ModelRecord>): Promise<ModelRecord> {
    if (modelId === "users") {
      const user = await this.updateUser(recordId, data)
      return {
        id: user._id,
        ...data
      } as ModelRecord
    }
    throw new Error(`Model ${modelId} not found`)
  }

  async deleteRecord(modelId: string, recordId: string): Promise<void> {
    if (modelId === "users") {
      await this.deleteUser(recordId)
      return
    }
    throw new Error(`Model ${modelId} not found`)
  }
}