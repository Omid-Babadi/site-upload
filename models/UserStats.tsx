import mongoose, { Schema, Document, Model, Types } from "mongoose";

/**
 * Badge Types
 */
export type BadgeType = "bronze" | "silver" | "gold" | "titanium" | "beta";

/**
 * Interface
 */
export interface IUserStats extends Document {
  userId: Types.ObjectId;
  points: number;
  badge: BadgeType;
}

/**
 * Schema
 */
const userStatsSchema: Schema<IUserStats> = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    points: {
      type: Number,
      default: 0,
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

/**
 * Model Export
 */
const UserStats: Model<IUserStats> = mongoose.model<IUserStats>(
  "UserStats",
  userStatsSchema
);

export default UserStats;
