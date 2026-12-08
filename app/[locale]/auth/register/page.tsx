'use client';

import { useTranslations, useLocale } from 'next-intl';
import Link from 'next/link';

export default function RegisterPage() {
  const t = useTranslations('auth');
  const tNav = useTranslations('nav');
  const locale = useLocale();

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center">
          <div className="mx-auto h-14 w-14 rounded-2xl bg-brand-gradient flex items-center justify-center text-2xl font-bold">
            G
          </div>
          <h1 className="mt-4 text-2xl font-bold">{t('registerTitle')}</h1>
          <p className="mt-1 text-brand-muted text-sm">GAMEVERSE — Every Gamer Has a Place</p>
        </div>

        <form className="card space-y-4">
          <div>
            <label className="text-sm text-brand-muted">{t('username')}</label>
            <input type="text" className="input mt-1" placeholder="gamer_name" />
          </div>
          <div>
            <label className="text-sm text-brand-muted">{t('email')}</label>
            <input type="email" className="input mt-1" placeholder="email@example.com" />
          </div>
          <div>
            <label className="text-sm text-brand-muted">{t('password')}</label>
            <input type="password" className="input mt-1" placeholder="••••••••" />
          </div>
          <div>
            <label className="text-sm text-brand-muted">{t('confirmPassword')}</label>
            <input type="password" className="input mt-1" placeholder="••••••••" />
          </div>
          <button type="submit" className="btn-primary w-full">
            {t('registerButton')}
          </button>
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-brand-border" />
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="bg-brand-card px-2 text-brand-muted">yoki</span>
            </div>
          </div>
          <button type="button" className="btn-outline w-full">
            {t('loginWithGoogle')}
          </button>
        </form>

        <p className="text-center text-sm text-brand-muted">
          {t('hasAccount')}{' '}
          <Link href={`/${locale}/auth/login`} className="text-brand-primary hover:underline">
            {tNav('login')}
          </Link>
        </p>
      </div>
    </div>
  );
}
