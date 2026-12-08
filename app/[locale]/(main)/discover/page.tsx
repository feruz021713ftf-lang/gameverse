'use client';

import { useTranslations } from 'next-intl';
import { Search, Filter, Gamepad2 } from 'lucide-react';

export default function DiscoverPage() {
  const t = useTranslations('discover');

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold md:text-3xl">{t('title')}</h1>
        <p className="mt-1 text-brand-muted">Gamerlar, o&apos;yinlar va jamoalarni toping</p>
      </div>

      {/* Search */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-muted" size={18} />
          <input
            type="text"
            placeholder={t('searchGamers')}
            className="input pl-10"
          />
        </div>
        <button className="btn-outline flex items-center gap-2">
          <Filter size={18} />
          {t('filterByGame')}
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2">
        {['Valorant', 'CS2', 'Mobile Legends', 'Dota 2', 'PUBG', 'Fortnite'].map((game) => (
          <button
            key={game}
            className="badge bg-brand-card border border-brand-border text-brand-muted hover:border-brand-primary hover:text-brand-primary transition-colors cursor-pointer"
          >
            {game}
          </button>
        ))}
      </div>

      {/* Popular Games */}
      <section>
        <h2 className="mb-4 text-lg font-semibold flex items-center gap-2">
          <Gamepad2 size={20} className="text-brand-primary" />
          {t('popularGames')}
        </h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {['Valorant', 'CS2', 'MLBB', 'Dota 2', 'PUBG', 'LoL'].map((game, i) => (
            <div
              key={game}
              className="card flex flex-col items-center gap-2 p-4 hover:border-brand-primary transition-colors cursor-pointer"
            >
              <div className="h-16 w-16 rounded-xl bg-brand-gradient flex items-center justify-center text-2xl font-bold">
                {game[0]}
              </div>
              <p className="text-sm font-medium text-center">{game}</p>
              <p className="text-xs text-brand-muted">{1200 + i * 300} o&apos;yinchi</p>
            </div>
          ))}
        </div>
      </section>

      {/* Top Players */}
      <section>
        <h2 className="mb-4 text-lg font-semibold">{t('topPlayers')}</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="card flex items-center gap-3 hover:border-brand-secondary transition-colors cursor-pointer">
              <div className="h-12 w-12 rounded-full bg-brand-card border-2 border-brand-primary flex items-center justify-center font-bold">
                {i + 1}
              </div>
              <div className="flex-1">
                <p className="font-medium">TopPlayer_{i + 1}</p>
                <p className="text-xs text-brand-muted">Level {30 + i * 2} · {5000 + i * 500} XP</p>
              </div>
              <button className="btn-outline text-xs py-1.5 px-3">Follow</button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
