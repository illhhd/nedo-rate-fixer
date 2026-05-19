import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NEDO 労務費単価フィクサー",
  description: "NEDO事務処理マニュアルに従い、再委託先の労務費明細を総額固定で正単価に揃える",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body className="bg-stone-50 text-stone-900 antialiased">{children}</body>
    </html>
  );
}
