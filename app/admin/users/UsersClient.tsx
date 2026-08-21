'use client';

import { useState, useMemo } from 'react';
import type { AdminUser } from '@/lib/queries/users';
import UserRoleSelect from './UserRoleSelect';

interface UsersClientProps {
  users: AdminUser[];
}

export default function UsersClient({ users }: UsersClientProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState<'all' | 'agent' | 'admin' | 'user'>('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newUserName, setNewUserName] = useState('');
  const [newUserEmail, setNewUserEmail] = useState('');
  const [newUserRole, setNewUserRole] = useState<'admin' | 'agent' | 'user'>('user');

  const pageSize = 5;

  // Filter users by search term and tab
  const filteredUsers = useMemo(() => {
    return users.filter((u) => {
      const matchesSearch =
        u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        u.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        u.id.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesTab = activeTab === 'all' ? true : u.role === activeTab;

      return matchesSearch && matchesTab;
    });
  }, [users, searchTerm, activeTab]);

  // Pagination calculation
  const totalUsers = filteredUsers.length;
  const totalPages = Math.max(1, Math.ceil(totalUsers / pageSize));
  const validPage = Math.min(currentPage, totalPages);
  
  const startIndex = (validPage - 1) * pageSize;
  const paginatedUsers = filteredUsers.slice(startIndex, startIndex + pageSize);

  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
    }
  };

  const handleTabChange = (tab: 'all' | 'agent' | 'admin' | 'user') => {
    setActiveTab(tab);
    setCurrentPage(1);
  };

  const handleAddUserSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUserEmail) return;
    alert(`Información registrada para ${newUserName || newUserEmail}. En producción, esto envía la invitación por correo.`);
    setIsAddModalOpen(false);
    setNewUserName('');
    setNewUserEmail('');
  };

  return (
    <div>
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-[#19322F]">User Directory</h1>
          <p className="text-[#19322F]/60 mt-1 text-sm">
            Manage user access, privileges and assigned roles.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
          {/* Search Box */}
          <div className="relative group w-full md:w-80">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <span className="material-icons text-[#19322F]/40 group-focus-within:text-[#006655] text-xl">
                search
              </span>
            </div>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Search by name, email..."
              className="block w-full pl-10 pr-3 py-2.5 border border-transparent rounded-lg bg-white text-[#19322F] shadow-soft placeholder-[#19322F]/40 focus:ring-2 focus:ring-[#006655] focus:bg-white transition-all text-sm outline-none"
            />
          </div>

          {/* Add User Button */}
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="inline-flex items-center justify-center px-4 py-2.5 border border-[#006655] text-sm font-medium rounded-lg text-[#006655] bg-transparent hover:bg-[#006655]/5 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#006655] transition-colors whitespace-nowrap"
          >
            <span className="material-icons text-lg mr-2">add</span>
            Add User
          </button>
        </div>
      </div>

      {/* Navigation Filter Tabs */}
      <div className="mt-4 mb-6 flex gap-6 border-b border-[#19322F]/10 overflow-x-auto">
        <button
          onClick={() => handleTabChange('all')}
          className={`pb-3 text-sm font-semibold transition-colors border-b-2 ${
            activeTab === 'all'
              ? 'text-[#006655] border-[#006655]'
              : 'text-[#19322F]/60 border-transparent hover:text-[#19322F]'
          }`}
        >
          All Users ({users.length})
        </button>
        <button
          onClick={() => handleTabChange('admin')}
          className={`pb-3 text-sm font-semibold transition-colors border-b-2 ${
            activeTab === 'admin'
              ? 'text-[#006655] border-[#006655]'
              : 'text-[#19322F]/60 border-transparent hover:text-[#19322F]'
          }`}
        >
          Admins ({users.filter((u) => u.role === 'admin').length})
        </button>
        <button
          onClick={() => handleTabChange('agent')}
          className={`pb-3 text-sm font-semibold transition-colors border-b-2 ${
            activeTab === 'agent'
              ? 'text-[#006655] border-[#006655]'
              : 'text-[#19322F]/60 border-transparent hover:text-[#19322F]'
          }`}
        >
          Agents ({users.filter((u) => u.role === 'agent').length})
        </button>
        <button
          onClick={() => handleTabChange('user')}
          className={`pb-3 text-sm font-semibold transition-colors border-b-2 ${
            activeTab === 'user'
              ? 'text-[#006655] border-[#006655]'
              : 'text-[#19322F]/60 border-transparent hover:text-[#19322F]'
          }`}
        >
          Standard Users ({users.filter((u) => u.role === 'user').length})
        </button>
      </div>

      {/* Table Column Headers (Desktop) */}
      <div className="hidden md:grid grid-cols-12 gap-4 px-6 text-xs font-semibold uppercase tracking-wider text-[#19322F]/50 mb-3">
        <div className="col-span-4">User Details</div>
        <div className="col-span-3">Role & Status</div>
        <div className="col-span-3">Performance & Date</div>
        <div className="col-span-2 text-right">Actions</div>
      </div>

      {/* Users Card List */}
      <div className="space-y-3">
        {paginatedUsers.map((user) => {
          const roleBadgeStyles = {
            admin: 'bg-[#19322F] text-white',
            agent: 'bg-[#006655]/10 text-[#006655]',
            user: 'bg-gray-100 text-gray-600',
          };

          const roleDisplayLabels = {
            admin: 'Administrator',
            agent: 'Agent',
            user: 'Standard User',
          };

          return (
            <div
              key={user.id}
              className="user-card group relative bg-white rounded-xl p-5 shadow-sm border border-gray-100 hover:bg-[#D9ECC8]/30 transition-all flex flex-col md:grid md:grid-cols-12 gap-4 items-center"
            >
              {/* User Details */}
              <div className="col-span-12 md:col-span-4 flex items-center w-full">
                <div className="relative flex-shrink-0">
                  {user.avatar_url ? (
                    <img
                      src={user.avatar_url}
                      alt={user.name}
                      className="h-12 w-12 rounded-full object-cover border-2 border-white shadow-sm"
                    />
                  ) : (
                    <div className="h-12 w-12 rounded-full bg-[#006655] text-white flex items-center justify-center font-bold text-lg border-2 border-white shadow-sm">
                      {(user.email?.[0] || 'U').toUpperCase()}
                    </div>
                  )}
                  <span className="absolute bottom-0 right-0 block h-3 w-3 rounded-full bg-green-400 ring-2 ring-white"></span>
                </div>
                <div className="ml-4 overflow-hidden">
                  <div className="text-sm font-bold text-[#19322F] truncate">{user.name}</div>
                  <div className="text-xs text-[#19322F]/70 truncate">{user.email}</div>
                  <div className="mt-1 text-[10px] px-2 py-0.5 inline-block bg-gray-100 rounded text-[#19322F]/60">
                    ID: #{user.id.slice(0, 8)}
                  </div>
                </div>
              </div>

              {/* Role & Status */}
              <div className="col-span-12 md:col-span-3 w-full flex items-center justify-between md:justify-start gap-4">
                <span
                  className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium ${
                    roleBadgeStyles[user.role] || 'bg-gray-100 text-gray-600'
                  }`}
                >
                  {roleDisplayLabels[user.role] || user.role}
                </span>
                <div className="flex items-center text-xs text-[#19322F]/60">
                  <span className="material-icons text-[14px] mr-1 text-[#006655]">
                    check_circle
                  </span>
                  Active
                </div>
              </div>

              {/* Performance / Info */}
              <div className="col-span-12 md:col-span-3 w-full grid grid-cols-2 gap-4">
                <div>
                  <div className="text-[10px] uppercase tracking-wider text-[#19322F]/50">
                    Access Level
                  </div>
                  <div className="text-sm font-semibold text-[#19322F]">
                    {user.role === 'admin' ? 'Level 5' : user.role === 'agent' ? 'Level 3' : 'Level 1'}
                  </div>
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-wider text-[#19322F]/50">
                    Joined
                  </div>
                  <div className="text-sm font-semibold text-[#19322F]">
                    {new Date(user.created_at).toLocaleDateString(undefined, {
                      month: 'short',
                      year: 'numeric',
                    })}
                  </div>
                </div>
              </div>

              {/* Role Change Action Dropdown */}
              <div className="col-span-12 md:col-span-2 w-full flex justify-end">
                <UserRoleSelect userId={user.id} currentRole={user.role} />
              </div>
            </div>
          );
        })}

        {paginatedUsers.length === 0 && (
          <div className="bg-white rounded-xl p-8 text-center text-[#19322F]/60 border border-gray-100">
            <span className="material-icons text-4xl text-[#19322F]/30 mb-2">person_off</span>
            <p className="font-medium text-sm">No users found matching your criteria.</p>
          </div>
        )}
      </div>

      {/* Pagination Footer */}
      {totalUsers > 0 && (
        <div className="mt-8 border-t border-[#19322F]/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-sm text-[#19322F]/70">
            Showing <span className="font-semibold text-[#19322F]">{startIndex + 1}</span> to{' '}
            <span className="font-semibold text-[#19322F]">
              {Math.min(startIndex + pageSize, totalUsers)}
            </span>{' '}
            of <span className="font-semibold text-[#19322F]">{totalUsers}</span> users
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => handlePageChange(validPage - 1)}
              disabled={validPage === 1}
              className="p-2 rounded-lg text-xs font-medium text-[#19322F]/70 hover:text-[#006655] hover:bg-white disabled:opacity-40 disabled:hover:bg-transparent transition-colors flex items-center"
            >
              <span className="material-icons text-lg">chevron_left</span>
              Previous
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
              <button
                key={pageNum}
                onClick={() => handlePageChange(pageNum)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors ${
                  pageNum === validPage
                    ? 'bg-[#006655] text-white shadow-sm'
                    : 'bg-transparent text-[#19322F]/70 hover:bg-white hover:text-[#006655]'
                }`}
              >
                {pageNum}
              </button>
            ))}

            <button
              onClick={() => handlePageChange(validPage + 1)}
              disabled={validPage === totalPages}
              className="p-2 rounded-lg text-xs font-medium text-[#19322F]/70 hover:text-[#006655] hover:bg-white disabled:opacity-40 disabled:hover:bg-transparent transition-colors flex items-center"
            >
              Next
              <span className="material-icons text-lg">chevron_right</span>
            </button>
          </div>
        </div>
      )}

      {/* Add User Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4 animate-fade-in">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-2xl border border-gray-100">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold text-[#19322F]">Add New User</h3>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <span className="material-icons">close</span>
              </button>
            </div>

            <form onSubmit={handleAddUserSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#19322F] mb-1 uppercase tracking-wider">
                  Full Name
                </label>
                <input
                  type="text"
                  value={newUserName}
                  onChange={(e) => setNewUserName(e.target.value)}
                  placeholder="e.g. Maria Garcia"
                  className="w-full px-3.5 py-2.5 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-[#006655] focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#19322F] mb-1 uppercase tracking-wider">
                  Email Address
                </label>
                <input
                  type="email"
                  value={newUserEmail}
                  onChange={(e) => setNewUserEmail(e.target.value)}
                  placeholder="user@luxuryestates.com"
                  className="w-full px-3.5 py-2.5 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-[#006655] focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#19322F] mb-1 uppercase tracking-wider">
                  Initial Role
                </label>
                <select
                  value={newUserRole}
                  onChange={(e) => setNewUserRole(e.target.value as 'admin' | 'agent' | 'user')}
                  className="w-full px-3.5 py-2.5 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-[#006655] focus:outline-none bg-white"
                >
                  <option value="user">Standard User</option>
                  <option value="agent">Agent</option>
                  <option value="admin">Administrator</option>
                </select>
              </div>

              <div className="flex justify-end gap-3 pt-3 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-sm font-medium text-white bg-[#006655] hover:bg-[#004d40] rounded-lg transition-colors shadow-sm"
                >
                  Save User
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
