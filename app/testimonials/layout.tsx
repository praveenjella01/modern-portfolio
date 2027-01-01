import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Testimonials",
  description:
    "What people say about working with Jella Praveen on web development and IoT projects.",
  alternates: {
    canonical: "/testimonials",
  },
};

export default function TestimonialsLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
