'use client';

import { useTranslations } from 'next-intl';
import { Users, Plus, Search } from 'lucide-react';

export default function SquadsPage() {
  const t = useTranslations('squads');

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold md:text-3xl">{t('title')}</h1>
          <p className="mt-1 text-brand-muted">{t('findTeammates')}</p>
        </div>
        <button className="btn-primary flex items-center gap-2">
          <Plus size={18} />
          {t('createSquad')}
        </button>
      </div>

      {/* Search & Filters */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-muted" size={18} />
          <input type="text" placeholder={t('squadName')} className="input pl-10" />
        </div>
        <select className="input w-full sm:w-48">
          <option value="">{t('game')}</option>
          <option>Valorant</option>
          <option>CS2</option>
          <option>Mobile Legends</option>
          <option>Dota 2</option>
        </select>
        <select className="input w-full sm:w-40">
          <option value="">{t('rank')}</option>
          <option>Iron</option>
          <option>Bronze</option>
          <option>Silver</option>
          <option>Gold</option>
          <option>Platinum+</option>
        </select>
      </div>

      {/* Squads Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="card hover:border-brand-primary transition-all cursor-pointer group">
            <div className="flex items-start gap-3">
              <div className="h-14 w-14 rounded-xl bg-brand-gradient flex items-center justify-center text-xl font-bold shrink-0">
                S{i + 1}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold truncate group-hover:text-brand-primary transition-colors">
                  Squad Phoenix {i + 1}
                </h3>
                <p className="text-xs text-brand-muted mt-0.5">Valorant · Gold+</p>
                <p className="text-sm text-brand-muted mt-2 line-clamp-2">
                  Faol jamoa. Ranked va turnirlarda o&apos;ynaymiz. Jiddiy o&apos;yinchilar kerak.
                </p>
              </div>
            </div>
            <div className="mt-4 flex items-center justify-between">
              <div className="flex items-center gap-1 text-sm text-brand-muted">
                <Users size={16} />
                <span>{3 + (i % 3)}/5 {t('members')}</span>
              </div>
              <button className="btn-secondary text-xs py-1.5 px-3">
                {t('joinSquad')}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
