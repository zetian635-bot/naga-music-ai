import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    status: "ok",
    app: "NAGA MUSIC AI",
    message: "API is running",
  });
}
