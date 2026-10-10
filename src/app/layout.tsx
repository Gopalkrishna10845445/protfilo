import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "IMAGINE — From Words to Worlds",
  description: "An immersive AI creation studio where ideas transform into images, product concepts, and cinematic visual worlds.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="bg-surface-void text-atelier-primary antialiased">
        {children}
      </body>
    </html>
  );
}
