import type { Metadata } from "next";
import { Lora, Inter } from "next/font/google";
import "./globals.css";

const lora = Lora({
  subsets: ["latin"],
  variable: "--font-heading",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: "Dr. Maya Reynolds | Anxiety & Trauma Therapist in Santa Monica, CA",
  description:
    "Compassionate anxiety and trauma therapy in Santa Monica, CA. Evidence-based approach combining CBT, EMDR, and somatic techniques. Safe, confidential environment for healing.",
  keywords:
    "therapy santa monica, anxiety therapist, trauma therapist, EMDR, CBT",
  openGraph: {
    title: "Dr. Maya Reynolds | Anxiety & Trauma Therapist in Santa Monica, CA",
    description:
      "Compassionate therapy for anxiety, trauma, and burnout in Santa Monica, CA.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${lora.variable} ${inter.variable}`}>
      <body className="bg-white text-neutralDark font-body antialiased">
        {children}
      </body>
    </html>
  );
}
