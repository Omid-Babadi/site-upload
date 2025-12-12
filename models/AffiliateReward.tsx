import mongoose, { Schema, Document, Types } from "mongoose";

export interface IAffiliateReward extends Document {
  userId: Types.ObjectId;
  amount: number;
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
  },
  {
    timestamps: true, // automatically handles createdAt & updatedAt
  }
);

export default mongoose.model<IAffiliateReward>(
  "AffiliateReward",
  affiliateRewardSchema
);
