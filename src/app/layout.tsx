import type { Metadata } from 'next';
import './globals.css';
import './animations.css';
import { Toaster } from '@/components/ui/toaster';
import { cn } from '@/lib/utils';
import { Montserrat, Open_Sans } from 'next/font/google';

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-montserrat',
});

const openSans = Open_Sans({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-open-sans',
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
      <body className={cn('font-body antialiased min-h-screen', montserrat.variable, openSans.variable)}>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
