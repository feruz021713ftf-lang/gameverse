'use client';

import { useTranslations, useLocale } from 'next-intl';
import { useRouter, usePathname } from 'next/navigation';
import { Globe, User, Shield, Bell, Palette } from 'lucide-react';

export default function SettingsPage() {
  const t = useTranslations('settings');
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const switchLanguage = (newLocale: string) => {
    const newPath = pathname.replace(`/${locale}`, `/${newLocale}`);
    router.push(newPath);
  };

  return (
    <div className="space-y-8 animate-fade-in max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold md:text-3xl">{t('title')}</h1>
      </div>

      {/* Language */}
      <section className="card space-y-4">
        <div className="flex items-center gap-2">
          <Globe size={20} className="text-brand-primary" />
          <h2 className="font-semibold">{t('language')}</h2>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => switchLanguage('uz')}
            className={`flex-1 py-3 rounded-lg border text-sm font-medium transition-colors ${
              locale === 'uz'
                ? 'border-brand-primary bg-brand-primary/10 text-brand-primary'
                : 'border-brand-border text-brand-muted hover:border-brand-primary'
            }`}
          >
            O&apos;zbekcha
          </button>
          <button
            onClick={() => switchLanguage('en')}
            className={`flex-1 py-3 rounded-lg border text-sm font-medium transition-colors ${
              locale === 'en'
                ? 'border-brand-primary bg-brand-primary/10 text-brand-primary'
                : 'border-brand-border text-brand-muted hover:border-brand-primary'
            }`}
          >
            English
          </button>
        </div>
      </section>

      {/* Account */}
      <section className="card space-y-4">
        <div className="flex items-center gap-2">
          <User size={20} className="text-brand-secondary" />
          <h2 className="font-semibold">{t('account')}</h2>
        </div>
        <div className="space-y-3">
          <div>
            <label className="text-sm text-brand-muted">Email</label>
            <input type="email" defaultValue="gamer@example.com" className="input mt-1" disabled />
          </div>
          <div>
            <label className="text-sm text-brand-muted">Username</label>
            <input type="text" defaultValue="ProGamer_UZ" className="input mt-1" />
          </div>
          <button className="btn-primary text-sm">{t('saveChanges')}</button>
        </div>
      </section>

      {/* Privacy */}
      <section className="card space-y-4">
        <div className="flex items-center gap-2">
          <Shield size={20} className="text-green-400" />
          <h2 className="font-semibold">{t('privacy')}</h2>
        </div>
        <div className="space-y-3">
          {[
            'Profilimni hammaga ko\'rsatish',
            'Online holatimni ko\'rsatish',
            'Xabar yuborishga ruxsat',
          ].map((label, i) => (
            <label key={i} className="flex items-center justify-between cursor-pointer">
              <span className="text-sm">{label}</span>
              <input type="checkbox" defaultChecked className="h-4 w-4 accent-brand-primary" />
            </label>
          ))}
        </div>
      </section>

      {/* Notifications */}
      <section className="card space-y-4">
        <div className="flex items-center gap-2">
          <Bell size={20} className="text-yellow-400" />
          <h2 className="font-semibold">{t('notifications')}</h2>
        </div>
        <div className="space-y-3">
          {[
            t('emailNotifications'),
            t('pushNotifications'),
            t('tournamentAlerts'),
            t('squadInvites'),
          ].map((label, i) => (
            <label key={i} className="flex items-center justify-between cursor-pointer">
              <span className="text-sm">{label}</span>
              <input type="checkbox" defaultChecked={i < 3} className="h-4 w-4 accent-brand-primary" />
            </label>
          ))}
        </div>
      </section>

      {/* Security */}
      <section className="card space-y-4">
        <div className="flex items-center gap-2">
          <Palette size={20} className="text-purple-400" />
          <h2 className="font-semibold">{t('security')}</h2>
        </div>
        <button className="btn-outline text-sm w-full sm:w-auto">
          {t('changePassword')}
        </button>
        <button className="text-sm text-red-400 hover:text-red-300 transition-colors">
          {t('deleteAccount')}
        </button>
      </section>
    </div>
  );
}
