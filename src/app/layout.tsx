import type { Metadata } from 'next';
import './globals.css';
import { notice } from './notice';

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

export const metadata: Metadata = {
  title: 'eBridge | Service Suspended',
  description: `${notice.description} ${notice.instruction}`,
  icons: { icon: `${basePath}/brand/favicon.png` },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
