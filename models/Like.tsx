import mongoose, { Schema, Document, Types } from "mongoose";

export interface ILike extends Document {
  userId: Types.ObjectId;
  roadmap: Types.ObjectId;
  createdAt?: Date;
  updatedAt?: Date;
}

const likeSchema = new Schema<ILike>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    roadmap: {
      type: Schema.Types.ObjectId,
      ref: "Roadmap",
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

// Prevent duplicate likes (same user cannot like same roadmap twice)
likeSchema.index({ userId: 1, roadmap: 1 }, { unique: true });

export default mongoose.model<ILike>("Like", likeSchema);
