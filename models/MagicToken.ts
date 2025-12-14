// models/MagicToken.ts
import mongoose, { Schema, Document, model } from "mongoose";

export interface IMagicToken extends Document {
  userId: mongoose.Types.ObjectId;
  tokenHash: string;
  expiresAt: Date;
  used: boolean;
  createdAt: Date;
  userAgent?: string;
  ip?: string;
  email?: string;
  username?: string;
}

const magicTokenSchema = new Schema<IMagicToken>({
  userId: { type: Schema.Types.ObjectId, ref: "User", required: false }, // Not required for signups
  tokenHash: { type: String, required: true },
  expiresAt: { type: Date, required: true },
  used: { type: Boolean, default: false },
  userAgent: { type: String },
  ip: { type: String },
  email: { type: String, required: false }, // For signups
  username: { type: String, required: false }, // For signups
}, { timestamps: { createdAt: true, updatedAt: false } });

export default mongoose.models.MagicToken || model<IMagicToken>("MagicToken", magicTokenSchema);
