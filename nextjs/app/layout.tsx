import type { Metadata } from 'next';
import { Roboto } from 'next/font/google';
import Script from 'next/script';
import './globals.css';

const roboto = Roboto({
  subsets: ['latin'],
  weight: ['100', '300', '400', '500', '700', '900'],
  variable: '--font-roboto',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'ANEMOS — Personal Air Quality Intelligence',
  description:
    'See how your air affects the way you feel. A wearable air quality sensor powered by Bosch sensor technology and supercharged by proprietary AI. Developed at Imperial College London.',
  icons: {
    icon: '/anemos-logo.png',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${roboto.variable} w-full h-full`}>
      <body className="w-full h-full bg-black text-white">
        {children}
        {/* Google Analytics */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-CE8KGF7RKJ"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-CE8KGF7RKJ');
          `}
        </Script>
      </body>
    </html>
  );
}
