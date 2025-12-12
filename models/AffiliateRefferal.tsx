import mongoose, { Schema, Document, Types } from "mongoose";

export interface IAffiliateReferral extends Document {
  inviterId: Types.ObjectId;
  inviteeId: Types.ObjectId;
  referralCode: string;
  rewardStatus: "pending" | "rewarded" | "cancelled";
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
  },
  {
    timestamps: true,
  }
);

// Prevent duplicate referral for same invitee
affiliateReferralSchema.index({ inviterId: 1, inviteeId: 1 }, { unique: true });

export default mongoose.model<IAffiliateReferral>(
  "AffiliateReferral",
  affiliateReferralSchema
);
