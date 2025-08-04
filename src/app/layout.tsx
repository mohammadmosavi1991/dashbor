import '@/styles/globals.scss';
import React from 'react';

export const metadata = {
  title: 'Auth Flow',
  description: 'Simple login with dashboard'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}