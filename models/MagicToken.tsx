// models/MagicToken.ts
import mongoose, { Schema, Document, model } from "mongoose";

export interface IMagicToken extends Document {
  userId: mongoose.Types.ObjectId;
  tokenHash: string;       // argon2 hash of the token
  expiresAt: Date;
  used: boolean;
  createdAt: Date;
  userAgent?: string;
  ip?: string;
}

const magicTokenSchema = new Schema<IMagicToken>({
  userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
  tokenHash: { type: String, required: true },
  expiresAt: { type: Date, required: true },
  used: { type: Boolean, default: false },
  userAgent: { type: String },
  ip: { type: String },
}, { timestamps: { createdAt: true, updatedAt: false } });

export default mongoose.models.MagicToken || model<IMagicToken>("MagicToken", magicTokenSchema);
