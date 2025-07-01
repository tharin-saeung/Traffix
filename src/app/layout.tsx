import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Sarabun, Noto_Sans_Thai, Jersey_15 } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "./context/LanguageContext";
import { AuthProvider } from "./context/AuthContext";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

const sarabun = Sarabun({
  variable: "--font-sarabun",
  subsets: ["thai", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const notoSansThai = Noto_Sans_Thai({
  variable: "--font-noto-sans-thai",
  subsets: ["thai", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const jersey = Jersey_15({
  variable: "--font-jersey",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "BKK TRAFFIX",
  description: "ระบบติดตามและจัดการการจราจรแบบเรียลไทม์สำหรับกรุงเทพมหานคร",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th" className="h-full overflow-hidden">
      <body
        className={`${inter.variable} ${jetBrainsMono.variable} ${sarabun.variable} ${notoSansThai.variable} ${jersey.variable} antialiased font-sarabun h-full overflow-hidden`}
        style={{ fontFamily: "'Sarabun', sans-serif" }}
      >
        <LanguageProvider>
          <AuthProvider>
            {children}
          </AuthProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
