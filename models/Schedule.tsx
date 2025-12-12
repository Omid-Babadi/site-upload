import mongoose, { Schema, Document, Model, Types } from "mongoose";

/**
 * Interface
 */
export interface ISchedule extends Document {
  userId: Types.ObjectId;
  roadmap?: Types.ObjectId;
  startDate: Date;
  endDate: Date;
  totalHours: number;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Schema
 */
const scheduleSchema: Schema<ISchedule> = new Schema(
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
    startDate: {
      type: Date,
      required: true,
    },
    endDate: {
      type: Date,
      required: true,
    },
    totalHours: {
      type: Number,
      required: true,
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
const Schedule: Model<ISchedule> = mongoose.model<ISchedule>(
  "Schedule",
  scheduleSchema
);

export default Schedule;
