"use server";

import LeaderBoardModel from "@/models/LeaderBoard";
import { connectToDB } from "@/lib/db";
import { revalidatePath } from "next/cache";

export async function getLeaderboards() {
  await connectToDB();
  const leaderboards = await LeaderBoardModel.find({}).populate("ranking.userStatsId").lean();
  return leaderboards.map(board => ({ ...board, _id: board._id.toString() }));
}

export async function deleteLeaderboard(boardId: string) {
  await connectToDB();
  await LeaderBoardModel.findByIdAndDelete(boardId);
  revalidatePath("/admin/leaderboard");
}