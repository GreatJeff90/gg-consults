import type { Metadata } from "next";
import { Instrument_Serif, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Godfred Godwin Consults | Technology & Business Consulting",
  icons: {
    icon: "/favicon.svg",
  },
  description:
    "From the first idea to the systems behind your business. Purposeful software development, SaaS, enterprise systems, architecture, CRM integrations, and business growth consulting.",
  keywords: [
    "Godfred Godwin",
    "Godfred Godwin Consults",
    "Software Development",
    "SaaS Development",
    "Enterprise Systems",
    "System Design",
    "CRM Integrations",
    "Business Development",
    "Technology Consulting",
  ],
  authors: [{ name: "Godfred Godwin" }],
  openGraph: {
    title: "Godfred Godwin Consults | Technology & Business Consulting",
    description:
      "Your vision. Built to work. Ready to grow. Purposeful software, connected workflows, and a clear growth path.",
    type: "website",
    locale: "en_US",
    siteName: "Godfred Godwin Consults",
  },
  twitter: {
    card: "summary_large_image",
    title: "Godfred Godwin Consults | Technology & Business Consulting",
    description:
      "Your vision. Built to work. Ready to grow. Purposeful software, connected workflows, and a clear growth path.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${instrumentSerif.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#FCFCFB] font-[family-name:var(--font-sans)] text-[#121316]">
        {children}
      </body>
    </html>
  );
}