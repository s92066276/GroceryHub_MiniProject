import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { AuthProvider } from '@/contexts/AuthContext';

export const metadata: Metadata = {
  title: 'GroceryHub - Your Smart Grocery Companion',
  description: 'Your smart grocery companion - Manage your shopping list with AI-powered suggestions, healthier alternatives, and expiry reminders',
  icons: {
    icon: '/icon.svg',
    apple: '/icon.svg',
  },
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#8B6F47' }, // Brown theme color
    { media: '(prefers-color-scheme: dark)', color: '#8B6F47' },
  ],
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'GroceryHub',
  },
  openGraph: {
    title: 'GroceryHub',
    description: 'Your smart grocery companion',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=PT+Sans:ital,wght@0,400;0,700&display=swap" rel="stylesheet" />
        <meta name="theme-color" content="#8B6F47" />
        <meta name="msapplication-TileColor" content="#8B6F47" />
      </head>
      <body className="font-body antialiased h-full bg-background">
        <AuthProvider>
          {children}
          <Toaster />
        </AuthProvider>
      </body>
    </html>
  );
}
