import { Layout } from "@/components";
import { SITE_URL } from "@/const";
import type { Metadata, Viewport } from "next";
import "./globals.css";

const title = "Mysa Massaggi | Ronchi dei Legionari";
const description =
  "Massaggi per il benessere psicofisico a Ronchi dei Legionari: trattamenti personalizzati con Susanna Miotti, massaggiatrice diplomata.";

// Icons, share image and manifest come from the file conventions in this folder
// (favicon.ico, apple-icon.png, opengraph-image.jpg, manifest.ts).
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  authors: [{ name: "Mysa Massaggi" }],
  creator: "Mysa Massaggi",
  publisher: "Mysa Massaggi",
  alternates: { canonical: "/" },
  formatDetection: { email: false, address: false, telephone: false },
  openGraph: {
    title,
    description,
    url: SITE_URL,
    siteName: "Mysa Massaggi",
    locale: "it_IT",
    type: "website",
  },
  twitter: { card: "summary_large_image", title, description },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#CB997E",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="it">
      <body>
        <Layout>{children}</Layout>
      </body>
    </html>
  );
}
