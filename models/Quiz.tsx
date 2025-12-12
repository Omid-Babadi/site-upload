import mongoose, { Schema, Document, Types } from "mongoose";

export interface IUserStats extends Document {
  userId: Types.ObjectId;
  points: number;
  badge: "bronze" | "silver" | "gold" | "titanium" | "beta";
  createdAt?: Date;
  updatedAt?: Date;
}

const userStatsSchema = new Schema<IUserStats>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    points: {
      type: Number,
      default: 0,
      min: 0,
    },
    badge: {
      type: String,
      enum: ["bronze", "silver", "gold", "titanium", "beta"],
      default: "bronze",
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model<IUserStats>("UserStats", userStatsSchema);
