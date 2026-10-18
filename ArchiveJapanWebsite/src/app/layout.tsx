import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import PromoModal from "@/components/PromoModal";
import JsonLd from "@/components/JsonLd";
import { getSiteSchemas } from "@/lib/schema/siteSchemas";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import MetaPixel from "@/components/MetaPixel";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: `${SITE_NAME} | Japanese Language Training & SSW Visa Consultancy`,
  description: `${SITE_DESCRIPTION} Start your journey today!`,
  keywords: [
    "Japanese language training",
    "JLPT",
    "SSW Visa",
    "Japan jobs",
    "study in Japan",
    "Achieve Japan",
    "Japanese language course Dhaka",
    "SSW training Bangladesh",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: `${SITE_NAME} | Build Your Future in Japan`,
    description:
      "37+ years of excellence in Japanese language training, SSW Visa support & job placement.",
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: SITE_NAME,
  },
  icons: {
    icon: [{ url: "/favicon.ico", sizes: "any" }],
    apple: "/apple-icon.png",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Noto+Sans+JP:wght@300;400;500;700&family=Oswald:wght@400;500;600;700&family=Outfit:wght@300;400;500;600;700;800;900&family=Plus+Jakarta+Sans:ital,wght@0,200..800;1,200..800&family=Anek+Bangla:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <JsonLd schemas={getSiteSchemas()} />
      </head>
      <body
        className="min-h-full flex flex-col bg-white text-gray-900 font-[family-name:var(--font-sans)]"
        suppressHydrationWarning
      >
        <LanguageProvider>
          {children}
          <PromoModal />
        </LanguageProvider>
        <GoogleAnalytics />
        <MetaPixel />
      </body>
    </html>
  );
}
