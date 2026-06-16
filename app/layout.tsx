import type {Metadata} from 'next';
import { Playfair_Display, Poppins } from 'next/font/google';
import './globals.css';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
});

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-poppins',
});

export const metadata: Metadata = {
  title: 'La Bella Unisex Salon | Luxury Beauty & Hair Services',
  description: 'Experience premium beauty, hair, makeup, skincare, and grooming services at La Bella Unisex Salon.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${playfair.variable} ${poppins.variable}`}>
      <body className="font-sans antialiased text-brand-text bg-brand-bg relative min-h-screen" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
