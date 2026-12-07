"use client";

import { useEffect, useMemo, useState } from "react";
import {
  AudioLines,
  BadgeCheck,
  CircleHelp,
  Disc3,
  Download,
  Headphones,
  History,
  Library,
  Loader2,
  Music2,
  Pause,
  Play,
  Plus,
  Settings2,
  Sparkles,
  WandSparkles,
  X,
} from "lucide-react";

type Track = {
  id: string;
  title: string;
  prompt: string;
  style: string;
  createdAt: string;
  audioUrl?: string;
  status: "ready" | "pending";
};

const genres = [
  "Rock",
  "Metal",
  "Pop",
  "Pop Rock",
  "Dangdut",
  "Indie",
  "EDM",
  "Hip-Hop",
  "Religi",
  "Akustik",
  "Orkestra",
];

const moods = [
  "Enerjik",
  "Melankolis",
  "Epik",
  "Romantis",
  "Gelap",
  "Santai",
  "Penuh harapan",
];

const examples = [
  {
    title: "Rock Anthem",
    prompt:
      "Lagu rock penuh tenaga tentang bangkit dari kegagalan, chorus besar dan gitar melodik.",
    genre: "Rock",
    mood: "Epik",
  },
  {
    title: "Metal Melodic",
    prompt:
      "Metal modern dengan riff gitar berat, melodi gitar meliuk, drum menghentak dan vokal emosional.",
    genre: "Metal",
    mood: "Gelap",
  },
  {
    title: "Pop Indonesia",
    prompt:
      "Pop Indonesia yang hangat, melodi mudah diingat, lirik menyentuh dan produksi modern.",
    genre: "Pop",
    mood: "Romantis",
  },
];

