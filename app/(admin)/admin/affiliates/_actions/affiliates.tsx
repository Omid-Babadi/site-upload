"use server";

import AffiliateRewardModel from "@/models/AffiliateReward";
import { connectToDB } from "@/lib/db";
import { revalidatePath } from "next/cache";

export async function getAffiliates() {
  await connectToDB();
  const affiliates = await AffiliateRewardModel.find({}).populate("userId").populate("referralId").lean();
  return affiliates.map(affiliate => ({ ...affiliate, _id: affiliate._id.toString() }));
}

export async function deleteAffiliate(affiliateId: string) {
  await connectToDB();
  await AffiliateRewardModel.findByIdAndDelete(affiliateId);
  revalidatePath("/admin/affiliates");
}