import mongoose, { Schema, Document, Types } from "mongoose";

export interface IQuestion extends Document {
  quizId?: Types.ObjectId;
  roadmap?: Types.ObjectId;
  question: string;
  options: string[];
  correctAnswerIndex: number;
  createdAt?: Date;
  updatedAt?: Date;
}

const questionSchema = new Schema<IQuestion>(
  {
    quizId: {
      type: Schema.Types.ObjectId,
      ref: "Quiz",
      required: false,
    },
    roadmap: {
      type: Schema.Types.ObjectId,
      ref: "Roadmap",
      required: false,
    },
    question: {
      type: String,
      required: true,
      trim: true,
    },
    options: {
      type: [String],
      required: true,
      validate: {
        validator: (arr: string[]) => arr.length >= 2,
        message: "At least two options are required",
      },
    },
    correctAnswerIndex: {
      type: Number,
      required: true,
      min: 0,
      validate: {
        validator: function (this: IQuestion, value: number) {
          return value < this.options.length;
        },
        message: "correctAnswerIndex must match an existing option",
      },
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model<IQuestion>("Question", questionSchema);
