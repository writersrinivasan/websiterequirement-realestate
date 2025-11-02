// File: app/layout.tsx
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { ClerkProvider } from '@clerk/nextjs';
import { Header } from '@/components/header';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Modern Real Estate App',
  description: 'A modern Next.js application with TypeScript, Tailwind CSS, and Clerk authentication',
  keywords: ['Next.js', 'TypeScript', 'Tailwind CSS', 'React', 'Real Estate'],
  authors: [{ name: 'Your Name' }],
  creator: 'Your Name',
  publisher: 'Your Company',
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'),
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
    title: 'Modern Real Estate App',
    description: 'A modern Next.js application with TypeScript, Tailwind CSS, and Clerk authentication',
    siteName: 'Modern Real Estate App',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Modern Real Estate App',
    description: 'A modern Next.js application with TypeScript, Tailwind CSS, and Clerk authentication',
    creator: '@yourhandle',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ClerkProvider>
      <html lang="en" suppressHydrationWarning>
        <body className={inter.className}>
          <Header />
          {children}
        </body>
      </html>
    </ClerkProvider>
  );
}
