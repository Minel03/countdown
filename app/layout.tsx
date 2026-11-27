import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "November 30 Countdown",
  description: "A live countdown to November 30.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
