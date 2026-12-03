import type { Metadata } from "next";
import "./globals.css";
import { personSchema, siteUrl } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Nehal Dave | Full-Stack Software Engineer",
    template: "%s | Nehal Dave"
  },
  description:
    "Full-Stack Software Engineer with 8+ years building SaaS products, event-driven Node.js and TypeScript backends, and React, Next.js and mobile apps.",
  keywords: [
    "Nehal Dave",
    "Full-Stack Software Engineer",
    "Node.js Developer",
    "Event-Driven Architecture",
    "SaaS Architecture",
    "Distributed Systems",
    "React",
    "Node.js",
    "TypeScript",
    "AWS"
  ],
  authors: [{ name: "Nehal Dave" }],
  creator: "Nehal Dave",
  openGraph: {
    type: "website",
    url: siteUrl,
    title: "Nehal Dave | Full-Stack Software Engineer",
    description:
      "Full-Stack Software Engineer with 8+ years of experience building SaaS products, scalable backends and web and mobile apps.",
    siteName: "Nehal Dave Portfolio"
  },
  twitter: {
    card: "summary_large_image",
    title: "Nehal Dave | Full-Stack Software Engineer",
    description:
      "Portfolio of Nehal Dave, a Full-Stack Software Engineer building SaaS products and event-driven systems."
  },
  alternates: {
    canonical: siteUrl
  },
  robots: {
    index: true,
    follow: true
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        {children}
      </body>
    </html>
  );
}
