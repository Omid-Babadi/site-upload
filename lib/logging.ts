import ActivityLogModel from "@/models/ActivityLog";
import { connectToDB } from "@/lib/db";
import { NextRequest } from "next/server";
import { sendDiscordNotification } from "@/lib/discord";

export async function logActivity(
  userId: string,
  action: string,
  details: Record<string, any>,
  req: NextRequest
) {
  await connectToDB();
  await ActivityLogModel.create({
    userId,
    action,
    details,
    ipAddress: req.ip ?? "127.0.0.1",
  });

  if (action === "login_failed_captcha") {
    await sendDiscordNotification(
      `Suspicious activity detected: Failed login for user ${userId} from IP ${
        req.ip ?? "127.0.0.1"
      }`
    );
  }
}

export async function sendDailyReport() {
  await connectToDB();
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);

  const logs = await ActivityLogModel.find({
    createdAt: { $gte: today, $lt: tomorrow },
  });

  const message = `Daily Activity Report:\n\nTotal activities: ${logs.length}`;
  await sendDiscordNotification(message);
}