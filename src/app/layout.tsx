import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Elias | Front-end Developer Portfolio",
  description: "Self-taught front-end developer crafting responsive, premium user-friendly web experiences, inspired by the EliasDevis Figma template.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased min-h-screen flex flex-col font-sans">
        {children}
      </body>
    </html>
  );
}
