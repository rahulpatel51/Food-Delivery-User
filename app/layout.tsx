import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'FEASTO Online Food Delivery',
  description: 'Online food delivery service',
  keywords: 'food delivery, online food, restaurant, order food',
  authors: [{ name: 'Rahul Patel', url: 'https://feasto.com' }],
  icons: {
    icon: '/images/feasto-logo.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning={true}>
      <body>{children}</body>
    </html>
  );
}