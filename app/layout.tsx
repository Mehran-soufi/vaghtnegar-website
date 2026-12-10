import type { Metadata } from "next";
import "./globals.css";
import localFont from "next/font/local";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const iranianSans = localFont({
  src: "../public/fonts/Iranian Sans.ttf",
  variable: "--font-iranian-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "وقت‌نگار | داشبورد فارسی مدیریت زمان، کارها و عادت‌ها",
  description:
    "وقت‌نگار یک داشبورد فارسی برای مدیریت زمان، کارها و عادت‌هاست؛ با نمای روزانه، تقویم، یادداشت‌ها و تم روشن و تیره.",
  applicationName: "وقت‌نگار",
  verification: {
    google: "4q8PdAqJzjoWTVZ5ONUO1BwZnLlJlp-HOr4RUxUBetU",
  },
  icons: { icon: `${basePath}/icons/vaghtnegar-icon.svg` },
  keywords: [
    "وقت‌نگار",
    "مدیریت زمان",
    "داشبورد فارسی",
    "مدیریت کارها",
    "عادت‌ها",
    "تقویم شمسی",
  ],
  openGraph: {
    title: "وقت‌نگار | داشبورد فارسی مدیریت زمان، کارها و عادت‌ها",
    description:
      "روزت را از یک جای روشن‌تر شروع کن؛ با داشبورد فارسی وقت‌نگار.",
    locale: "fa_IR",
    type: "website",
    images: [
      {
        url: `${basePath}/dashboard-v2.png`,
        width: 4000,
        height: 1370,
        alt: "داشبورد نسخهٔ دوم وقت‌نگار در تم روشن و تیره",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fa" dir="rtl">
      <body className={iranianSans.variable}>{children}</body>
    </html>
  );
}
