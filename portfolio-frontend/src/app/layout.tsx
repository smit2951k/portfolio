import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Chauhan Smit — Digital Portfolio",
  description: "The digital portfolio of Chauhan Smit — web developer, creative thinker and Diploma in Information Technology student based in Bardoli, India.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <meta name="theme-color" content="#10110f" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>{children}</body>
    </html>
  );
}
