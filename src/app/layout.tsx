import type { Metadata } from "next";
import "./globals.css";
import { Ubuntu } from 'next/font/google'
import ErrorReporter from "@/components/ErrorReporter";
import Header from '@/components/Header'
import Script from "next/script";

export const metadata: Metadata = {
  title: "INZOZI Partners - Premier Consulting Firm in Uganda",
  description: "Dream. Scale. Impact. A premier consulting firm based in Uganda, delivering bespoke advisory services to individuals and organizations.",
};

const ubuntu = Ubuntu({ subsets: ['latin'], weight: ['300','400','500','700'], display: 'swap' })

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={ubuntu.className}>
      <body className="antialiased with-header">
        <ErrorReporter />
        <Header />
        <Script
          src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/scripts//route-messenger.js"
          strategy="afterInteractive"
          data-target-origin="*"
          data-message-type="ROUTE_CHANGE"
          data-include-search-params="true"
          data-only-in-iframe="true"
          data-debug="true"
          data-custom-data='{"appName": "YourApp", "version": "1.0.0", "greeting": "hi"}'
        />
        {children}
      </body>
    </html>
  );
}