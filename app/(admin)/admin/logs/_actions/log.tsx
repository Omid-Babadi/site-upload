"use server";

import ActivityLogModel from "@/models/ActivityLog";
import { connectToDB } from "@/lib/db";

export async function getActivityLogs() {
  await connectToDB();
  const logs = await ActivityLogModel.find({}).populate("userId").sort({ createdAt: -1 }).lean();
  return logs.map(log => ({ ...log, _id: log._id.toString() }));
}