import type React from "react";
import type { Metadata } from "next";
import "..//globals.css";
import localFont from "next/font/local";
import { Header } from "@/components/partials/header";
import { Footer } from "@/components/partials/footer";

export const metadata: Metadata = {
  title: {
    default: "آکادمی هوش مصنوعی Dezra Academy | یادگیری هوشمند و شخصی‌سازی شده",
    template: "%s | Dezra Academy",
  },
  description:
    "Dezra Academy پلتفرم آموزشی مبتنی بر هوش مصنوعی برای یادگیری مهارت‌های دیجیتال و برنامه‌نویسی است — با استادان مجازی، آموزش تعاملی و مسیرهای یادگیری شخصی‌سازی‌شده.",
  keywords: [
    "Dezra Academy",
    "آموزش هوش مصنوعی",
    "یادگیری ماشین",
    "آموزش برنامه‌نویسی",
    "آموزش دیجیتال",
    "دوره آنلاین AI",
    "آموزش هوش مصنوعی در ایران",
  ],
  applicationName: "Dezra Academy",
  generator: "v0.app",
  metadataBase: new URL("https://dezraacademy.com"),
  openGraph: {
    title: "آکادمی هوش مصنوعی Dezra Academy",
    description:
      "یادگیری هوشمند، سریع و تعاملی با Dezra Academy. آموزش دیجیتال، برنامه‌نویسی و هوش مصنوعی با استادان مجازی.",
    url: "https://dezraacademy.com",
    siteName: "Dezra Academy",
    locale: "fa_IR",
    type: "website",
    images: [
      {
        url: "https://dezraacademy.com/logo.png",
        width: 800,
        height: 800,
        alt: "لوگوی Dezra Academy",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dezra Academy | آکادمی هوش مصنوعی",
    description:
      "پلتفرم آموزشی هوش مصنوعی برای یادگیری مهارت‌های دیجیتال، برنامه‌نویسی و علم داده.",
    images: ["https://dezraacademy.com/logo.png"],
  },
  icons: {
    icon: "/favicon.ico",
  },
  alternates: {
    canonical: "https://dezraacademy.com",
  },
};

const myFont = localFont({
  src: [
    {
      path: "../../public/Samim-Medium.ttf",
      style: "normal",
    },
  ],
  variable: "--font-myfont",
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="fa"
      dir="rtl"
      className="bg-gradient-to-br from-midnight-black via-deep-privacy-blue to-midnight-black"
    >
      <body
        className={`${myFont.className} antialiased bg-gradient-to-br from-midnight-black via-deep-privacy-blue to-midnight-black`}
      >
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
