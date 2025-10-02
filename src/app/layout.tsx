import type { Metadata } from 'next';
import './globals.css';
import { Orbitron } from 'next/font/google';
import { FirebaseClientProvider } from '@/firebase';

const orbitron = Orbitron({
  subsets: ['latin'],
  variable: '--font-orbitron',
});

export const metadata: Metadata = {
  title: 'Quizetra Game',
  description: 'The Ultimate Quiz Arena',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${orbitron.variable} font-headline antialiased`}>
        <FirebaseClientProvider>{children}</FirebaseClientProvider>
      </body>
    </html>
  );
}
