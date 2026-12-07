import { NextResponse } from "next/server";

export const maxDuration = 60;

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}));
    const prompt = typeof body?.prompt === "string" ? body.prompt.trim() : "";
    const lyrics = typeof body?.lyrics === "string" ? body.lyrics.trim() : "";
    const genre = typeof body?.genre === "string" ? body.genre.trim() : "Rock";
    const mood = typeof body?.mood === "string" ? body.mood.trim() : "Epik";
    const vocal = typeof body?.vocal === "string" ? body.vocal.trim() : "Dengan vokal";

    if (prompt.length < 8) {
      return NextResponse.json(
        { error: "Deskripsi lagu minimal 8 karakter." },
        { status: 400 }
      );
    }

    const apiKey = process.env.SUNO_API_KEY;
    const baseUrl = (process.env.SUNO_API_BASE_URL || "https://api.kie.ai").replace(/\/$/, "");

    if (!apiKey) {
      return NextResponse.json(
        {
          message:
            "API key belum dipasang. Tambahkan SUNO_API_KEY di Environment Variables Vercel lalu redeploy.",
        },
        { status: 200 }
      );
    }

    const isInstrumental = vocal.toLowerCase().includes("instrumental");
    const hasCustomLyrics = lyrics.length > 0 && !isInstrumental;
    const styleTags = `${genre}, ${mood}`;

    const createRes = await fetch(`${baseUrl}/api/v1/generate`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          prompt: hasCustomLyrics ? lyrics : prompt,
          style: styleTags,
          title: prompt.slice(0, 40),
          customMode: hasCustomLyrics,
          instrumental: isInstrumental,
          model: "V4",
          callBackUrl: `${new URL(req.url).origin}/api/callback`,
        }),
      });

    const createData = await createRes.json().catch(() => ({}));

    if (!createRes.ok || createData?.code !== 200) {
      return NextResponse.json(
        {
          error:
            createData?.msg ||
            createData?.message ||
            "Gagal mengirim permintaan ke penyedia musik AI.",
        },
        { status: 502 }
      );
    }

    const taskId = createData?.data?.taskId;
    if (!taskId) {
      return NextResponse.json(
        { error: "Task ID tidak ditemukan dari respons penyedia musik." },
        { status: 502 }
      );
    }

    for (let attempt = 0; attempt < 15; attempt++) {
      await new Promise((resolve) => setTimeout(resolve, 3000));

      const statusRes = await fetch(
        `${baseUrl}/api/v1/generate/record-info?taskId=${encodeURIComponent(taskId)}`,
        {
          headers: {
            Authorization: `Bearer ${apiKey}`,
          },
        }
      );

      const statusData = await statusRes.json().catch(() => ({}));
      const status = statusData?.data?.status;
      const tracks = statusData?.data?.response?.sunoData;

      if (status === "SUCCESS" && Array.isArray(tracks) && tracks.length > 0) {
        const firstTrack = tracks[0];
        return NextResponse.json(
          {
            title: firstTrack.title || prompt.slice(0, 42),
            audioUrl: firstTrack.audioUrl,
          },
          { status: 200 }
        );
      }

      if (status === "CREATE_TASK_FAILED" || status === "GENERATE_AUDIO_FAILED") {
        return NextResponse.json(
          { error: "Proses pembuatan audio gagal di server penyedia musik." },
          { status: 502 }
        );
      }
    }

    return NextResponse.json(
      {
        message:
          "Lagu masih dalam antrean server musik. Coba tekan Generate lagi beberapa saat lagi.",
      },
      { status: 200 }
    );
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? err.message
            : "Terjadi kesalahan saat memproses permintaan musik.",
      },
      { status: 500 }
    );
  }
}
