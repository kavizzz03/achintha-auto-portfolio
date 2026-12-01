import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Achintha Imesh | Mechanic & Automotive Engineer, Hanwella, Sri Lanka",
  description:
    "Engine rebuilds, ECU diagnostics, hybrid and EV service, brakes and suspension in Hanwella, Colombo District, Sri Lanka. Book a bay with Achintha Imesh.",
};

export const viewport: Viewport = { themeColor: "#08090b" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
