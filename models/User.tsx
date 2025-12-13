import mongoose, { Schema, Document, Types } from "mongoose";

export interface IUser extends Document {
  name?: string;
  lastName?: string;
  userName: string; // Made required as per your original intent
  email: string;
  phoneNumber?: string; // Changed to string
  role: "user" | "admin";
  plan: string;
  credits: number;
  premium_until?: Date | null;
  referralCode?: string; // New: Unique code for this user to share
  invitedBy?: Types.ObjectId; // New: Who invited this user (self-referencing)
  affiliateBalance: number; // New: Total earned rewards (e.g., in USD or points)
  createdAt?: Date;
  updatedAt?: Date;
}

const userSchema = new Schema<IUser>(
  {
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
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    phoneNumber: {
      type: String, // Changed from Number
      required: false,
    },
    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },
    plan: {
      type: String,
      enum : ['a', 'b' ,'c'],
      default: 'a',
    },
    credits : {
      type : Number,
      defualt : 0
    },
    premium_until: {
      type: Date,
      default: null,
    },
    referralCode: {
      type: String,
      unique: true,
      sparse: true, // Allows nulls without uniqueness conflicts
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

export default mongoose.model<IUser>("User", userSchema);
