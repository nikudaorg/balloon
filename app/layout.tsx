import type { Metadata } from "next";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "The Balloon | $30 Stratospheric Solar Balloon",
  description: "Build a solar-powered hot-air balloon that reaches the stratosphere for just $30. No helium required.",
  keywords: ["solar balloon", "stratosphere", "DIY balloon", "hot air balloon", "near space", "heliotrope"],
  openGraph: {
    title: "The Balloon | $30 Stratospheric Solar Balloon",
    description: "Build a solar-powered hot-air balloon that reaches the stratosphere for just $30.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
