// import type { Metadata } from 'next'
// import './globals.css'
// import Header from '../../components/Header'
// import Footer from '../../components/Footer'

// export const metadata: Metadata = {
//   title: {
//     default: 'MS1 Cold Chain Technologies',
//     template: '%s | MS1 Cold Chain',
//   },
//   description:
//     'Smart refrigeration. Stronger logistics. Integrated cold chain services across Saudi Arabia — reefer servicing, truck bodies, chillers, and cold stores.',
//   openGraph: {
//     title: 'MS1 Cold Chain Technologies',
//     description:
//       'Integrated cold chain solutions across Saudi Arabia: maintenance, bodies, chillers, cold stores.',
//     type: 'website',
//     url: 'https://ms1coldchain.com',
//   },
//   icons: {
//     icon: '/favicon.svg',  
//     shortcut: "/favicon.ico",
//     apple: "/apple-touch-icon.png",           
    
//   },
//   twitter: {
//     card: 'summary_large_image',
//     title: 'MS1 Cold Chain Technologies',
//     description:
//       'Integrated cold chain solutions across Saudi Arabia: maintenance, bodies, chillers, cold stores.',
//     site: '@yourtwitterhandle',      // optional
//     creator: '@yourtwitterhandle',   // optional
//     images: ['/favicon-96x96.png'],    // optional social share image in public/
//   },
// }

// export default function RootLayout({ children }: { children: React.ReactNode }) {
//   return (
//     <html lang="en">
//       <head>
//         <link
//           href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap"
//           rel="stylesheet"
//         />
//         <link
//           href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&family=Rubik:wght@400;500;600;700&display=swap"
//           rel="stylesheet"
//         />
//       </head>
//       <body className="min-h-screen bg-white text-gray-900">
//         <Header />
//         <main>{children}</main>
//         <Footer />
//       </body>
//     </html>
//   )
// }
// app/[locale]/layout.tsx
// app/[locale]/layout.tsx
// app/[locale]/layout.tsx
// app/[locale]/layout.tsx
// app/[locale]/layout.tsx
// app/[locale]/layout.tsx

// app/[locale]/layout.tsx
// app/[locale]/layout.tsx
import { ReactNode } from 'react';
import { NextIntlClientProvider } from 'next-intl';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';


type LocaleLayoutProps = {
  children: ReactNode;
  params: Promise<{ locale: string }>;
};

export default async function LocaleLayout({ children, params }: LocaleLayoutProps) {
  const { locale } = await params; // ✅ Await params
  const messages = (await import(`../../messages/${locale}.json`)).default;

  return (
    <html lang={locale} dir={locale === 'ar' ? 'rtl' : 'ltr'} >
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Rubik:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <title>MS1 Cold Chain Technologies</title>
        <meta
          name="description"
          content="Smart refrigeration. Stronger logistics. Integrated cold chain services across Saudi Arabia — reefer servicing, truck bodies, chillers, and cold stores."
        />
        <link rel="icon" href="/favicon.svg" />
      </head>
      <body className="min-h-screen bg-white text-gray-900 ">
        <NextIntlClientProvider locale={locale} messages={messages}>
          <Header />
          <main >{children}</main>
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
