import mongoose, { Schema, Document, Model, Types } from "mongoose";

/**
 * Enum Types
 */
export type Difficulty = "e" | "m" | "h";
export type Visibility = "private" | "public";

/**
 * Interface
 */
export interface IRoadmap extends Document {
  userId: Types.ObjectId;
  prompt?: string;
  difficulty: Difficulty;
  estimatedTime?: number;
  visibility: Visibility;
  isPremium: boolean;
  aiRoadmap?: string;
  aiNodes?: number;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Schema
 */
const roadmapSchema: Schema<IRoadmap> = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    prompt: {
      type: String,
      trim: true,
    },
    difficulty: {
      type: String,
      enum: ["e", "m", "h"],
      default: "m",
    },
    estimatedTime: {
      type: Number,
      min: 0,
    },
    visibility: {
      type: String,
      enum: ["private", "public"],
      default: "private",
    },
    isPremium: {
      type: Boolean,
      default: false,
    },
    aiRoadmap: {
      type: String,
    },
    aiNodes: {
      type: Number,
      min: 0,
    },
  },
  {
    timestamps: true,
  }
);

/**
 * Model Export
 */
const Roadmap: Model<IRoadmap> = mongoose.model<IRoadmap>(
  "Roadmap",
  roadmapSchema
);

export default Roadmap;
