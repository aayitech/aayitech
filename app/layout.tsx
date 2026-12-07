import type { Metadata } from "next";
import localFont from "next/font/local";

import "./globals.css";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { ThemeProvider } from "@/components/providers/ThemeProvider";

const geistSans = localFont({
  src: "./fonts/geist-latin.woff2",
  display: "swap",
  variable: "--font-geist-sans",
});

const geistMono = localFont({
  src: "./fonts/geist-mono-latin.woff2",
  display: "swap",
  variable: "--font-geist-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://aayitech.netlify.app"),
  title: {
    default: "AAYI TECH | Business Automation, Built End to End",
    template: "%s | AAYI TECH",
  },
  description:
    "CRM architecture, n8n automation, integrations, AI-assisted operations, dashboards, and Next.js portals by Ambreen Fatima.",
  keywords: [
    "CRM automation",
    "n8n automation",
    "HubSpot specialist",
    "GoHighLevel automation",
    "workflow automation",
    "business systems",
    "Next.js portals",
  ],
  creator: "Ambreen Fatima",
  authors: [{ name: "Ambreen Fatima" }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "AAYI TECH",
    title: "AAYI TECH | Business Automation, Built End to End",
    description:
      "One systems partner for CRM, automation, integrations, reporting, and custom web experiences.",
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: "AAYI TECH | Business Automation, Built End to End",
    description:
      "One systems partner for CRM, automation, integrations, reporting, and custom web experiences.",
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-screen bg-background text-foreground">
        <ThemeProvider>
          <Navbar />
          <div className="w-full">{children}</div>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
