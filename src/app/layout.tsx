import type { Metadata } from "next";
import "./globals.css";
import { Nav } from "@/components/Nav";

export const metadata: Metadata = {
  title: "NEDO Rate Fixer",
  description:
    "NEDO 委託業務の発注金額から、ロール×単価×時間で体制をシミュレーション。間接経費率は事業者種別に応じて自動適用。",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body className="bg-stone-50 text-stone-900 antialiased min-h-screen">
        <Nav />
        {children}
      </body>
    </html>
  );
}
