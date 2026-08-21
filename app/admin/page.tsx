import { getUsers } from '@/lib/queries/users';
import { getProperties } from '@/lib/queries/properties';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

export default async function AdminOverviewPage() {
  const users = await getUsers();
  const { total: totalProperties } = await getProperties({ page: 1, pageSize: 1 });

  const adminCount = users.filter((u) => u.role === 'admin').length;
  const agentCount = users.filter((u) => u.role === 'agent').length;

  return (
    <div>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-[#19322F] tracking-tight">Dashboard Overview</h1>
          <p className="text-gray-500 mt-1 text-sm">
            Welcome to the LuxeEstate administration console.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {/* Total Properties */}
        <Link href="/admin/properties" className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm hover:shadow-soft transition-all">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#006655]/10 text-[#006655] flex items-center justify-center">
              <span className="material-icons">apartment</span>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Properties</p>
              <h3 className="text-2xl font-bold text-[#19322F]">{totalProperties}</h3>
            </div>
          </div>
        </Link>

        {/* Total Users */}
        <Link href="/admin/users" className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm hover:shadow-soft transition-all">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#D9ECC8] text-[#006655] flex items-center justify-center">
              <span className="material-icons">people</span>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Total Users</p>
              <h3 className="text-2xl font-bold text-[#19322F]">{users.length}</h3>
            </div>
          </div>
        </Link>

        {/* Admins */}
        <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#19322F] text-white flex items-center justify-center">
              <span className="material-icons">shield</span>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Administrators</p>
              <h3 className="text-2xl font-bold text-[#19322F]">{adminCount}</h3>
            </div>
          </div>
        </div>

        {/* Agents */}
        <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center">
              <span className="material-icons">support_agent</span>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Agents</p>
              <h3 className="text-2xl font-bold text-[#19322F]">{agentCount}</h3>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
