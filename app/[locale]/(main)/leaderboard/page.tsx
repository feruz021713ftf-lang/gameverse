'use client';

import { useTranslations } from 'next-intl';
import { Trophy, Medal } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils/cn';

export default function LeaderboardPage() {
  const t = useTranslations('leaderboard');
  const [period, setPeriod] = useState<'weekly' | 'monthly' | 'allTime'>('weekly');

  const periods = [
    { key: 'weekly' as const, label: t('weekly') },
    { key: 'monthly' as const, label: t('monthly') },
    { key: 'allTime' as const, label: t('allTime') },
  ];

  const getMedalColor = (rank: number) => {
    if (rank === 1) return 'text-yellow-400';
    if (rank === 2) return 'text-gray-300';
    if (rank === 3) return 'text-amber-600';
    return 'text-brand-muted';
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold md:text-3xl flex items-center gap-2">
          <Trophy className="text-brand-primary" />
          {t('title')}
        </h1>
        <p className="mt-1 text-brand-muted">{t('topGamers')}</p>
      </div>

      {/* Period Tabs */}
      <div className="flex gap-2">
        {periods.map((p) => (
          <button
            key={p.key}
            onClick={() => setPeriod(p.key)}
            className={cn(
              'px-4 py-2 rounded-lg text-sm font-medium transition-colors',
              period === p.key
                ? 'bg-brand-primary text-white'
                : 'bg-brand-card text-brand-muted hover:text-white'
            )}
          >
            {p.label}
          </button>
        ))}
      </div>

      {/* Top 3 */}
      <div className="grid gap-4 sm:grid-cols-3">
        {[2, 1, 3].map((rank) => (
          <div
            key={rank}
            className={cn(
              'card text-center',
              rank === 1 && 'border-brand-primary sm:order-2 sm:-mt-4 sm:mb-4'
            )}
          >
            <Medal className={cn('mx-auto mb-2', getMedalColor(rank))} size={rank === 1 ? 40 : 32} />
            <div className={cn(
              'mx-auto rounded-full bg-brand-gradient flex items-center justify-center font-bold',
              rank === 1 ? 'h-20 w-20 text-2xl' : 'h-16 w-16 text-xl'
            )}>
              #{rank}
            </div>
            <p className="mt-3 font-semibold">Champion_{rank}</p>
            <p className="text-sm text-brand-muted">Level {40 - rank * 2}</p>
            <p className="mt-1 text-brand-primary font-bold">{15000 - rank * 1500} XP</p>
          </div>
        ))}
      </div>

      {/* Full Ranking */}
      <div className="card overflow-hidden p-0">
        <table className="w-full text-sm">
          <thead className="bg-brand-background text-brand-muted">
            <tr>
              <th className="px-4 py-3 text-left font-medium">{t('rank')}</th>
              <th className="px-4 py-3 text-left font-medium">Gamer</th>
              <th className="px-4 py-3 text-left font-medium">{t('level')}</th>
              <th className="px-4 py-3 text-right font-medium">{t('xp')}</th>
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: 10 }).map((_, i) => (
              <tr key={i} className="border-t border-brand-border hover:bg-brand-background/50 transition-colors">
                <td className="px-4 py-3 font-medium">{i + 4}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <div className="h-8 w-8 rounded-full bg-brand-card border border-brand-border flex items-center justify-center text-xs">
                      {i + 4}
                    </div>
                    <span>Player_{i + 4}</span>
                  </div>
                </td>
                <td className="px-4 py-3">{25 + i}</td>
                <td className="px-4 py-3 text-right font-medium text-brand-primary">
                  {(8000 - i * 400).toLocaleString()} XP
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
