'use client';

import { useTranslations } from 'next-intl';
import { Trophy, Award, Calendar, MapPin, Edit, Gamepad2 } from 'lucide-react';

export default function ProfilePage() {
  const t = useTranslations('profile');
  const tAch = useTranslations('achievements');

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Cover + Avatar */}
      <div className="relative">
        <div className="h-40 sm:h-52 rounded-xl bg-brand-gradient" />
        <div className="absolute -bottom-12 left-6 flex items-end gap-4">
          <div className="h-24 w-24 rounded-2xl border-4 border-brand-background bg-brand-card flex items-center justify-center text-3xl font-bold shadow-xl">
            GV
          </div>
        </div>
        <button className="absolute bottom-3 right-3 btn-outline text-sm flex items-center gap-1.5">
          <Edit size={16} />
          {t('editProfile')}
        </button>
      </div>

      {/* Profile Info */}
      <div className="pt-14 space-y-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold">ProGamer_UZ</h1>
            <span className="badge bg-brand-primary/20 text-brand-primary">PRO</span>
          </div>
          <p className="text-brand-muted text-sm mt-0.5">{t('gamerId')}: GV8A2F9C1E</p>
        </div>

        <p className="text-sm max-w-2xl">
          Professional Valorant player from Uzbekistan. Looking for serious teammates. 
          Always grinding ranked 🔥
        </p>

        <div className="flex flex-wrap gap-4 text-sm text-brand-muted">
          <span className="flex items-center gap-1.5">
            <MapPin size={16} /> Uzbekistan
          </span>
          <span className="flex items-center gap-1.5">
            <Calendar size={16} /> {t('joined')}: Yanvar 2025
          </span>
          <span className="flex items-center gap-1.5">
            <Trophy size={16} className="text-brand-primary" /> Level 28
          </span>
        </div>

        <div className="flex gap-6 text-sm">
          <div>
            <span className="font-bold text-white">1,248</span>{' '}
            <span className="text-brand-muted">{t('followers')}</span>
          </div>
          <div>
            <span className="font-bold text-white">342</span>{' '}
            <span className="text-brand-muted">{t('following')}</span>
          </div>
          <div>
            <span className="font-bold text-brand-primary">12,450</span>{' '}
            <span className="text-brand-muted">XP</span>
          </div>
        </div>
      </div>

      {/* XP Progress */}
      <div className="card">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium">Level 28</span>
          <span className="text-sm text-brand-muted">12,450 / 15,000 XP</span>
        </div>
        <div className="h-2 rounded-full bg-brand-background overflow-hidden">
          <div className="h-full w-[83%] bg-brand-gradient rounded-full" />
        </div>
      </div>

      {/* Favorite Games */}
      <section>
        <h2 className="text-lg font-semibold mb-3 flex items-center gap-2">
          <Gamepad2 size={20} className="text-brand-secondary" />
          {t('favoriteGames')}
        </h2>
        <div className="flex flex-wrap gap-3">
          {['Valorant', 'CS2', 'Mobile Legends'].map((game) => (
            <div key={game} className="card flex items-center gap-3 py-2.5 px-4">
              <div className="h-10 w-10 rounded-lg bg-brand-gradient flex items-center justify-center font-bold text-sm">
                {game[0]}
              </div>
              <div>
                <p className="font-medium text-sm">{game}</p>
                <p className="text-xs text-brand-muted">Immortal · 890 soat</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Achievements */}
      <section>
        <h2 className="text-lg font-semibold mb-3 flex items-center gap-2">
          <Award size={20} className="text-yellow-500" />
          {t('achievements')}
        </h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
          {[
            { name: 'First Blood', unlocked: true },
            { name: 'Tournament Winner', unlocked: true },
            { name: 'Squad Leader', unlocked: true },
            { name: '100 Matches', unlocked: false },
            { name: 'Pro Status', unlocked: false },
            { name: 'Community Star', unlocked: true },
          ].map((ach, i) => (
            <div
              key={i}
              className={`card text-center p-4 ${!ach.unlocked ? 'opacity-40' : ''}`}
            >
              <div className={`mx-auto h-12 w-12 rounded-full flex items-center justify-center text-xl ${
                ach.unlocked ? 'bg-brand-primary/20' : 'bg-brand-card'
              }`}>
                {ach.unlocked ? '🏆' : '🔒'}
              </div>
              <p className="mt-2 text-sm font-medium">{ach.name}</p>
              <p className="text-xs text-brand-muted mt-0.5">
                {ach.unlocked ? tAch('unlocked') : tAch('locked')}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Tournament History */}
      <section>
        <h2 className="text-lg font-semibold mb-3">{t('tournamentHistory')}</h2>
        <div className="card p-0 overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-brand-background text-brand-muted">
              <tr>
                <th className="px-4 py-3 text-left">Turnir</th>
                <th className="px-4 py-3 text-left">O&apos;yin</th>
                <th className="px-4 py-3 text-left">Natija</th>
                <th className="px-4 py-3 text-right">Sana</th>
              </tr>
            </thead>
            <tbody>
              {[
                { name: 'Valorant Weekly #12', game: 'Valorant', result: '2-o\'rin', date: '28 Nov' },
                { name: 'CS2 Open Cup', game: 'CS2', result: 'G\'olib', date: '15 Nov' },
                { name: 'MLBB Clash', game: 'MLBB', result: '4-o\'rin', date: '02 Nov' },
              ].map((row, i) => (
                <tr key={i} className="border-t border-brand-border">
                  <td className="px-4 py-3 font-medium">{row.name}</td>
                  <td className="px-4 py-3 text-brand-muted">{row.game}</td>
                  <td className="px-4 py-3">
                    <span className={row.result.includes('G') ? 'text-green-400' : 'text-brand-muted'}>
                      {row.result}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right text-brand-muted">{row.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
