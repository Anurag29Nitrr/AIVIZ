import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AIVIZ",
  description: "AI-powered code intelligence for repositories and uploaded files."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

