import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

export const metadata: Metadata = {
  title: "LiveChat | POSTCABINETS",
  description: "A chat widget for your site and a shared inbox for your team. サイトに置くチャットと、チームで使う共有の受信箱です。",
  openGraph: {
    title: "LiveChat",
    description: "A chat widget for your site and a shared inbox for your team. サイトに置くチャットと、チームで使う共有の受信箱です。",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ja"
      className={`${GeistSans.variable} ${GeistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <Toaster />
      </body>
    </html>
  );
}
