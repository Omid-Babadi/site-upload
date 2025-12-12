import mongoose, { Schema, Document, Model, Types } from "mongoose";

/**
 * Subscription Status Type
 */
export type SubscriptionStatus = "paid" | "failed";

/**
 * Interface
 */
export interface ISubscription extends Document {
  userId: Types.ObjectId;
  amount: number;
  status: SubscriptionStatus;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Schema
 */
const subscriptionSchema: Schema<ISubscription> = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    amount: {
      type: Number,
      required: true,
      min: 0,
    },
    status: {
      type: String,
      enum: ["paid", "failed"],
      default: "paid",
    },
  },
  {
    timestamps: true, // automatically manages createdAt & updatedAt
  }
);

/**
 * Model Export
 */
const Subscription: Model<ISubscription> = mongoose.model<ISubscription>(
  "Subscription",
  subscriptionSchema
);

export default Subscription;
