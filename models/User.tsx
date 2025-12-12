import mongoose, { Schema, Document } from "mongoose";

export interface IUser extends Document {
  name?: string;
  lastName?: string;
  userName?: string;
  email: string;
  phoneNumber?: number;
  role: "user" | "admin";
  isPremium: boolean;
  premium_until?: Date | null;
  createdAt?: Date;
  updatedAt?: Date;
}

const userSchema = new Schema<IUser>(
  {
    name: {
      type: String,
      require : false,
      trim: true,
    },
    lastName: {
      type: String,
      trim: true,
      require : false,
    },
    userName: {
      type: String,
      require : true,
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
      type: Number,
      required: false,
    },
    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },
    isPremium: {
      type: Boolean,
      default: false,
    },
    premium_until: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true, // adds createdAt & updatedAt automatically
  }
);

export default mongoose.model<IUser>("User", userSchema);
