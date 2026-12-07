import { NextResponse } from "next/server";
export async function GET() {
  return NextResponse.json({
    app: "NAGA MUSIC AI",
    status: "online",
    musicEngineConfigured: Boolean(process.env.SUNO_API_KEY && process.env.SUNO_API_BASE_URL)
  });
}
