import mongoose, { Schema, Document, Model, Types } from "mongoose";

/**
 * Task Status Type
 */
export type TaskStatus = "pending" | "done" | "lost";

/**
 * Interface
 */
export interface ITask extends Document {
  userId: Types.ObjectId;
  roadmap?: Types.ObjectId;
  title: string;
  description?: string;
  status: TaskStatus;
  startedTime?: Date;
  endTime?: Date;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Schema
 */
const taskSchema: Schema<ITask> = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    roadmap: {
      type: Schema.Types.ObjectId,
      ref: "Roadmap",
      required: false,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      trim: true,
    },
    status: {
      type: String,
      enum: ["pending", "done", "lost"],
      default: "pending",
    },
    startedTime: {
      type: Date,
    },
    endTime: {
      type: Date,
    },
  },
  {
    timestamps: true, // handles createdAt + updatedAt correctly
  }
);

/**
 * Model Export
 */
const Task: Model<ITask> = mongoose.model<ITask>("Task", taskSchema);
export default Task;
