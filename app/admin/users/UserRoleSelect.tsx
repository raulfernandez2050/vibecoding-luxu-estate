'use client';

import { useState } from 'react';
import { updateUserRoleAction } from './actions';

interface UserRoleSelectProps {
  userId: string;
  currentRole: 'admin' | 'agent' | 'user';
}

export default function UserRoleSelect({ userId, currentRole }: UserRoleSelectProps) {
  const [role, setRole] = useState(currentRole);
  const [isUpdating, setIsUpdating] = useState(false);

  const handleChange = async (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newRole = e.target.value as 'admin' | 'agent' | 'user';
    setRole(newRole);
    setIsUpdating(true);
    
    const success = await updateUserRoleAction(userId, newRole);
    
    setIsUpdating(false);
    if (!success) {
      // Revert if failed
      setRole(currentRole);
      alert('Failed to update user role.');
    }
  };

  return (
    <div className="relative">
      <select
        value={role}
        onChange={handleChange}
        disabled={isUpdating}
        className="block w-full pl-3 pr-10 py-2 text-sm border-gray-200 bg-gray-50 focus:outline-none focus:ring-[#1a4d3e] focus:border-[#1a4d3e] sm:text-sm rounded-lg appearance-none cursor-pointer disabled:opacity-50"
      >
        <option value="user">User</option>
        <option value="agent">Agent</option>
        <option value="admin">Admin</option>
      </select>
      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-500">
        <span className="material-icons text-sm">expand_more</span>
      </div>
    </div>
  );
}
