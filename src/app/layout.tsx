import type { Metadata } from "next";
import { Space_Grotesk, Syne } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space",
  subsets: ["latin"],
});

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  ),
  title: "Zep's Void",
  description:
    "Gaming streams, strange stories, and transmissions from CosmicZep.",
  icons: {
    icon: "/cosmic.jpg",
    shortcut: "/cosmic.jpg",
    apple: "/cosmic.jpg",
  },
  openGraph: {
    title: "Zep's Void",
    description:
      "Gaming streams, strange stories, and transmissions from CosmicZep.",
    type: "website",
    images: [{ url: "/cosmic.jpg", alt: "CosmicZep" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Zep's Void",
    description:
      "Gaming streams, strange stories, and transmissions from CosmicZep.",
    images: ["/cosmic.jpg"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${syne.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
