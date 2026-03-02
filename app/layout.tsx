import { getSEOTags, renderSchemaTags } from "@/lib/seo";
import { config } from "@/config";
import { Geist, Geist_Mono } from "next/font/google";
import ClientLayout from "@/components/layout-client";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = getSEOTags({
  title: `The Better Auth Starter is simple starter pack using Next.js, Better Auth, Shadcn, Drizzle, and Neon | ${config.appName}`,
  description:
    "A starter template for building authentication systems with Next.js and better-auth.",
  keywords: ["Next.js", "Better Auth", "Shadcn", "Drizzle", "Neon"],
  canonicalUrlRelative: "/",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>{renderSchemaTags()}</head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
