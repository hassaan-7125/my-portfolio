import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Muhammad Hassaan Tariq — Full-Stack MERN Developer",
  description:
    "Full-stack developer specializing in Node.js, Express, React, and MongoDB. Backend-first mindset. Based in Lahore, Pakistan.",
  keywords: [
    "Full-Stack Developer",
    "MERN Stack",
    "Node.js",
    "React",
    "MongoDB",
    "Express",
    "Backend Developer",
    "Lahore",
    "Pakistan",
  ],
  authors: [{ name: "Muhammad Hassaan Tariq" }],
  openGraph: {
    title: "Muhammad Hassaan Tariq — Full-Stack MERN Developer",
    description:
      "Full-stack developer specializing in Node.js, Express, React, and MongoDB.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
