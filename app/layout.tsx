import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NAGA MUSIC AI — Create Your Sound",
  description: "Studio kreasi musik AI untuk kreator Indonesia."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="id"><body>{children}</body></html>;
}
