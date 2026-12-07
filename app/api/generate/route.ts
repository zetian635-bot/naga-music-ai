import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}));
    const prompt = typeof body?.prompt === "string" ? body.prompt.trim() : "";

    if (prompt.length < 8) {
      return NextResponse.json(
        { error: "Deskripsi lagu minimal 8 karakter." },
        { status: 400 }
      );
    }

    return NextResponse.json(
      {
        ok: false,
        message:
          "Penyedia musik AI belum terhubung. Tambahkan API key atau integrasi musik di route /api/generate.",
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: "Format permintaan tidak valid." },
      { status: 400 }
    );
  }
}
