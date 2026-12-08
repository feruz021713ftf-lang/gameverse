'use client';

import { useTranslations } from 'next-intl';
import { Trophy, Calendar, Users, Coins } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils/cn';

export default function TournamentsPage() {
  const t = useTranslations('tournaments');
  const [activeTab, setActiveTab] = useState<'active' | 'upcoming' | 'past'>('active');

  const tabs = [
    { key: 'active' as const, label: t('active') },
    { key: 'upcoming' as const, label: t('upcoming') },
    { key: 'past' as const, label: t('past') },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold md:text-3xl">{t('title')}</h1>
        <p className="mt-1 text-brand-muted">Turnirlarga qo&apos;shiling va g&apos;olib bo&apos;ling</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-brand-border">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={cn(
              'px-4 py-2.5 text-sm font-medium border-b-2 transition-colors',
              activeTab === tab.key
                ? 'border-brand-primary text-brand-primary'
                : 'border-transparent text-brand-muted hover:text-white'
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tournament Cards */}
      <div className="grid gap-4 md:grid-cols-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="card overflow-hidden hover:border-brand-primary transition-all cursor-pointer group">
            {/* Cover */}
            <div className="h-32 bg-brand-gradient relative -mx-4 -mt-4 mb-4">
              <div className="absolute inset-0 bg-black/30" />
              <div className="absolute bottom-3 left-4">
                <span className="badge bg-brand-primary text-white">
                  {t('status.registration')}
                </span>
              </div>
            </div>

            <h3 className="text-lg font-semibold group-hover:text-brand-primary transition-colors">
              {i % 2 === 0 ? 'Valorant' : 'CS2'} Weekly Championship #{i + 1}
            </h3>
            <p className="text-sm text-brand-muted mt-1 line-clamp-2">
              Professional darajadagi turnir. Eng yaxshi jamoalar ishtirok etadi.
            </p>

            <div className="mt-4 grid grid-cols-3 gap-3 text-sm">
              <div className="flex items-center gap-1.5 text-brand-muted">
                <Coins size={16} className="text-yellow-500" />
                <span>1,000,000 so&apos;m</span>
              </div>
              <div className="flex items-center gap-1.5 text-brand-muted">
                <Users size={16} />
                <span>24/32</span>
              </div>
              <div className="flex items-center gap-1.5 text-brand-muted">
                <Calendar size={16} />
                <span>15 Dek</span>
              </div>
            </div>

            <div className="mt-4 flex gap-2">
              <button className="btn-primary flex-1 text-sm">{t('register')}</button>
              <button className="btn-outline text-sm">{t('bracket')}</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
