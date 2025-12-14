// models/MagicToken.ts
import mongoose, { Schema, Document, model, models } from "mongoose";

export interface IMagicToken extends Document {
  userId?: mongoose.Types.ObjectId; // Optional for signups
  email: string;                     // Required for both login and signup
  username?: string;                  // Optional, for signups
  tokenHash: string;                 // argon2 or bcrypt hash of the token
  type: "login" | "signup";          // To differentiate flows
  rememberMe: boolean;               // For session duration
  expiresAt: Date;
  usedAt?: Date;                     // Instead of a boolean, to know when it was used
  createdAt: Date;
}

const magicTokenSchema = new Schema<IMagicToken>({
  userId: { type: Schema.Types.ObjectId, ref: "User" },
  email: { type: String, required: true, lowercase: true, trim: true },
  username: { type: String, trim: true },
  tokenHash: { type: String, required: true },
  type: { type: String, enum: ["login", "signup"], required: true },
  rememberMe: { type: Boolean, default: false },
  expiresAt: { type: Date, required: true },
  usedAt: { type: Date },
}, { timestamps: { createdAt: true, updatedAt: false } });

// For automatic cleanup of expired tokens
magicTokenSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

export default models.MagicToken || model<IMagicToken>("MagicToken", magicTokenSchema);