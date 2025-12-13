import mongoose, { Schema, Document, Types } from "mongoose";

export interface IAffiliateReferral extends Document {
  inviterId: Types.ObjectId;
  inviteeId: Types.ObjectId;
  referralCode: string;
  rewardStatus: "pending" | "rewarded" | "cancelled";
  rewardAmount?: number; // New: Amount tied to this specific referral
  actionType?: "signup" | "premium_upgrade" | "purchase"; // New: What action triggered it
  createdAt?: Date;
  updatedAt?: Date;
}

const affiliateReferralSchema = new Schema<IAffiliateReferral>(
  {
    inviterId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    inviteeId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    referralCode: {
      type: String,
      required: true,
      trim: true,
      index: true,
    },
    rewardStatus: {
      type: String,
      enum: ["pending", "rewarded", "cancelled"],
      default: "pending",
    },
    rewardAmount: {
      type: Number,
      min: 0,
      default: 0,
    },
    actionType: {
      type: String,
      enum: ["signup", "premium_upgrade", "purchase"],
      default: "signup",
    },
  },
  {
    timestamps: true,
  }
);

// Prevent duplicate referral for same invitee
affiliateReferralSchema.index({ inviterId: 1, inviteeId: 1 }, { unique: true });

export default mongoose.model<IAffiliateReferral>("AffiliateReferral", affiliateReferralSchema);
