import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'AutoLocation - Location et Vente de Voitures au Sénégal',
  description: 'Trouvez votre véhicule idéal au Sénégal. Location et vente de voitures de qualité avec des prix compétitifs et un service exceptionnel.',
  keywords: 'location voiture Sénégal, vente voiture Dakar, auto location, véhicule Sénégal',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body className={inter.className}>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}