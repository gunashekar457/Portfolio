import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { profile } from "@/data/resume";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://example.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${profile.fullName} | Game Developer Portfolio`,
    template: `%s | ${profile.fullName}`
  },
  description:
    "Gameplay programmer portfolio showcasing Unity, C#, gameplay systems, enemy AI, modular architecture, and game projects.",
  keywords: [
    "Game Developer",
    "Gameplay Programmer",
    "Unity Developer",
    "C#",
    "Unity",
    "Game Programming",
    profile.fullName
  ],
  authors: [{ name: profile.fullName }],
  creator: profile.fullName,
  openGraph: {
    type: "website",
    url: siteUrl,
    title: `${profile.fullName} | Game Developer Portfolio`,
    description:
      "Unity and C# gameplay programmer portfolio with projects, systems, experience, and contact details.",
    images: [
      {
        url: "/images/hero-gameplay-systems.png",
        width: 1600,
        height: 900,
        alt: "Cyberpunk gameplay systems portfolio background"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.fullName} | Game Developer Portfolio`,
    description:
      "Unity and C# gameplay programmer portfolio with projects, systems, experience, and contact details.",
    images: ["/images/hero-gameplay-systems.png"]
  },
  manifest: "/site.webmanifest"
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#00e5ff"
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.fullName,
    jobTitle: profile.shortTitle,
    email: `mailto:${profile.email}`,
    telephone: profile.phone,
    address: profile.location,
    knowsAbout: [
      "Unity",
      "C#",
      "Gameplay Programming",
      "Enemy AI",
      "Player Mechanics",
      "Data-driven Game Architecture"
    ],
    url: siteUrl
  };

  return (
    <html lang="en" data-theme="dark">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
