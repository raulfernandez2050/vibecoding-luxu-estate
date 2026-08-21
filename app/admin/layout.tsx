'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState, useRef } from 'react';
import { supabase } from '@/lib/supabase';

interface CurrentUser {
  name: string;
  email: string;
  avatar_url: string | null;
  role: string;
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [currentUser, setCurrentUser] = useState<CurrentUser | null>(null);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    async function loadUser() {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        // Fetch role from user_roles
        const { data: roleRecord } = await supabase
          .from('user_roles')
          .select('role')
          .eq('user_id', user.id)
          .maybeSingle();

        const avatar = user.user_metadata?.avatar_url || user.user_metadata?.picture || null;
        const name = user.user_metadata?.full_name || user.user_metadata?.name || user.email?.split('@')[0] || 'Administrador';

        setCurrentUser({
          name,
          email: user.email || '',
          avatar_url: avatar,
          role: roleRecord?.role || 'admin',
        });
      }
    }
    loadUser();
  }, []);

  // Close profile dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setIsProfileOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSignOut = async () => {
    setIsProfileOpen(false);
    await supabase.auth.signOut();
    router.push('/login');
    router.refresh();
  };

  const navItems = [
    { href: '/admin', label: 'Dashboard' },
    { href: '/admin/properties', label: 'Listings' },
    { href: '/admin/users', label: 'Users' },
  ];

  const isExactActive = (href: string) => {
    if (href === '/admin') return pathname === '/admin';
    return pathname.startsWith(href);
  };

  return (
    <div className="min-h-screen bg-[#EEF6F6] text-[#19322F] flex flex-col font-display antialiased">
      {/* Top Navbar */}
      <nav className="sticky top-0 z-50 bg-white border-b border-[#19322F]/10 px-4 sm:px-6 lg:px-8 shadow-sm">
        <div className="max-w-7xl mx-auto flex items-center justify-between h-16">
          {/* Logo & Navigation */}
          <div className="flex items-center gap-8 md:gap-12">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded bg-[#006655] flex items-center justify-center text-white font-bold">
                <span className="material-symbols-outlined text-xl">apartment</span>
              </div>
              <span className="font-bold text-xl tracking-tight text-[#19322F]">LuxeEstate</span>
            </Link>

            <div className="hidden md:flex space-x-6">
              {navItems.map((item) => {
                const active = isExactActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`px-1 py-4 text-sm font-medium transition-colors border-b-2 ${
                      active
                        ? 'text-[#006655] border-[#006655] font-semibold'
                        : 'text-[#19322F]/60 border-transparent hover:text-[#006655] hover:border-[#006655]/30'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Right Actions / User Profile */}
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#19322F]/70 hover:text-[#006655] bg-[#EEF6F6] hover:bg-[#D9ECC8]/50 rounded-lg transition-colors border border-[#19322F]/10"
            >
              <span className="material-icons text-sm">arrow_back</span>
              Back to App
            </Link>

            {/* Notifications Button */}
            <button className="text-[#19322F]/60 hover:text-[#006655] transition-colors relative p-1">
              <span className="material-symbols-outlined text-xl">notifications</span>
              <span className="absolute top-1 right-1 block h-2 w-2 rounded-full bg-red-500 ring-2 ring-white"></span>
            </button>

            {/* Clickable Profile Display with Dropdown */}
            <div className="relative" ref={profileRef}>
              <button
                type="button"
                onClick={() => setIsProfileOpen(!isProfileOpen)}
                className="flex items-center gap-3 pl-2 sm:pl-3 border-l border-gray-200 focus:outline-none group cursor-pointer"
              >
                <div className="hidden sm:flex flex-col items-end">
                  <span className="text-sm font-semibold text-[#19322F] group-hover:text-[#006655] transition-colors leading-tight">
                    {currentUser?.name || 'Cargando...'}
                  </span>
                  <span className="text-[11px] text-[#006655] font-medium capitalize">
                    {currentUser?.role || 'Admin'}
                  </span>
                </div>

                <div className="relative">
                  <div className="h-9 w-9 rounded-full bg-[#19322F]/10 flex items-center justify-center overflow-hidden border border-[#19322F]/15 group-hover:border-[#006655] shadow-sm transition-colors">
                    {currentUser?.avatar_url ? (
                      <img
                        src={currentUser.avatar_url}
                        alt={currentUser.name}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <span className="font-bold text-[#006655] text-sm">
                        {currentUser?.name ? currentUser.name[0].toUpperCase() : 'A'}
                      </span>
                    )}
                  </div>
                  <span className="absolute -bottom-0.5 -right-0.5 bg-white rounded-full p-0.5 text-gray-500 shadow-sm border border-gray-100">
                    <span className="material-icons text-[12px] block">
                      {isProfileOpen ? 'expand_less' : 'expand_more'}
                    </span>
                  </span>
                </div>
              </button>

              {/* Profile Dropdown Menu */}
              {isProfileOpen && (
                <div className="absolute right-0 mt-2 w-56 rounded-xl bg-white shadow-dropdown border border-gray-100 py-2 z-50 animate-fade-in-down">
                  {/* User info header */}
                  <div className="px-4 py-2 border-b border-gray-100">
                    <p className="text-xs font-bold text-[#19322F] truncate">
                      {currentUser?.name}
                    </p>
                    <p className="text-[11px] text-gray-500 truncate">
                      {currentUser?.email}
                    </p>
                    <span className="inline-block mt-1 text-[10px] px-2 py-0.5 bg-[#006655]/10 text-[#006655] rounded font-semibold capitalize">
                      {currentUser?.role || 'admin'}
                    </span>
                  </div>

                  {/* Actions */}
                  <div className="py-1">
                    <Link
                      href="/"
                      onClick={() => setIsProfileOpen(false)}
                      className="flex items-center px-4 py-2 text-xs text-[#19322F]/80 hover:bg-[#EEF6F6] hover:text-[#006655] transition-colors"
                    >
                      <span className="material-icons text-sm mr-2.5 text-gray-400">
                        arrow_back
                      </span>
                      Volver a la aplicación
                    </Link>
                  </div>

                  <div className="border-t border-gray-100 my-1"></div>

                  {/* Sign out option */}
                  <button
                    onClick={handleSignOut}
                    className="w-full flex items-center px-4 py-2 text-xs text-red-600 hover:bg-red-50 font-medium transition-colors"
                  >
                    <span className="material-icons text-sm mr-2.5 text-red-500">
                      logout
                    </span>
                    Cerrar Sesión
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Mobile Sub-Navigation Bar */}
        <div className="flex md:hidden border-t border-gray-100 justify-around py-2">
          {navItems.map((item) => {
            const active = isExactActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-xs px-3 py-1.5 rounded-md font-medium transition-colors ${
                  active
                    ? 'bg-[#006655] text-white'
                    : 'text-[#19322F]/70 hover:bg-gray-100'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {children}
      </main>

      {/* Footer */}
      <footer className="mt-auto border-t border-[#19322F]/10 bg-white py-4 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between text-xs text-[#19322F]/60">
          <span>© 2026 LuxeEstate Admin Dashboard. All rights reserved.</span>
          <Link href="/" className="hover:text-[#006655] transition-colors">
            Exit Admin Panel
          </Link>
        </div>
      </footer>
    </div>
  );
}
