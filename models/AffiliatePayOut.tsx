import mongoose, { Schema, Document, Types } from "mongoose";

export interface IAffiliatePayout extends Document {
  userId: Types.ObjectId;
  amount: number;
  status: "pending" | "processed" | "failed";
  payoutMethod: "paypal" | "bank" | "other";
  createdAt?: Date;
  updatedAt?: Date;
}

const affiliatePayoutSchema = new Schema<IAffiliatePayout>(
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
      enum: ["pending", "processed", "failed"],
      default: "pending",
    },
    payoutMethod: {
      type: String,
      enum: ["paypal", "bank", "other"],
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model<IAffiliatePayout>("AffiliatePayout", affiliatePayoutSchema);