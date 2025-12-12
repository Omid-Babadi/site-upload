import mongoose, { Schema, Document, Types } from "mongoose";

export interface IAIChatHistory extends Document {
  userId: Types.ObjectId;
  sender: "user" | "ai";
  message: string;
  messageType: "text" | "image" | "code" | "system";
  isDeleted: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

const aiChatHistorySchema = new Schema<IAIChatHistory>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    sender: {
      type: String,
      enum: ["user", "ai"],
      required: true,
    },
    message: {
      type: String,
      required: true,
      trim: true,
    },
    messageType: {
      type: String,
      enum: ["text", "image", "code", "system"],
      default: "text",
    },
    isDeleted: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

// Useful indexes
aiChatHistorySchema.index({ userId: 1, createdAt: -1 });

export default mongoose.model<IAIChatHistory>(
  "AIChatHistory",
  aiChatHistorySchema
);
