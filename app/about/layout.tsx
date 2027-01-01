import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Jella Praveen — Computer Science Engineering student at HITM, Hyderabad, learning full stack development, cloud technologies and IoT through hands-on projects.",
  alternates: {
    canonical: "/about",
  },
};

export default function AboutLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
