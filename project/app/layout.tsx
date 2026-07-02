import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { Toaster } from 'sonner';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'E-Chicken Admin Dashboard',
  description: 'Restaurant management dashboard for E-Chicken - Grilled chicken and drinks delivery in Yaounde, Cameroon',
  openGraph: {
    title: 'E-Chicken Admin Dashboard',
    description: 'Restaurant management dashboard for E-Chicken - Grilled chicken and drinks delivery in Yaounde, Cameroon',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'E-Chicken Admin Dashboard',
    description: 'Restaurant management dashboard for E-Chicken',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {children}
        <Toaster position="top-right" />
      </body>
    </html>
  );
}
