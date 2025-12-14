import mongoose, { Schema, Document, Types } from "mongoose";

export interface IActivityLog extends Document {
  userId: Types.ObjectId;
  action: string;
  details: Record<string, any>;
  ipAddress: string;
  createdAt: Date;
}

const activityLogSchema = new Schema<IActivityLog>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    action: {
      type: String,
      required: true,
    },
    details: {
      type: Schema.Types.Mixed,
      required: false,
    },
    ipAddress: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: { createdAt: true, updatedAt: false },
  }
);

export default mongoose.model<IActivityLog>("ActivityLog", activityLogSchema);