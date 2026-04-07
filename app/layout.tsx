import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ReferralKit — Add a referral program to your SaaS in 5 minutes",
  description: "Drop in one script tag and get a full referral system — tracking, rewards, dashboard — without building it yourself.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full flex flex-col bg-[#09090f] text-[#f1f0f5] antialiased">
        {children}
      </body>
    </html>
  );
}
