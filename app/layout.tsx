import type { Metadata } from "next";
import "./globals.css";
import localFont from "next/font/local";

const iranianSans = localFont({
  src: "../public/fonts/Iranian Sans.ttf",
  variable: "--font-iranian-sans",
  display: "swap",
});

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const siteUrl = "https://vaght-negar.ir";
const siteImage = "https://vaght-negar.ir/dashboard-v2.png";
const siteTitle = "وقت‌نگار | افزونهٔ فارسی مدیریت زمان و کارها";
const siteDescription =
  "وقت‌نگار افزونه‌ای فارسی برای مدیریت زمان، وظایف و عادت‌هاست؛ با داشبورد روزانه، تقویم شمسی، یادداشت‌ها و ابزارهای کاربردی در صفحهٔ تب جدید مرورگر.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: siteTitle,
  description: siteDescription,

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
    canonical: "/",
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
    url: `${siteUrl}/`,
    siteName: "وقت‌نگار",
    title: siteTitle,
    description: siteDescription,
    images: [
      {
        url: siteImage,
        width: 4000,
        height: 1370,
        alt: "نمای داشبورد افزونهٔ فارسی وقت‌نگار در حالت روشن و تیره",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: [siteImage],
  },

  icons: {
    icon: `${basePath}/icons/vaghtnegar-icon.svg`,
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      name: "وقت‌نگار",
      url: `${siteUrl}/`,
      inLanguage: "fa-IR",
    },
    {
      "@type": "SoftwareApplication",
      "@id": `${siteUrl}/#software`,
      name: "وقت‌نگار",
      description: siteDescription,
      applicationCategory: "ProductivityApplication",
      applicationSubCategory: "افزونهٔ مرورگر",
      operatingSystem: "Chrome, Microsoft Edge, Firefox",
      softwareVersion: "2.0.0",
      url: `${siteUrl}/`,
      image: siteImage,
      isAccessibleForFree: true,
      inLanguage: "fa-IR",
      featureList: [
        "مدیریت وظایف و عادت‌ها",
        "تقویم شمسی و یادداشت‌ها",
        "داشبورد روزانه در صفحهٔ تب جدید مرورگر",
        "نمایش آب‌وهوا و اطلاعات بازار",
        "تم روشن و تیره",
      ],
    },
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
