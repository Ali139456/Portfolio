import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/chrome/Navbar";
import Footer from "@/components/chrome/Footer";
import Preloader from "@/components/chrome/Preloader";
import Cursor from "@/components/chrome/Cursor";
import BackToTop from "@/components/chrome/BackToTop";
import Providers from "@/components/chrome/Providers";
import { site } from "@/data/site";

const space = Space_Grotesk({ subsets: ["latin"], variable: "--font-space", weight: ["400", "500", "600", "700"] });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const jet = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jet", weight: ["400", "500"] });

const title = "Muhammad Ali Shibli | Full-Stack Developer";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: "%s | Muhammad Ali Shibli" },
  description: site.description,
  applicationName: "Muhammad Ali Shibli — Portfolio",
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  keywords: [
    "Muhammad Ali Shibli",
    "Full-Stack Developer",
    "Next.js developer",
    "MERN developer",
    "Shopify developer",
    "WIX Studio developer",
    "SaaS development",
    "Pakistan web developer",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Muhammad Ali Shibli",
    title,
    description: site.description,
  },
  twitter: { card: "summary_large_image", title, description: site.description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#080a09",
  colorScheme: "dark",
};

const personLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.role,
  url: site.url,
  email: `mailto:${site.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Rawalpindi", addressCountry: "PK" },
  sameAs: [site.linkedin, site.github],
  worksFor: { "@type": "Organization", name: "Digitalis Global" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${space.variable} ${inter.variable} ${jet.variable}`} suppressHydrationWarning>
      {/* extensions (e.g. ColorZilla) inject attributes on <body> before hydration */}
      <body suppressHydrationWarning>
        <script
          // hide the intro before first paint for returning visitors / reduced motion
          dangerouslySetInnerHTML={{
            __html: `try{if(sessionStorage.getItem('mas-loaded')==='1'||matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('no-intro')}catch(e){}`,
          }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[300] focus:rounded-full focus:bg-lime focus:px-4 focus:py-2 focus:text-ink"
        >
          Skip to content
        </a>
        <Providers>
          <Preloader />
          <Cursor />
          <Navbar />
          <main id="main">{children}</main>
          <Footer />
          <BackToTop />
        </Providers>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }}
        />
      </body>
    </html>
  );
}
