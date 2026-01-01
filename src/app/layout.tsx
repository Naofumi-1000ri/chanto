import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'ちゃんと',
  description: 'ちゃんとしすぎて、いつも同じ役回りを引き受けてきた人のための設計図',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
