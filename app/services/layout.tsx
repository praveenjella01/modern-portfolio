import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services",
  description:
    "What Jella Praveen focuses on — full stack web development with React, real-world problem solving, cloud deployment with Vercel, and IoT projects connecting software with hardware.",
  alternates: {
    canonical: "/services",
  },
};

export default function ServicesLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
