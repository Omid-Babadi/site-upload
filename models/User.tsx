// models/User.ts
import mongoose, { Schema, Document, Types } from "mongoose";

export interface IUser extends Document {
  email: string;
  userName: string;
  name?: string;
  lastName?: string;
  phoneNumber?: string;
  role: "user" | "admin";
  plan: string;
  credits: number;
  premium_until?: Date | null;
  referralCode?: string;
  referralSource?: string;
  invitedBy?: Types.ObjectId;
  affiliateBalance: number;
  createdAt?: Date;
  onboardingCompleted: boolean;
  updatedAt?: Date;
  sessionVersion: number;
}

const userSchema = new Schema<IUser>(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    userName: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    name: {
      type: String,
      trim: true,
    },
    lastName: {
      type: String,
      trim: true,
    },
    phoneNumber: {
      type: String,
      sparse: true,
      trim: true,
    },
    referralSource: {
      type: String,
      enum: ["social-media", "search-engine", "friend", "advertisement", "other", ""],
      default: "",
    },
    onboardingCompleted: {
      type: Boolean,
      default: false,
    },
    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },
    plan: {
      type: String,
      enum: ['a', 'b', 'c'],
      default: 'a',
    },
    credits: {
      type: Number,
      default: 0,
    },
    premium_until: {
      type: Date,
      default: null,
    },
    referralCode: {
      type: String,
      unique: true,
      sparse: true,
      index: true,
    },
    invitedBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
    affiliateBalance: {
      type: Number,
      default: 0,
      min: 0,
    },
    sessionVersion: {
        type: Number,
        default: 1,
    },
  },
  {
    timestamps: true,
  }
);

// Check if model already exists to prevent OverwriteModelError
const User = mongoose.models.User || mongoose.model<IUser>("User", userSchema);

export default User;