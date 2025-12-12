import mongoose, { Schema, Document, Types } from "mongoose";

export interface IProgress extends Document {
  userId: Types.ObjectId;
  roadmap: Types.ObjectId;
  status: "notStarted" | "inProgress" | "done";
  progressPercent: number;
  createdAt?: Date;
  updatedAt?: Date;
}

const progressSchema = new Schema<IProgress>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    roadmap: {
      type: Schema.Types.ObjectId,
      ref: "Roadmap",
      required: true,
    },
    status: {
      type: String,
      enum: ["notStarted", "inProgress", "done"],
      default: "notStarted",
    },
    progressPercent: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },
  },
  {
    timestamps: true, // auto manages createdAt & updatedAt
  }
);

export default mongoose.model<IProgress>("Progress", progressSchema);
