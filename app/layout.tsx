import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Spoke - AI Landing Page Builder",
  description: "Build professional landing pages with AI. No design skills required.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
