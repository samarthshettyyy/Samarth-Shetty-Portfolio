import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Navbar } from "@/components/Navbar";
import { profile } from "@/content/profile";
import "./globals.css";

const title = `${profile.name} — AI/ML Engineer & Data Scientist`;
export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: { default: title, template: `%s — ${profile.name}` },
  description: profile.intro,
  openGraph: { title, description: profile.intro, type: "website", siteName: profile.name },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`} data-scroll-behavior="smooth">
      <body className="font-sans antialiased">
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-30 focus:bg-card focus:p-3">Skip to content</a>
        <Navbar />
        <main id="main" className="mx-auto max-w-5xl px-5">{children}</main>
        <footer className="mx-auto max-w-5xl border-t border-line px-5 py-8 text-sm text-muted">© {new Date().getFullYear()} {profile.name} · {profile.location}</footer>
      </body>
    </html>
  );
}
