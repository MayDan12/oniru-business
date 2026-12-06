import type React from "react";
import type { Metadata } from "next";
import { Fira_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/header";
import { DeploymentIssues } from "@/components/deployment-issues";

// Set to false once domain renewal and server payments are settled.
const IS_DEPLOYMENT_SUSPENDED = true;

const _firaSans = Fira_Sans({
  weight: ["400", "600", "700"],
  variable: "--fira-sans",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://onirubusinessnetwork.com"),
  title: IS_DEPLOYMENT_SUSPENDED
    ? "Service Unavailable - Deployment Issues"
    : "ONIRU Business Network - Coming Soon",
  description: IS_DEPLOYMENT_SUSPENDED
    ? "This website is temporarily unavailable due to pending domain renewal and server hosting payments."
    : "ONIRU Business Network is coming soon. Stay tuned for something extraordinary.",
  keywords:
    "ONIRU Business Network, business networking, professional connections, entrepreneurs, startups, business community, collaboration, innovation",
  authors: [{ name: "ONIRU Business Network" }],
  openGraph: {
    title: "ONIRU Business Network - Coming Soon",
    description:
      "ONIRU Business Network is coming soon. Stay tuned for something extraordinary.",
    url: "https://onirubusinessnetwork.com",
    siteName: "ONIRU Business Network",
    images: "/onirubusinessnetwork.jpg",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ONIRU Business Network - Coming Soon",
    description:
      "IRU Business Network is coming soon. Stay tuned for something extraordinary.",
    images: ["/onirubusinessnetwork.jpg"],
  },
  robots: IS_DEPLOYMENT_SUSPENDED
    ? { index: false, follow: false }
    : {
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
  verification: {
    google: "your-google-verification-code",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={_firaSans.variable}>
      <body className={`${_firaSans.className}`}>
        {IS_DEPLOYMENT_SUSPENDED ? (
          <DeploymentIssues />
        ) : (
          <>
            <Header />
            <main className="pt-14">{children}</main>
          </>
        )}
      </body>
    </html>
  );
}
