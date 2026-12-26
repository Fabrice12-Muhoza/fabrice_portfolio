import type { Metadata, Viewport } from "next";
import Link from "next/link";
import "@fontsource-variable/inter";
import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";
import Nav from "@/components/Nav";
import { site } from "@/content/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | Cybersecurity and Network Engineering`, template: `%s | ${site.name}` },
  description: site.intro,
  openGraph: { title: site.name, description: site.headline, url: "/", siteName: site.name, type: "website" },
  twitter: { card: "summary_large_image", title: site.name, description: site.headline },
};
export const viewport: Viewport = { themeColor: "#05070f" };

const jsonLd = {
  "@context": "https://schema.org", "@type": "Person", name: site.name, url: site.url, image: `${site.url}${site.photo.src}`, sameAs: [site.github, site.linkedin].filter(Boolean),
  description: site.intro, nationality: "Rwandan",
  affiliation: { "@type": "CollegeOrUniversity", name: "Adventist University of Central Africa" },
  knowsAbout: ["Cybersecurity", "Computer networking", "Network security", "Python"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:z-50 focus:bg-cyan focus:p-3 focus:text-black">Skip to content</a>
        <Nav />
        <main id="main" className="min-h-[70vh]">{children}</main>
        <footer className="mt-16 border-t border-line py-8 text-sm text-muted">
          <div className="wrap flex flex-wrap justify-between gap-3">
            <span>© {new Date().getFullYear()} {site.name}</span>
            <span className="flex gap-4"><a href={site.github} target="_blank" rel="noopener noreferrer">GitHub</a><Link href="/cv">CV</Link><Link href="/contact">Contact</Link></span>
          </div>
        </footer>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      </body>
    </html>
  );
}
