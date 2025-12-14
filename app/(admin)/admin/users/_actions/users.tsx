"use server";

import UserModel, { IUser } from "@/models/User";
import { connectToDB } from "@/lib/db";
import { revalidatePath } from "next/cache";

export async function getUsers() {
  await connectToDB();
  const users = await UserModel.find({}).lean();
  return users.map(user => ({ ...user, _id: user._id.toString() }));
}

export async function createUser(data: Partial<IUser>) {
  await connectToDB();
  const newUser = await UserModel.create(data);
  revalidatePath("/admin/users");
  return newUser;
}

export async function updateUser(userId: string, data: Partial<IUser>) {
  await connectToDB();
  const updatedUser = await UserModel.findByIdAndUpdate(userId, data, { new: true });
  revalidatePath("/admin/users");
  return updatedUser;
}

export async function deleteUser(userId: string) {
  await connectToDB();
  await UserModel.findByIdAndDelete(userId);
  revalidatePath("/admin/users");
}