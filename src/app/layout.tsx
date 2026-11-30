import type { Metadata } from 'next';
import { assetPath } from '../content/paths';
import './globals.css';

export const metadata: Metadata = {
  title: 'eBridge | Cross-Chain Project and Service Status',
  description: 'Explore the eBridge open-source cross-chain project, documentation, audit reports, and official service status.',
  icons: { icon: assetPath('/brand/favicon.png') },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
