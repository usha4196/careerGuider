import type { Metadata } from 'next';
import './globals.css';
import './animations.css';
import { Toaster } from '@/components/ui/toaster';
import { cn } from '@/lib/utils';
import { Baskervville, Lato, Montserrat, Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const baskervville = Baskervville({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-baskervville',
});
const lato = Lato({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-lato',
});
const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-montserrat',
});

export const metadata: Metadata = {
  title: 'CareerGuider',
  description: 'Your AI-powered student career companion',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={cn('font-body antialiased min-h-screen', baskervville.variable, lato.variable, montserrat.variable, inter.variable)}>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
