import mongoose, { Schema, Document, Types } from "mongoose";

export interface IAffiliateWithdrawal extends Document {
  userId: Types.ObjectId;
  amount: number;
  status: "pending" | "approved" | "rejected" | "processed";
  paymentMethod: "paypal" | "stripe" | "bank_transfer";
  paymentDetails: {
    email?: string; // For PayPal
    accountId?: string; // For Stripe
    bankAccount?: string; // For bank transfer
    [key: string]: any; // Flexible for other methods
  };
  notes?: string;
  processedAt?: Date;
  createdAt?: Date;
  updatedAt?: Date;
}

const affiliateWithdrawalSchema = new Schema<IAffiliateWithdrawal>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    amount: {
      type: Number,
      required: true,
      min: 0.01, // Minimum withdrawal amount
    },
    status: {
      type: String,
      enum: ["pending", "approved", "rejected", "processed"],
      default: "pending",
    },
    paymentMethod: {
      type: String,
      enum: ["paypal", "stripe", "bank_transfer"],
      required: true,
    },
    paymentDetails: {
      type: Schema.Types.Mixed,
      required: true,
    },
    notes: {
      type: String,
      trim: true,
    },
    processedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

// Index for user withdrawal history
affiliateWithdrawalSchema.index({ userId: 1, status: 1 });
affiliateWithdrawalSchema.index({ createdAt: -1 });

export default mongoose.model<IAffiliateWithdrawal>(
  "AffiliateWithdrawal",
  affiliateWithdrawalSchema
<<<<<<< HEAD
);
=======
);
>>>>>>> 0803ac10d5eec9b2fc6aa18a88b9e26023e841c3
