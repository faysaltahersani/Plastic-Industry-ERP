import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Organization & Administration | PlasticPro",
  description: "Plastic industry ERP organization dashboard",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
