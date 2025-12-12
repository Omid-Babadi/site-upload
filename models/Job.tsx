import mongoose, { Schema, Document } from "mongoose";

export interface IJob extends Document {
  name: string;
  lastName: string;
  phone: number;
  title: "programmer" | "digital_marketer";
  skills: string[];
  createdAt?: Date;
  updatedAt?: Date;
}

const jobSchema = new Schema<IJob>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    lastName: {
      type: String,
      required: true,
      trim: true,
    },
    phone: {
      type: Number,
      required: true,
    },
    title: {
      type: String,
      enum: ["programmer", "digital_marketer"],
      required: true,
    },
    skills: {
      type: [String],
      default: [],
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model<IJob>("Job", jobSchema);
