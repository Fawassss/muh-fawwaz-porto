import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Playfair_Display } from "next/font/google";
import "./globals.css";

import SmoothScroll from "@/components/SmoothScroll";
import PageTransition from "@/components/ui/PageTransition";
import Preloader from "@/components/ui/Preloader";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  style: ["italic", "normal"],
  display: "swap",
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://muhfawwaz.com";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Muh Fawwaz — Digital Designer & Creative Developer",
    template: "%s | Muh Fawwaz",
  },
  description:
    "Portfolio of Muh Fawwaz — Digital Designer and Creative Developer crafting impactful digital experiences through UI/UX design, brand identity, web development, interactions, and motion graphics.",
  keywords: [
    "Muh Fawwaz",
    "Muhammad Fawwaz",
    "Digital Designer",
    "UI/UX Designer",
    "UI/UX Designer Indonesia",
    "Creative Developer",
    "Web Designer",
    "Frontend Developer",
    "Brand Identity",
    "Motion Design",
    "Portfolio Designer",
    "Visions Design",
  ],
  authors: [{ name: "Muh Fawwaz", url: SITE_URL }],
  creator: "Muh Fawwaz",
  publisher: "Muh Fawwaz",
  category: "Design & Portfolio",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: ["id_ID"],
    url: SITE_URL,
    siteName: "Muh Fawwaz",
    title: "Muh Fawwaz — Digital Designer & Creative Developer",
    description:
      "Designing impactful digital experiences through UI/UX, branding, interactions, and motion graphics.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Muh Fawwaz — Digital Designer & Creative Developer",
    description:
      "Designing impactful digital experiences through UI/UX, branding, interactions, and motion graphics.",
    creator: "@muhfawwazs",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/fawas.jpg",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Muh Fawwaz",
      url: SITE_URL,
      image: `${SITE_URL}/fawas.jpg`,
      jobTitle: "Digital Designer & Creative Developer",
      worksFor: {
        "@type": "Organization",
        name: "Visions Design",
      },
      knowsAbout: [
        "UI/UX Design",
        "Digital Product Design",
        "Brand Identity",
        "Web Development",
        "Interactive Motion Design",
      ],
      sameAs: [
        "https://www.linkedin.com/in/muh-fawwaz/",
        "https://www.instagram.com/muhfawwazs/",
        "https://x.com/muhfawwazs",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Muh Fawwaz — Digital Designer",
      description:
        "Portfolio of Muh Fawwaz — UI/UX, Brand Identity, Creative Frontend, and Motion Design.",
      publisher: {
        "@id": `${SITE_URL}/#person`,
      },
      inLanguage: "en-US",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${playfair.variable} antialiased`}
        suppressHydrationWarning
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SmoothScroll>
          <Preloader>
            <PageTransition>{children}</PageTransition>
          </Preloader>
        </SmoothScroll>
      </body>
    </html>
  );
}
