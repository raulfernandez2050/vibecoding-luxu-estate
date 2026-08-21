'use client';

import { useState, useRef, useEffect } from 'react';
import { updateUserRoleAction } from './actions';

interface UserRoleSelectProps {
  userId: string;
  currentRole: 'admin' | 'agent' | 'user';
}

export default function UserRoleSelect({ userId, currentRole }: UserRoleSelectProps) {
  const [role, setRole] = useState(currentRole);
  const [isOpen, setIsOpen] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelectRole = async (newRole: 'admin' | 'agent' | 'user') => {
    if (newRole === role) {
      setIsOpen(false);
      return;
    }
    setRole(newRole);
    setIsOpen(false);
    setIsUpdating(true);

    const success = await updateUserRoleAction(userId, newRole);

    setIsUpdating(false);
    if (!success) {
      setRole(currentRole);
      alert('Failed to update user role.');
    }
  };

  const roleLabels = {
    admin: 'Administrator',
    agent: 'Agent',
    user: 'User',
  };

  return (
    <div className="relative inline-block text-left w-full md:w-auto" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        disabled={isUpdating}
        className={`inline-flex items-center px-3.5 py-2 border text-xs font-medium rounded-lg transition-all w-full md:w-auto justify-center ${
          isOpen
            ? 'bg-[#006655] text-white border-[#006655] shadow-md'
            : 'border-[#19322F]/15 bg-white text-[#19322F] hover:bg-[#006655]/5 hover:border-[#006655] hover:text-[#006655]'
        } disabled:opacity-50`}
      >
        {isUpdating ? (
          <span>Updating...</span>
        ) : (
          <>
            Change Role ({roleLabels[role]})
            <span className="material-icons text-[16px] ml-1.5">
              {isOpen ? 'expand_less' : 'expand_more'}
            </span>
          </>
        )}
      </button>

      {isOpen && (
        <div className="absolute right-0 top-full mt-1 w-48 rounded-lg shadow-dropdown bg-[#006655] ring-1 ring-black ring-opacity-5 focus:outline-none overflow-hidden z-50 animate-fade-in-down">
          <div className="py-1">
            <button
              onClick={() => handleSelectRole('admin')}
              className={`w-full flex items-center px-4 py-2.5 text-xs text-white/90 hover:bg-white/15 transition-colors ${
                role === 'admin' ? 'bg-white/20 font-bold text-white' : ''
              }`}
            >
              <span className="material-icons text-sm mr-3 text-white/70">shield</span>
              Administrator
            </button>
            <button
              onClick={() => handleSelectRole('agent')}
              className={`w-full flex items-center px-4 py-2.5 text-xs text-white/90 hover:bg-white/15 transition-colors ${
                role === 'agent' ? 'bg-white/20 font-bold text-white' : ''
              }`}
            >
              <span className="material-icons text-sm mr-3 text-white/70">support_agent</span>
              Agent
            </button>
            <button
              onClick={() => handleSelectRole('user')}
              className={`w-full flex items-center px-4 py-2.5 text-xs text-white/90 hover:bg-white/15 transition-colors ${
                role === 'user' ? 'bg-white/20 font-bold text-white' : ''
              }`}
            >
              <span className="material-icons text-sm mr-3 text-white/70">person</span>
              User
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
