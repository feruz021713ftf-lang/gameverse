'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTranslations, useLocale } from 'next-intl';
import {
  Home,
  Compass,
  Users,
  Trophy,
  BarChart3,
  User,
  Settings,
  Bell,
  MessageSquare,
  Menu,
  X,
  Globe,
} from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils/cn';

const navItems = [
  { key: 'home', href: '/home', icon: Home },
  { key: 'discover', href: '/discover', icon: Compass },
  { key: 'squads', href: '/squads', icon: Users },
  { key: 'tournaments', href: '/tournaments', icon: Trophy },
  { key: 'leaderboard', href: '/leaderboard', icon: BarChart3 },
  { key: 'profile', href: '/profile', icon: User },
  { key: 'settings', href: '/settings', icon: Settings },
] as const;

export default function Header() {
  const t = useTranslations('nav');
  const locale = useLocale();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const switchLocale = locale === 'uz' ? 'en' : 'uz';
  const currentPath = pathname.replace(`/${locale}`, '') || '/home';

  return (
    <header className="sticky top-0 z-50 border-b border-brand-border bg-brand-background/95 backdrop-blur supports-[backdrop-filter]:bg-brand-background/80">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        {/* Logo */}
        <Link href={`/${locale}/home`} className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-gradient">
            <span className="text-lg font-bold text-white">G</span>
          </div>
          <span className="hidden text-xl font-bold tracking-tight sm:block">
            GAMEVERSE
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname.includes(item.href);
            return (
              <Link
                key={item.key}
                href={`/${locale}${item.href}`}
                className={cn(
                  'flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-brand-primary/20 text-brand-primary'
                    : 'text-brand-muted hover:bg-brand-card hover:text-white'
                )}
              >
                <Icon size={18} />
                <span className="hidden lg:inline">{t(item.key)}</span>
              </Link>
            );
          })}
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-2">
          {/* Language switcher */}
          <Link
            href={`/${switchLocale}${currentPath}`}
            className="flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-sm text-brand-muted hover:bg-brand-card hover:text-white transition-colors"
          >
            <Globe size={18} />
            <span className="uppercase font-medium">{switchLocale}</span>
          </Link>

          <button className="rounded-lg p-2 text-brand-muted hover:bg-brand-card hover:text-white transition-colors">
            <Bell size={20} />
          </button>
          <button className="rounded-lg p-2 text-brand-muted hover:bg-brand-card hover:text-white transition-colors">
            <MessageSquare size={20} />
          </button>

          {/* Mobile menu button */}
          <button
            className="rounded-lg p-2 text-brand-muted hover:bg-brand-card md:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <nav className="border-t border-brand-border bg-brand-card md:hidden">
          <div className="grid grid-cols-2 gap-1 p-3">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname.includes(item.href);
              return (
                <Link
                  key={item.key}
                  href={`/${locale}${item.href}`}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    'flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium',
                    isActive
                      ? 'bg-brand-primary/20 text-brand-primary'
                      : 'text-brand-muted hover:bg-brand-background'
                  )}
                >
                  <Icon size={18} />
                  {t(item.key)}
                </Link>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
