import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'GAMEVERSE — Every Gamer Has a Place',
  description: 'Professional gaming platform for discovering players, finding teammates, joining tournaments and building your gaming identity.',
  keywords: ['gaming', 'esports', 'tournaments', 'squads', 'uzbekistan', 'gameverse'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
