<<<<<<< HEAD
// models/User.ts
=======
>>>>>>> 0803ac10d5eec9b2fc6aa18a88b9e26023e841c3
import mongoose, { Schema, Document, Types } from "mongoose";

export interface IUser extends Document {
  email: string;
  userName: string;
  name?: string;
  lastName?: string;
<<<<<<< HEAD
  phoneNumber?: string;
=======
  userName: string; // Made required as per your original intent
  email: string;
  phoneNumber?: string; // Changed to string
>>>>>>> 0803ac10d5eec9b2fc6aa18a88b9e26023e841c3
  role: "user" | "admin";
  plan: string;
  credits: number;
  premium_until?: Date | null;
<<<<<<< HEAD
  referralCode?: string;
  referralSource?: string;
  invitedBy?: Types.ObjectId;
  affiliateBalance: number;
=======
  referralCode?: string; // New: Unique code for this user to share
  invitedBy?: Types.ObjectId; // New: Who invited this user (self-referencing)
  affiliateBalance: number; // New: Total earned rewards (e.g., in USD or points)
>>>>>>> 0803ac10d5eec9b2fc6aa18a88b9e26023e841c3
  createdAt?: Date;
  onboardingCompleted: boolean;
  updatedAt?: Date;
}

const userSchema = new Schema<IUser>(
  {
<<<<<<< HEAD
=======
    name: {
      type: String,
      required: false,
      trim: true,
    },
    lastName: {
      type: String,
      trim: true,
      required: false,
    },
    userName: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
>>>>>>> 0803ac10d5eec9b2fc6aa18a88b9e26023e841c3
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
<<<<<<< HEAD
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
=======
      type: String, // Changed from Number
      required: false,
>>>>>>> 0803ac10d5eec9b2fc6aa18a88b9e26023e841c3
    },
    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },
    plan: {
      type: String,
<<<<<<< HEAD
      enum: ['a', 'b', 'c'],
      default: 'a',
    },
    credits: {
      type: Number,
      default: 0,
=======
      enum : ['a', 'b' ,'c'],
      default: 'a',
    },
    credits : {
      type : Number,
      defualt : 0
>>>>>>> 0803ac10d5eec9b2fc6aa18a88b9e26023e841c3
    },
    premium_until: {
      type: Date,
      default: null,
    },
    referralCode: {
      type: String,
      unique: true,
<<<<<<< HEAD
      sparse: true,
=======
      sparse: true, // Allows nulls without uniqueness conflicts
>>>>>>> 0803ac10d5eec9b2fc6aa18a88b9e26023e841c3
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
  },
  {
    timestamps: true,
  }
);

// Check if model already exists to prevent OverwriteModelError
const User = mongoose.models.User || mongoose.model<IUser>("User", userSchema);

export default User;