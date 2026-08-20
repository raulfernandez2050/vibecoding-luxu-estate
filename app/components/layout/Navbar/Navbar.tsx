'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useTranslation } from '@/lib/i18n/LanguageContext';
import LanguageSelector from '../LanguageSelector/LanguageSelector';
import { supabase } from '@/lib/supabase';
import type { User } from '@supabase/supabase-js';
import AuthModal from '@/app/components/AuthModal';

export default function Navbar() {
  const { t } = useTranslation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<string>('buy');
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    supabase.auth.getUser().then(({ data: { user } }) => {
      setUser(user);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  const navItems = [
    { key: 'buy', label: t('navbar.buy') },
    { key: 'rent', label: t('navbar.rent') },
    { key: 'sell', label: t('navbar.sell') },
    { key: 'savedHomes', label: t('navbar.savedHomes') },
  ];

  return (
    <>
      <nav className="sticky top-0 z-50 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md border-b border-nordic-dark/10 dark:border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <Link href="/" className="flex-shrink-0 flex items-center gap-2 cursor-pointer">
              <div className="w-8 h-8 rounded-lg bg-nordic-dark flex items-center justify-center">
                <span className="material-icons text-white text-lg">apartment</span>
              </div>
              <span className="text-xl font-semibold tracking-tight text-nordic-dark dark:text-white">
                LuxeEstate
              </span>
            </Link>

            <div className="hidden md:flex items-center space-x-8">
              {navItems.map((item) => {
                const isActive = activeTab === item.key;
                return (
                  <button
                    key={item.key}
                    onClick={() => setActiveTab(item.key)}
                    className={`font-medium text-sm px-1 py-1 transition-all cursor-pointer ${
                      isActive
                        ? 'text-mosque border-b-2 border-mosque'
                        : 'text-nordic-dark/70 hover:text-nordic-dark hover:border-b-2 hover:border-nordic-dark/20'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center space-x-4 sm:space-x-5">
              {/* Language Selector Component */}
              <LanguageSelector />

              <button
                aria-label={t('navbar.search')}
                className="text-nordic-dark hover:text-mosque dark:text-gray-400 dark:hover:text-white transition-colors cursor-pointer"
              >
                <span className="material-icons">search</span>
              </button>
              <button
                aria-label={t('navbar.notifications')}
                className="text-nordic-dark hover:text-mosque dark:text-gray-400 dark:hover:text-white transition-colors relative cursor-pointer"
              >
                <span className="material-icons">notifications_none</span>
                <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full border-2 border-background-light dark:border-background-dark"></span>
              </button>

              {/* User Profile / Login */}
              {user ? (
                <div className="relative group pl-2 border-l border-nordic-dark/10 dark:border-white/10">
                  <button
                    onClick={() => setAuthModalOpen(true)}
                    aria-label={t('navbar.profile')}
                    className="flex items-center gap-2 cursor-pointer"
                  >
                    <div className="w-9 h-9 rounded-full bg-gray-200 overflow-hidden ring-2 ring-mosque/50 hover:ring-mosque transition-all">
                      {user.user_metadata?.avatar_url ? (
                        <img
                          alt={user.user_metadata?.full_name || 'Profile'}
                          className="w-full h-full object-cover"
                          src={user.user_metadata.avatar_url}
                        />
                      ) : (
                        <div className="w-full h-full bg-mosque text-white flex items-center justify-center font-semibold text-xs">
                          {(user.email?.[0] || 'U').toUpperCase()}
                        </div>
                      )}
                    </div>
                  </button>
                  {/* Sign-out dropdown */}
                  <div className="absolute right-0 top-full mt-2 w-44 bg-white dark:bg-nordic-dark border border-gray-100 dark:border-white/10 rounded-xl shadow-lg py-1 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-150 z-50">
                    <div className="px-3 py-2 border-b border-gray-100 dark:border-white/10">
                      <p className="text-xs font-medium text-nordic-dark dark:text-white truncate">{user.user_metadata?.full_name || user.email}</p>
                    </div>
                    <button
                      onClick={async () => { await supabase.auth.signOut(); setUser(null); }}
                      className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors"
                    >
                      <span className="material-icons text-base">logout</span>
                      {t('navbar.signOut')}
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex items-center gap-2 pl-2 border-l border-nordic-dark/10 dark:border-white/10">
                  <button
                    onClick={() => setAuthModalOpen(true)}
                    className="px-4 py-2 text-sm font-semibold bg-nordic-dark dark:bg-white text-white dark:text-nordic-dark rounded-xl hover:opacity-90 transition-opacity shadow-sm cursor-pointer"
                  >
                    {t('navbar.signIn')}
                  </button>
                </div>
              )}

              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden text-nordic-dark dark:text-white focus:outline-none cursor-pointer"
                aria-label="Toggle mobile menu"
              >
                <span className="material-icons">{mobileMenuOpen ? 'close' : 'menu'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile navigation */}
        <div
          className={`md:hidden border-t border-nordic-dark/5 bg-background-light dark:bg-background-dark overflow-hidden transition-all duration-300 ${
            mobileMenuOpen ? 'max-h-72 opacity-100 py-3' : 'max-h-0 opacity-0 py-0'
          }`}
        >
          <div className="px-4 space-y-1">
            {navItems.map((item) => {
              const isActive = activeTab === item.key;
              return (
                <button
                  key={item.key}
                  onClick={() => {
                    setActiveTab(item.key);
                    setMobileMenuOpen(false);
                  }}
                  className={`block w-full text-left px-3 py-2 rounded-md text-base font-medium transition-colors cursor-pointer ${
                    isActive
                      ? 'text-mosque bg-mosque/10'
                      : 'text-nordic-dark hover:bg-black/5 dark:text-white dark:hover:bg-white/5'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Modal de inicio de sesión */}
      <AuthModal isOpen={authModalOpen} onClose={() => setAuthModalOpen(false)} />
    </>
  );
}

