import type { Metadata } from "next";
import "./globals.css";
import { ThemeScript } from "@/components/theme-script";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: {
    default: "Dar Tarz | Moroccan Embroidery",
    template: "%s | Dar Tarz"
  },
  description:
    "Dar Tarz is a Moroccan luxury embroidery boutique for Rabati rechma, tarz, caftan, takchita, and custom handmade orders.",
  openGraph: {
    title: "Dar Tarz",
    description: "Moroccan handmade embroidery for modern caftans, takchitat, and jellabat.",
    type: "website",
    locale: "fr_MA"
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body className="zellige-bg min-h-screen antialiased">
        <ThemeScript />
        {children}
      </body>
    </html>
  );
}
