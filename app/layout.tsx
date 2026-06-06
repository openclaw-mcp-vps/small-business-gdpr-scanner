import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GDPR Scanner – Scan Your Website for GDPR Compliance",
  description: "Crawl your website to identify missing privacy policies, cookie consent issues, and data collection violations. Get actionable GDPR compliance reports."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="e7dec1de-a90f-48bb-be6b-980458266061"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
