import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PilotOS Research Log",
  description: "A daily research log assistant MVP."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
