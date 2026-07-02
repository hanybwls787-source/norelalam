import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import "./globals.css";
import BottomNav from "@/components/BottomNav";
import InstallButton from "@/components/InstallButton";

const cairo = Cairo({
  subsets: ["arabic"],
  variable: "--font-cairo",
  display: "swap",
});

export const metadata: Metadata = {
  title: "نور العالم",
  description: "تطبيق نور العالم - تأملات ووعظات مسيحية",
  viewport: "width=device-width, initial-scale=1, maximum-scale=1, user-scalable=0",
  themeColor: "#1d4ed8",

  manifest: "/manifest.json",

  icons: {
    icon: "/icon-192.png",
    apple: "/icon-192.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${cairo.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-slate-50 dark:bg-slate-900 overflow-x-hidden">
        <main className="flex-1 pb-20 w-full max-w-md mx-auto bg-white dark:bg-slate-950 shadow-xl min-h-screen relative">
          {children}
          <BottomNav />
          <InstallButton />
        </main>
      </body>
    </html>
  );
}