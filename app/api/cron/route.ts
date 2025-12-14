// app/api/cron/route.ts
import { NextResponse } from "next/server";
import { Connection } from "@/lib/db/connection";
import MagicLink from "@/models/MagicLink";

export async function GET() {
  try {
    await Connection();

    const result = await MagicLink.deleteMany({
      expiresAt: { $lt: new Date() },
    });

    return NextResponse.json({
      ok: true,
      message: `${result.deletedCount} expired magic links deleted.`,
    });
  } catch (err) {
    console.error("Cron job error:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}