export default function Home() {
  const [prompt, setPrompt] = useState("");
  const [lyrics, setLyrics] = useState("");
  const [genre, setGenre] = useState("Rock");
  const [mood, setMood] = useState("Epik");
  const [vocal, setVocal] = useState("Dengan vokal");
  const [mode, setMode] = useState<"simple" | "custom">("simple");
  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState("");
  const [tracks, setTracks] = useState<Track[]>([]);
  const [playing, setPlaying] = useState<string | null>(null);

  useEffect(() => {
    try {
      setTracks(JSON.parse(localStorage.getItem("naga-tracks") || "[]"));
    } catch {
      setTracks([]);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("naga-tracks", JSON.stringify(tracks));
  }, [tracks]);

  const canGenerate = prompt.trim().length >= 8 && !loading;
  const style = useMemo(() => `${genre} • ${mood} • ${vocal}`, [genre, mood, vocal]);

  async function generate() {
    if (!canGenerate) return;
    setLoading(true);
    setNotice("");
    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt, lyrics, genre, mood, vocal }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Permintaan belum dapat diproses.");
      }
      if (data.audioUrl) {
        const item: Track = {
          id: crypto.randomUUID(),
          title: data.title || prompt.slice(0, 42),
          prompt,
          style,
          createdAt: new Date().toISOString(),
          audioUrl: data.audioUrl,
          status: "ready",
        };
        setTracks((old) => [item, ...old]);
        setNotice("Lagu berhasil dibuat.");
      } else {
        setNotice(data.message || "Penyedia musik belum terhubung.");
      }
    } catch (e) {
      setNotice(e instanceof Error ? e.message : "Terjadi kesalahan.");
    } finally {
      setLoading(false);
    }
  }

  function removeTrack(id: string) {
    setTracks((old) => old.filter((t) => t.id !== id));
  }

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#">
          <span className="brand-mark">
            <AudioLines size={24} />
          </span>
          <span>
            NAGA<span className="brand-accent">MUSIC</span>
            <small>AI STUDIO</small>
          </span>
        </a>
        <button
          className="new-btn"
          onClick={() => {
            setPrompt("");
            setLyrics("");
            setNotice("");
          }}
        >
          <Plus size={18} /> Buat lagu baru
        </button>
        <nav className="nav">
          <a className="nav-item active">
            <WandSparkles size={18} /> Create
          </a>
          <a className="nav-item" href="#library">
            <Library size={18} /> Library
          </a>
          <a className="nav-item" href="#history">
            <History size={18} /> Riwayat
          </a>
        </nav>
        <div className="side-bottom">
          <div className="plan-card">
            <div className="plan-icon">
              <Sparkles size={16} />
            </div>
            <b>Free Studio</b>
            <p>Ruang kreatif musikmu.</p>
            <span>Premium segera hadir</span>
          </div>
          <div className="side-link">
            <CircleHelp size={16} /> Bantuan & panduan
          </div>
          <div className="side-link">
            <Settings2 size={16} /> Pengaturan
          </div>
        </div>
      </aside>

      <section className="main-area">
        <header className="topbar">
          <div className="mobile-brand">
            NAGA<span>MUSIC</span>
          </div>
          <div className="top-actions">
            <span className="status-dot"></span> Studio kreator{" "}
            <div className="avatar">N</div>
          </div>
        </header>

        <div className="content">
          <div className="hero">
            <div className="eyebrow">
              <span className="eyebrow-line"></span> AI MUSIC WORKSPACE
            </div>
            <h1>
              Musikmu. <span>Aturanmu.</span>
            </h1>
            <p>Ubah ide sederhana menjadi karya yang punya karakter.</p>
          </div>

          <section className="create-panel">
            <div className="panel-head">
              <div>
                <div className="panel-title">
                  <Sparkles size={18} /> Studio penciptaan
                </div>
                <p>Ceritakan suara yang ingin kamu dengar.</p>
              </div>
              <div className="beta-pill">NAGA STUDIO</div>
            </div>

            <div className="mode-tabs">
              <button
                className={mode === "simple" ? "selected" : ""}
                onClick={() => setMode("simple")}
              >
                Simple
              </button>
              <button
                className={mode === "custom" ? "selected" : ""}
                onClick={() => setMode("custom")}
              >
                Custom lyrics
              </button>
            </div>

            <label className="field-label" htmlFor="prompt">
              DESKRIPSI LAGU
            </label>
            <textarea
              id="prompt"
              className="prompt-input"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Contoh: Lagu alternative rock yang garang, riff gitar berat, chorus megah, melodi gitar emosional, tentang perjuangan hidup..."
              maxLength={700}
            />
            <div className="char-count">{prompt.length}/700</div>

            {mode === "custom" && (
              <>
                <label className="field-label lyrics-label" htmlFor="lyrics">
                  LIRIK LAGU
                </label>
                <textarea
                  id="lyrics"
                  className="lyrics-input"
                  value={lyrics}
                  onChange={(e) => setLyrics(e.target.value)}
                  placeholder="Tempel lirikmu di sini..."
                  maxLength={5000}
                />
              </>
            )}

            <div className="settings-grid">
              <div>
                <label className="field-label">GENRE</label>
                <select value={genre} onChange={(e) => setGenre(e.target.value)}>
                  {genres.map((g) => (
                    <option key={g}>{g}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="field-label">MOOD</label>
                <select value={mood} onChange={(e) => setMood(e.target.value)}>
                  {moods.map((m) => (
                    <option key={m}>{m}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="field-label">JENIS LAGU</label>
                <select value={vocal} onChange={(e) => setVocal(e.target.value)}>
                  <option>Dengan vokal</option>
                  <option>Instrumental</option>
                </select>
              </div>
            </div>

            <div className="panel-footer">
              <span className="secure-note">
                <BadgeCheck size={15} /> Ide dan lirik tetap milikmu
              </span>
              <button
                className="generate-btn"
                disabled={!canGenerate}
                onClick={generate}
              >
                {loading ? (
                  <>
                    <Loader2 className="spin" size={17} /> Memproses
                  </>
                ) : (
                  <>
                    <Sparkles size={17} /> Generate music
                  </>
                )}
              </button>
            </div>

            {notice && (
              <div className="notice">
                <CircleHelp size={16} />
                <span>{notice}</span>
              </div>
            )}

            <div className="integration-note">
              Mesin musik AI belum tersambung. Tombol Generate akan aktif penuh
              setelah API resmi dikonfigurasi.
            </div>
          </section>

          <section className="ideas-section">
            <div className="section-heading">
              <div>
                <h2>Mulai dari inspirasi</h2>
                <p>Pilih contoh untuk mengisi deskripsi.</p>
              </div>
            </div>
            <div className="idea-grid">
              {examples.map((ex, i) => (
                <button
                  className="idea-card"
                  key={ex.title}
                  onClick={() => {
                    setPrompt(ex.prompt);
                    setGenre(ex.genre);
                    setMood(ex.mood);
                  }}
                >
                  <div className={`idea-art art-${i}`}>
                    <Disc3 size={29} />
                    <span>0{i + 1}</span>
                  </div>
                  <div className="idea-copy">
                    <b>{ex.title}</b>
                    <small>
                      {ex.genre} · {ex.mood}
                    </small>
                  </div>
                  <Plus size={17} />
                </button>
              ))}
            </div>
          </section>

          <section className="library-section" id="library">
            <div className="section-heading">
              <div>
                <h2>Library kamu</h2>
                <p>Karya yang sudah berhasil dibuat akan tersimpan di sini.</p>
              </div>
              <span className="track-count">{tracks.length} lagu</span>
            </div>
            <div className="track-list" id="history">
              {tracks.length === 0 ? (
                <div className="empty-state">
                  <div className="empty-icon">
                    <Headphones size={24} />
                  </div>
                  <b>Belum ada lagu</b>
                  <p>Mulai dengan menuliskan ide musik di studio.</p>
                </div>
              ) : (
                tracks.map((track) => (
                  <div className="track-row" key={track.id}>
                    <div className="track-art">
                      <Music2 size={20} />
                    </div>
                    <div className="track-info">
                      <b>{track.title}</b>
                      <small>
                        {track.style} ·{" "}
                        {new Date(track.createdAt).toLocaleDateString("id-ID")}
                      </small>
                    </div>
                    {track.audioUrl && (
                      <>
                        <button
                          className="icon-btn"
                          onClick={() =>
                            setPlaying(playing === track.id ? null : track.id)
                          }
                        >
                          {playing === track.id ? (
                            <Pause size={17} />
                          ) : (
                            <Play size={17} />
                          )}
                        </button>
                        <a
                          className="icon-btn"
                          href={track.audioUrl}
                          download
                        >
                          <Download size={17} />
                        </a>
                      </>
                    )}
                    <button
                      className="icon-btn delete-btn"
                      onClick={() => removeTrack(track.id)}
                    >
                      <X size={16} />
                    </button>
                    {playing === track.id && track.audioUrl && (
                      <audio controls autoPlay src={track.audioUrl} />
                    )}
                  </div>
                ))
              )}
            </div>
          </section>

          <footer>
            © 2026 NAGA MUSIC AI <span>BUILT FOR CREATORS</span>
          </footer>
        </div>
      </section>
    </main>
  );
}
