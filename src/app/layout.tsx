import type {Metadata} from 'next';
import './globals.css';
import { BottomNav } from '@/components/layout/bottom-nav';
import { TopNav } from '@/components/layout/top-nav';
import { Toaster } from '@/components/ui/toaster';

export const metadata: Metadata = {
  title: 'StrideAcademy | Athletics Learning',
  description: 'Master athletics with structured video routines and coaching.',
  viewport: 'width=device-width, initial-scale=1, maximum-scale=1, user-scalable=0',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased bg-background text-foreground select-none overflow-x-hidden">
        <div className="flex flex-col min-h-screen bg-background">
          <TopNav />
          <main className="flex-1 pb-20 md:pb-12">
            <div className="w-full h-full">
              {children}
            </div>
          </main>
          <BottomNav />
        </div>
        <Toaster />
      </body>
    </html>
  );
}
