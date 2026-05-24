import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Citation Audit Tracker — Track NAP Inconsistencies Across Local Directories",
  description: "Monitor your business Name, Address, and Phone consistency across 50+ local directories. Get alerted instantly when citations become inconsistent."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="f9688a59-98ed-48c3-bcb4-53bd56b0df17"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">
        {children}
      </body>
    </html>
  );
}
