"use server";

import OrderModel from "@/models/Order";
import { connectToDB } from "@/lib/db";
import { revalidatePath } from "next/cache";

export async function getOrders() {
  await connectToDB();
  const orders = await OrderModel.find({}).populate("userId").lean();
  return orders.map(order => ({ ...order, _id: order._id.toString() }));
}

export async function deleteOrder(orderId: string) {
  await connectToDB();
  await OrderModel.findByIdAndDelete(orderId);
  revalidatePath("/admin/orders");
}