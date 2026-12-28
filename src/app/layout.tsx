import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Bharat Kaushik | Full Stack Developer",
  description:
    "Portfolio of Bharat Kaushik — MCA Post Graduate (Aggarwal College, MDU Rohtak 2024–2026) and Full Stack Developer skilled in React.js, Redux Toolkit, Tailwind CSS, Python, FastAPI, SQLite, REST APIs, Google OAuth 2.0, and Google Gemini AI.",
  keywords: [
    "Bharat Kaushik",
    "Full Stack Developer",
    "MCA Post Graduate",
    "Aggarwal College",
    "MDU Rohtak",
    "React.js",
    "Redux Toolkit",
    "Vite",
    "Tailwind CSS",
    "Python",
    "FastAPI",
    "SQLite",
    "REST APIs",
    "Google Gemini AI",
    "Faridabad",
  ],
  openGraph: {
    title: "Bharat Kaushik | Full Stack Developer",
    description:
      "MCA Post Graduate (Aggarwal College, 2024–2026) building Full Stack applications with React.js, Redux Toolkit, Python, FastAPI, SQLite, and REST APIs.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="min-h-screen bg-[#05070e] text-zinc-100 antialiased">
        {children}
      </body>
    </html>
  );
}
