'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import type { User } from '@supabase/supabase-js';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AuthModal({ isOpen, onClose }: AuthModalProps) {
  const [loading, setLoading] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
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

  if (!isOpen) return null;

  const handleOAuthLogin = async (provider: 'google' | 'github') => {
    try {
      setLoading(provider);
      setError(null);
      const { error } = await supabase.auth.signInWithOAuth({
        provider,
        options: {
          redirectTo: `${window.location.origin}/auth/callback`,
        },
      });
      if (error) throw error;
    } catch (err: any) {
      setError(err.message || 'Error al intentar iniciar sesión');
      setLoading(null);
    }
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    setUser(null);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-md bg-white dark:bg-nordic-dark/95 border border-gray-100 dark:border-white/10 rounded-2xl shadow-2xl overflow-hidden p-6 sm:p-8">
        {/* Close button */}
        <button
          onClick={onClose}
          aria-label="Cerrar modal"
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 dark:hover:text-white transition-colors"
        >
          <span className="material-icons">close</span>
        </button>

        <div className="flex flex-col items-center text-center">
          <div className="w-12 h-12 rounded-xl bg-nordic-dark flex items-center justify-center shadow-lg mb-3">
            <span className="material-icons text-white text-2xl">apartment</span>
          </div>
          <h2 className="text-2xl font-bold text-nordic-dark dark:text-white">
            {user ? 'Tu Cuenta' : 'Bienvenido a LuxeEstate'}
          </h2>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 mb-6">
            {user
              ? 'Has iniciado sesión correctamente'
              : 'Accede a tus propiedades guardadas y servicios exclusivos'}
          </p>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg text-xs text-red-600 dark:text-red-400 text-center">
            {error}
          </div>
        )}

        {user ? (
          <div className="space-y-6 text-center">
            <div className="flex flex-col items-center gap-3">
              {user.user_metadata?.avatar_url ? (
                <img
                  src={user.user_metadata.avatar_url}
                  alt={user.user_metadata.full_name || 'User avatar'}
                  className="w-16 h-16 rounded-full ring-4 ring-mosque/20 object-cover"
                />
              ) : (
                <div className="w-16 h-16 rounded-full bg-mosque/10 text-mosque flex items-center justify-center text-2xl font-bold">
                  {(user.email?.[0] || 'U').toUpperCase()}
                </div>
              )}
              <div>
                <h3 className="font-semibold text-nordic-dark dark:text-white">
                  {user.user_metadata?.full_name || 'Usuario'}
                </h3>
                <p className="text-xs text-gray-500 dark:text-gray-400">{user.email}</p>
              </div>
            </div>

            <div className="pt-4 border-t border-gray-100 dark:border-white/10 flex flex-col gap-2">
              <button
                onClick={onClose}
                className="w-full py-2.5 px-4 rounded-xl bg-mosque text-white text-sm font-medium hover:bg-mosque/90 transition-colors shadow-md text-center"
              >
                Continuar navegando
              </button>
              <button
                onClick={handleSignOut}
                className="w-full py-2.5 px-4 rounded-xl border border-red-200 dark:border-red-900/40 text-red-600 dark:text-red-400 text-sm font-medium hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors text-center"
              >
                Cerrar Sesión
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            {/* Google Login Button */}
            <button
              onClick={() => handleOAuthLogin('google')}
              disabled={loading !== null}
              className="w-full flex items-center justify-center gap-3 py-3 px-4 rounded-xl border border-gray-300 dark:border-white/20 bg-white dark:bg-white/5 text-gray-700 dark:text-white text-sm font-medium hover:bg-gray-50 dark:hover:bg-white/10 transition-all shadow-sm disabled:opacity-50"
            >
              {loading === 'google' ? (
                <div className="w-5 h-5 border-2 border-gray-400 border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                  />
                </svg>
              )}
              <span>Continuar con Google</span>
            </button>

            {/* GitHub Login Button */}
            <button
              onClick={() => handleOAuthLogin('github')}
              disabled={loading !== null}
              className="w-full flex items-center justify-center gap-3 py-3 px-4 rounded-xl bg-[#24292e] text-white text-sm font-medium hover:bg-[#1b1f23] transition-all shadow-sm disabled:opacity-50"
            >
              {loading === 'github' ? (
                <div className="w-5 h-5 border-2 border-white/40 border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                </svg>
              )}
              <span>Continuar con GitHub</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
