import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Projects built by Jella Praveen — a student collaboration platform, an agency website, an IoT smart water tank monitoring system and a sign language recognition prototype.",
  alternates: {
    canonical: "/work",
  },
};

export default function WorkLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
