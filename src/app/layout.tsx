import type { Metadata, Viewport } from "next";
import { Pixelify_Sans, Inter, Fragment_Mono } from "next/font/google";
import { CustomCursor } from "@/components/motion/CustomCursor";
import "./globals.css";

const pixelifySans = Pixelify_Sans({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  weight: ["400", "500"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["400", "500", "600"],
});

const fragmentMono = Fragment_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
  weight: ["400"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://protfilo-delta.vercel.app"),
  alternates: {
    canonical: "/",
  },
  title: {
    default: "Gopal Krishna | Full-Stack Developer",
    template: "%s | Gopal Krishna",
  },
  description:
    "B.Tech Computer Science student focused on building practical full-stack web applications, clean APIs, and resilient software systems.",
  keywords: [
    "Gopal Krishna",
    "Full-Stack Developer",
    "Next.js",
    "React",
    "TypeScript",
    "Python",
    "FastAPI",
    "PostgreSQL",
    "Software Engineer",
    "Portfolio",
  ],
  authors: [{ name: "Gopal Krishna", url: "https://github.com/Gopalkrishna10845445" }],
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico" },
    ],
  },
  openGraph: {
    title: "Gopal Krishna | Full-Stack Developer",
    description:
      "B.Tech Computer Science student building full-stack applications with Next.js, FastAPI, PostgreSQL, and TypeScript.",
    url: "https://protfilo-delta.vercel.app",
    siteName: "Gopal Krishna",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Gopal Krishna — Full-Stack Developer Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Gopal Krishna | Full-Stack Developer",
    description:
      "B.Tech Computer Science student building full-stack applications with Next.js, FastAPI, PostgreSQL, and TypeScript.",
    images: ["/og-image.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`dark ${pixelifySans.variable} ${inter.variable} ${fragmentMono.variable}`}
    >
      <body className="bg-canvas text-ink-primary font-sans antialiased selection:bg-crimson selection:text-white">
        <CustomCursor />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-pill focus:bg-card focus:text-white focus:border focus:border-white/20 focus:text-sm"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
