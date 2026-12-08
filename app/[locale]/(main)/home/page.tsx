'use client';

import { useTranslations } from 'next-intl';
import { Trophy, Users, Flame, Plus } from 'lucide-react';

export default function HomePage() {
  const t = useTranslations('home');
  const tCommon = useTranslations('common');

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Welcome */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold md:text-3xl">{t('welcome')} 👋</h1>
          <p className="mt-1 text-brand-muted">{tCommon('slogan')}</p>
        </div>
        <button className="btn-primary flex items-center gap-2">
          <Plus size={18} />
          <span className="hidden sm:inline">{t('createPost')}</span>
        </button>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Main Feed */}
        <div className="lg:col-span-2 space-y-4">
          {/* Create post box */}
          <div className="card">
            <textarea
              placeholder={t('whatsOnMind')}
              className="input min-h-[80px] resize-none border-0 bg-transparent focus:ring-0"
            />
            <div className="mt-3 flex justify-end">
              <button className="btn-primary text-sm">{t('createPost')}</button>
            </div>
          </div>

          {/* Posts */}
          <h2 className="text-lg font-semibold">{t('recentPosts')}</h2>
          
          {[1, 2, 3].map((i) => (
            <article key={i} className="card space-y-3">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-brand-gradient flex items-center justify-center text-sm font-bold">
                  G{i}
                </div>
                <div>
                  <p className="font-medium">Gamer_{i}00</p>
                  <p className="text-xs text-brand-muted">2 soat oldin</p>
                </div>
              </div>
              <p className="text-sm leading-relaxed">
                Bugun yangi turnirda ishtirok etdim! Jamoa bilan ajoyib o&apos;ynadik. 
                Keyingi hafta yana qatnashamiz 🔥
              </p>
              <div className="flex items-center gap-4 text-sm text-brand-muted">
                <button className="hover:text-brand-primary transition-colors">❤️ 24</button>
                <button className="hover:text-brand-secondary transition-colors">💬 8</button>
                <button className="hover:text-white transition-colors">↗ Share</button>
              </div>
            </article>
          ))}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Active Tournaments */}
          <div className="card">
            <div className="flex items-center gap-2 mb-4">
              <Trophy size={18} className="text-brand-primary" />
              <h3 className="font-semibold">{t('activeTournaments')}</h3>
            </div>
            <div className="space-y-3">
              {[1, 2].map((i) => (
                <div key={i} className="rounded-lg bg-brand-background p-3 hover:bg-brand-border/50 transition-colors cursor-pointer">
                  <p className="font-medium text-sm">Valorant Weekly Cup #{i}</p>
                  <p className="text-xs text-brand-muted mt-1">32 ishtirokchi · 500,000 so&apos;m</p>
                </div>
              ))}
            </div>
          </div>

          {/* Recommended Gamers */}
          <div className="card">
            <div className="flex items-center gap-2 mb-4">
              <Users size={18} className="text-brand-secondary" />
              <h3 className="font-semibold">{t('recommendedGamers')}</h3>
            </div>
            <div className="space-y-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="h-8 w-8 rounded-full bg-brand-card border border-brand-border flex items-center justify-center text-xs">
                      P{i}
                    </div>
                    <div>
                      <p className="text-sm font-medium">ProGamer{i}</p>
                      <p className="text-xs text-brand-muted">Level {20 + i}</p>
                    </div>
                  </div>
                  <button className="text-xs btn-outline py-1 px-2">Follow</button>
                </div>
              ))}
            </div>
          </div>

          {/* Hot Updates */}
          <div className="card">
            <div className="flex items-center gap-2 mb-4">
              <Flame size={18} className="text-orange-500" />
              <h3 className="font-semibold">{t('updates')}</h3>
            </div>
            <ul className="space-y-2 text-sm text-brand-muted">
              <li>• Yangi achievement tizimi ishga tushdi</li>
              <li>• Mobile Legends turniri ochildi</li>
              <li>• Pro obuna endi mavjud</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
