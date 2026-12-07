import type { Metadata, Viewport } from "next";
import "@fontsource/zen-maru-gothic/500.css";
import "@fontsource/zen-maru-gothic/700.css";
import "@fontsource/zen-maru-gothic/900.css";
import "@fontsource/nunito/400.css";
import "@fontsource/nunito/700.css";
import "@fontsource/nunito/800.css";
import "./globals.css";
import Shell from "@/components/Shell";

export const metadata: Metadata = { title: "Michi Quest 道 | Parcours IA", description: "Ton parcours vers l'IA : plan quotidien, quiz, kanban, notes et statistiques." };
export const viewport: Viewport = { themeColor: "#0e0a22" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body><Shell>{children}</Shell></body>
    </html>
  );
}
