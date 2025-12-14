// models/MagicLink.ts
import mongoose, { Schema, Document, model } from "mongoose";

export interface IMagicLink extends Document {
  email: string;
  username?: string;
  tokenHash: string;
  expiresAt: Date;
  used: boolean;
  createdAt: Date;
  ip?: string;
}

const magicLinkSchema = new Schema<IMagicLink>({
  email: { type: String, required: true },
  username: { type: String },
  tokenHash: { type: String, required: true },
  expiresAt: { type: Date, required: true },
  used: { type: Boolean, default: false },
  ip: { type: String },
}, { timestamps: { createdAt: true, updatedAt: false } });

export default mongoose.models.MagicLink || model<IMagicLink>("MagicLink", magicLinkSchema);
