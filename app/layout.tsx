import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Blue Night Club | WhatsApp VIP Reservations",
  description:
    "Premium WhatsApp VIP table reservations for Blue Night Club."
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
