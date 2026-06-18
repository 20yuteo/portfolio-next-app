import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "20yuteo | Freelance Web Engineer",
  description:
    "Freelance web engineer in Japan specializing in TypeScript, React, Next.js, AWS serverless, and modern web applications.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
