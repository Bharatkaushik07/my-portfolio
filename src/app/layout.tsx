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

const SITE_URL = "https://my-portfolio-sage-two-14.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Bharat Kaushik | Full Stack Developer · MCA from MDU Rohtak",
    template: "%s | Bharat Kaushik",
  },
  description:
    "Official portfolio of Bharat Kaushik — Full Stack Developer (MCA from MDU Rohtak). Skilled in HTML5, CSS3, JavaScript (ES6+), React.js, Next.js, Vite, Redux Toolkit, Tailwind CSS, GSAP, Python, FastAPI, REST APIs, JWT, SQL, PostgreSQL, Google OAuth 2.0, Google Gemini AI, SEO, and Canva.",
  keywords: [
    "Bharat Kaushik",
    "Bharat Kaushik portfolio",
    "Full Stack Developer Faridabad",
    "MCA from MDU Rohtak",
    "HTML5",
    "CSS3",
    "JavaScript ES6+",
    "React.js Developer",
    "Next.js Developer",
    "Redux Toolkit",
    "Tailwind CSS",
    "GSAP",
    "Python Developer",
    "FastAPI",
    "REST APIs",
    "JWT",
    "SQL",
    "PostgreSQL",
    "Google OAuth 2.0",
    "Google Gemini AI",
    "SEO",
    "Canva",
    "MedCore",
    "Nirnay Foundation",
  ],
  authors: [{ name: "Bharat Kaushik", url: SITE_URL }],
  creator: "Bharat Kaushik",
  alternates: {
    canonical: SITE_URL,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    title: "Bharat Kaushik | Full Stack Developer · MCA from MDU Rohtak",
    description:
      "Full Stack Developer portfolio featuring 10+ projects (MedCore, Nirnay Foundation, Amazon Clone, Cyber Defense), Interactive API Lab, and Ask Bharat AI.",
    siteName: "Bharat Kaushik Portfolio",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bharat Kaushik | Full Stack Developer",
    description:
      "MCA from MDU Rohtak · HTML5, CSS3, React.js, Next.js, GSAP, Python, FastAPI, JWT, SQL, PostgreSQL & Google Gemini AI.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Bharat Kaushik",
  url: SITE_URL,
  email: "mailto:bharatkaushik57@gmail.com",
  jobTitle: "Full Stack Developer",
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Maharshi Dayanand University (MDU), Rohtak",
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Faridabad",
    addressRegion: "Haryana",
    addressCountry: "IN",
  },
  sameAs: ["https://github.com/Bharatkaushik07"],
  knowsAbout: [
    "HTML5",
    "CSS3",
    "JavaScript",
    "React.js",
    "Next.js",
    "Redux Toolkit",
    "Tailwind CSS",
    "Bootstrap",
    "GSAP",
    "Python",
    "FastAPI",
    "REST APIs",
    "JWT",
    "SQL",
    "PostgreSQL",
    "Google OAuth 2.0",
    "Google Gemini AI",
    "SEO",
    "Canva",
  ],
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
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-[#05070e] text-zinc-100 antialiased">
        {children}
      </body>
    </html>
  );
}
