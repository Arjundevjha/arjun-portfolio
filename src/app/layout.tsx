import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#090B0F",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://arjun-dev-jha-portfolio.vercel.app"),
  title: "Arjun Dev Jha | AI Engineer",
  description: "Arjun Dev Jha is an AI engineer in Singapore building agentic AI systems, applied cryptography, and production web software. Live demos, source code, and resume.",
  keywords: [
    "Arjun Dev Jha",
    "AI Engineer",
    "AI Engineer Singapore",
    "Agentic AI",
    "Applied Cryptography",
    "Backend Engineering",
    "Anderson Serangoon Junior College",
    "ASRJC",
    "Singapore developer portfolio",
  ],
  authors: [{ name: "Arjun Dev Jha", url: "https://github.com/Arjundevjha" }],
  creator: "Arjun Dev Jha",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Arjun Dev Jha | AI Engineer",
    description: "AI engineer in Singapore. Deployed AI systems, cryptography, and production web software, with live demos and source.",
    type: "website",
    locale: "en_SG",
    siteName: "Arjun Dev Jha Portfolio",
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: "Arjun Dev Jha | AI Engineer",
    description: "AI engineer in Singapore. Deployed AI systems, cryptography, and production web software, with live demos and source.",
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
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
