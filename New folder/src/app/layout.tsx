import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Syed Ahmed Arsalan — Project Manager",
  description:
    "Portfolio of Syed Ahmed Arsalan — results-driven Project Manager and Finance Professional with 18+ years of experience across project delivery, publishing & document design, and AI-assisted video production in Pakistan and the UAE.",
  keywords: [
    "Syed Ahmed Arsalan",
    "Project Manager",
    "Karachi",
    "Publishing",
    "Amazon KDP",
    "Video Production",
    "Finance",
  ],
  authors: [{ name: "Syed Ahmed Arsalan" }],
  openGraph: {
    title: "Syed Ahmed Arsalan — Project Manager",
    description:
      "18+ years of project delivery, publishing and digital production — from Karachi to Dubai.",
    type: "website",
  },
};

export default function RootLayout(props: LayoutProps<"/">) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} ${playfair.variable} bg-[#050505] font-sans text-zinc-200 antialiased`}
      >
        {props.children}
      </body>
    </html>
  );
}
