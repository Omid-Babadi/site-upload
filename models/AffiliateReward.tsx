import mongoose, { Schema, Document, Types } from "mongoose";

export interface IAffiliateReward extends Document {
  userId: Types.ObjectId;
  amount: number;
  referralId?: Types.ObjectId; // New: Link to the specific referral (optional)
  createdAt?: Date;
  updatedAt?: Date;
}

const affiliateRewardSchema = new Schema<IAffiliateReward>(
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
    referralId: {
      type: Schema.Types.ObjectId,
      ref: "AffiliateReferral",
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model<IAffiliateReward>("AffiliateReward", affiliateRewardSchema);
