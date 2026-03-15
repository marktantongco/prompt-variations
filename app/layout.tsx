import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "10 Prompt Variations | AI Product Builder",
  description: "Unified workflow showcasing 10 prompt variations by audience - AI Product Builder as the foundation",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
