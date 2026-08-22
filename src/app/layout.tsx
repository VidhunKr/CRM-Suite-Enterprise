import type { Metadata } from 'next';
import './globals.css';
import ReactQueryProvider from '@/providers/query-provider';
import { Toaster } from 'sonner';

import '@fortawesome/fontawesome-svg-core/styles.css';
import { config } from '@fortawesome/fontawesome-svg-core';
config.autoAddCss = false;

export const metadata: Metadata = {
  title: 'Advanced CRM Dashboard',
  description: 'Professional Customer Relationship Management Dashboard',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body className="bg-gray-50 text-gray-900 min-h-screen antialiased" style={{ fontFamily: 'Inter, sans-serif' }} suppressHydrationWarning>
        <ReactQueryProvider>
          {children}
          <Toaster position="top-right" richColors closeButton />
        </ReactQueryProvider>
      </body>
    </html>
  );
}
