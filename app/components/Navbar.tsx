'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';
import type { User } from '@supabase/supabase-js';
import AuthModal from './AuthModal';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'Buy' | 'Rent' | 'Sell' | 'Saved Homes'>('Buy');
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

  const navItems: Array<'Buy' | 'Rent' | 'Sell' | 'Saved Homes'> = ['Buy', 'Rent', 'Sell', 'Saved Homes'];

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
                const isActive = activeTab === item;
                return (
                  <button
                    key={item}
                    onClick={() => setActiveTab(item)}
                    className={`font-medium text-sm px-1 py-1 transition-all ${
                      isActive
                        ? 'text-mosque border-b-2 border-mosque'
                        : 'text-nordic-dark/70 hover:text-nordic-dark hover:border-b-2 hover:border-nordic-dark/20'
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center space-x-6">
              <button
                aria-label="Search"
                className="text-nordic-dark hover:text-mosque dark:text-gray-400 dark:hover:text-white transition-colors"
              >
                <span className="material-icons">search</span>
              </button>
              <button
                aria-label="Notifications"
                className="text-nordic-dark hover:text-mosque dark:text-gray-400 dark:hover:text-white transition-colors relative"
              >
                <span className="material-icons">notifications_none</span>
                <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full border-2 border-background-light dark:border-background-dark"></span>
              </button>

              {/* User / Login Section */}
              {user ? (
                <button
                  onClick={() => setAuthModalOpen(true)}
                  aria-label="User Profile"
                  className="flex items-center gap-2 pl-2 border-l border-nordic-dark/10 dark:border-white/10 ml-2"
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
              ) : (
                <div className="flex items-center gap-2 pl-2 border-l border-nordic-dark/10 dark:border-white/10 ml-2">
                  <button
                    onClick={() => setAuthModalOpen(true)}
                    className="px-4 py-2 text-sm font-medium text-nordic-dark dark:text-white hover:text-mosque transition-colors"
                  >
                    Iniciar Sesión
                  </button>
                  <Link
                    href="/login"
                    className="hidden sm:inline-flex px-4 py-2 text-sm font-medium bg-nordic-dark dark:bg-white text-white dark:text-nordic-dark rounded-xl hover:opacity-90 transition-opacity shadow-sm"
                  >
                    Acceder
                  </Link>
                </div>
              )}

              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden text-nordic-dark dark:text-white focus:outline-none"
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
            mobileMenuOpen ? 'max-h-60 opacity-100 py-2' : 'max-h-0 opacity-0 py-0'
          }`}
        >
          <div className="px-4 space-y-1">
            {navItems.map((item) => {
              const isActive = activeTab === item;
              return (
                <button
                  key={item}
                  onClick={() => {
                    setActiveTab(item);
                    setMobileMenuOpen(false);
                  }}
                  className={`block w-full text-left px-3 py-2 rounded-md text-base font-medium transition-colors ${
                    isActive
                      ? 'text-mosque bg-mosque/10'
                      : 'text-nordic-dark hover:bg-black/5 dark:text-white dark:hover:bg-white/5'
                  }`}
                >
                  {item}
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Auth Modal */}
      <AuthModal isOpen={authModalOpen} onClose={() => setAuthModalOpen(false)} />
    </>
  );
}
