"use server";

import CommentModel from "@/models/Comment";
import { connectToDB } from "@/lib/db";
import { revalidatePath } from "next/cache";

export async function getComments() {
  await connectToDB();
  const comments = await CommentModel.find({}).populate("userId").lean();
  return comments.map(comment => ({ ...comment, _id: comment._id.toString() }));
}

export async function deleteComment(commentId: string) {
  await connectToDB();
  await CommentModel.findByIdAndDelete(commentId);
  revalidatePath("/admin/comments");
}