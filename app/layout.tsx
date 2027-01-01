import type { Metadata } from "next";
import { Sora } from "next/font/google";
import { Toaster } from "react-hot-toast";

import Header from "@/components/Header";
import Nav from "@/components/Nav";
import TopLeftImg from "@/components/TopLeftImg";

import "./globals.css";

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora-family",
  weight: ["100", "200", "300", "400", "500", "600", "700", "800"],
});

const SITE_URL = "https://modern-portfolio-sigma-one.vercel.app";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Jella Praveen",
  jobTitle: "Full Stack Developer",
  url: `${SITE_URL}/`,
  email: "mailto:praveenjella2025@gmail.com",
  sameAs: ["https://github.com/praveenjella01"],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Jella Praveen | Full Stack Developer",
    template: "%s | Jella Praveen",
  },
  description:
    "Jella Praveen is a Computer Science Engineering student passionate about software development, building modern web applications and exploring cloud and IoT technologies.",
  keywords: [
    "Jella Praveen",
    "jella praveen",
    "full stack developer",
    "portfolio",
    "computer science engineering student",
    "web development",
    "react",
    "next",
    "nextjs",
    "typescript",
    "javascript",
    "IoT",
    "cloud",
    "hyderabad",
  ],
  authors: [{ name: "Jella Praveen" }],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/`,
    title: "Jella Praveen | Full Stack Developer",
    siteName: "Jella Praveen Portfolio",
  },
  other: {
    "theme-color": "#f13024",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body
        className={`${sora.variable} font-sora page bg-site text-white bg-cover bg-no-repeat relative`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <TopLeftImg />
        <Nav />
        <Header />
        {children}
        <aside>
          <Toaster
            position="top-center"
            toastOptions={{
              style: {
                background: "#393a47",
                color: "#fff",
                border: "1px solid rgba(255, 255, 255, 0.2)",
              },
            }}
          />
        </aside>
      </body>
    </html>
  );
}
