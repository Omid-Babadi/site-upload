import { NextRequest, NextResponse } from "next/server";
import { sendDailyReport } from "@/lib/logging";

export async function GET(req: NextRequest) {
  try {
    await sendDailyReport();
    return NextResponse.json({ message: "Daily report sent" });
  } catch (error) {
    console.error("Error sending daily report:", error);
    return NextResponse.json({ error: "Error sending daily report" }, { status: 500 });
  }
}