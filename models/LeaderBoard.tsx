import mongoose, { Schema, Document, Types } from "mongoose";

export interface IRankingItem {
  userStatsId: Types.ObjectId;
  score: number;
  position: number;
}

export interface ILeaderBoard extends Document {
  weekOf: Date;
  ranking: IRankingItem[];
  createdAt?: Date;
  updatedAt?: Date;
}

const rankingSchema = new Schema<IRankingItem>(
  {
    userStatsId: {
      type: Schema.Types.ObjectId,
      ref: "UserStats",
      required: true,
    },
    score: {
      type: Number,
      required: true,
      min: 0,
    },
    position: {
      type: Number,
      required: true,
      min: 1,
    },
  },
  { _id: false }
);

const leaderBoardSchema = new Schema<ILeaderBoard>(
  {
    weekOf: {
      type: Date,
      required: true,
      unique: true, // one leaderboard per week
    },
    ranking: {
      type: [rankingSchema],
      default: [],
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model<ILeaderBoard>("LeaderBoard", leaderBoardSchema);
