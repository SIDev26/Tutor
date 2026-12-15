import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Saige",
  description: "Small steps. Real understanding. Math practice for Florida home-education families.",
  openGraph: {
    title: "Saige",
    description: "Small steps. Real understanding. Math practice for Florida home-education families.",
    siteName: "Saige",
  },
  robots: { index: false, follow: false },
  icons: { icon: [{ url: "/favicon.ico" }, { url: "/icon.svg", type: "image/svg+xml" }] },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@400;500;600;700;800&family=DM+Sans:wght@400;500;600;700&display=swap"
        />
        <script defer src="/_vercel/insights/script.js" />
      </head>
      <body>{children}</body>
    </html>
  );
}
