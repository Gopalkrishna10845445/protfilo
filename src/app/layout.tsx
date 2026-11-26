import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["300", "400", "600", "700"],
});

export const metadata: Metadata = {
  title: "Gopal Krishna | Full-Stack Developer",
  description: "Computer Science student focused on building practical full-stack applications, scalable backend systems, and responsive digital experiences.",
  keywords: [
    "Gopal Krishna",
    "Full-Stack Developer",
    "Python",
    "FastAPI",
    "React",
    "TypeScript",
    "PostgreSQL",
    "REST APIs",
    "Docker",
    "Software Engineer",
    "Portfolio"
  ],
  authors: [{ name: "Gopal Krishna" }],
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    title: "Gopal Krishna | Full-Stack Developer",
    description: "Building practical full-stack applications and developing strong software engineering fundamentals.",
    type: "website",
    locale: "en_US",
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
    <html lang="en" className={`dark ${inter.variable} scroll-smooth`}>
      <body className="bg-apple-black text-apple-primary font-sans antialiased selection:bg-apple-blue selection:text-white">
        {children}
      </body>
    </html>
  );
}
