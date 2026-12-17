import type { Metadata } from "next";
import "./globals.css";
import localFont from "next/font/local";

const iranianSans = localFont({
  src: "../public/fonts/Iranian Sans.ttf",
  variable: "--font-iranian-sans",
  display: "swap",
});

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const siteUrl = "https://vaght-negar.ir/";
const siteImage = "https://vaght-negar.ir/dashboard-v2.png";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: "وقت‌نگار | داشبورد فارسی مدیریت زمان، کارها و عادت‌ها",

  description:
    "وقت‌نگار یک داشبورد فارسی برای مدیریت زمان، کارها و عادت‌هاست؛ با نمای روزانه، تقویم، یادداشت‌ها و تم روشن و تیره.",

  applicationName: "وقت‌نگار",

  verification: {
    google: "4q8PdAqJzjoWTVZ5ONUO1BwZnLlJlp-HOr4RUxUBetU",
  },

  keywords: [
    "وقت‌نگار",
    "مدیریت زمان",
    "داشبورد فارسی",
    "مدیریت کارها",
    "مدیریت وظایف",
    "مدیریت عادت‌ها",
    "تقویم شمسی",
    "افزونه مدیریت زمان",
  ],

  alternates: {
    canonical: siteUrl,
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },

  openGraph: {
    type: "website",
    locale: "fa_IR",
    url: siteUrl,
    siteName: "وقت‌نگار",
    title: "وقت‌نگار | داشبورد فارسی مدیریت زمان",
    description:
      "مدیریت زمان، وظایف، عادت‌ها، یادداشت‌ها و تقویم فارسی در یک داشبورد شخصی.",
    images: [
      {
        url: siteImage,
        width: 4000,
        height: 1370,
        alt: "نمای داشبورد افزونه وقت‌نگار",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "وقت‌نگار | داشبورد فارسی مدیریت زمان",
    description:
      "مدیریت زمان، وظایف، عادت‌ها، یادداشت‌ها و تقویم فارسی در یک داشبورد شخصی.",
    images: [siteImage],
  },

  icons: {
    icon: `${basePath}/icons/vaghtnegar-icon.svg`,
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "وقت‌نگار",
  description:
    "داشبورد فارسی مدیریت زمان، وظایف، عادت‌ها، یادداشت‌ها و تقویم شمسی.",
  applicationCategory: "ProductivityApplication",
  softwareVersion: "2.0.0",
  url: siteUrl,
  image: siteImage,
  featureList: [
    "مدیریت وظایف",
    "مدیریت عادت‌ها",
    "تقویم شمسی",
    "یادداشت‌برداری",
    "داشبورد مدیریت زمان",
    "نمایش آب‌وهوا و قیمت بازار",
    "تم روشن و تیره",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fa" dir="rtl">
      <body className={iranianSans.variable}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
        {children}
      </body>
    </html>
  );
}
