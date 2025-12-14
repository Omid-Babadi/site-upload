import type React from "react";
import "../globals.css";
import localFont from "next/font/local";
const myFont = localFont({
  src: [
    {
      path: "../../public/Samim-Medium.ttf",
      style: "normal",
    },
  ],
  variable: "--font-myfont",
});

export default function OnboardingLayout({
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
        {children}
      </body>
    </html>
  );
}
