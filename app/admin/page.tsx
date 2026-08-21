import { getUsers } from '@/lib/queries/users';
import { getProperties } from '@/lib/queries/properties';

export const dynamic = 'force-dynamic';

export default async function AdminOverviewPage() {
  const users = await getUsers();
  const { total: totalProperties } = await getProperties({ page: 1, pageSize: 1 });

  const adminCount = users.filter((u) => u.role === 'admin').length;
  const agentCount = users.filter((u) => u.role === 'agent').length;

  return (
    <div>
      <h1 className="text-3xl font-bold text-[#1a2d25] mb-8">Dashboard Overview</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Total Properties */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 rounded-xl bg-[#e8f2f0] text-[#1a4d3e] flex items-center justify-center">
              <span className="material-icons">real_estate_agent</span>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Properties</p>
              <h3 className="text-2xl font-bold text-[#1a2d25]">{totalProperties}</h3>
            </div>
          </div>
        </div>

        {/* Total Users */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <span className="material-icons">people</span>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Users</p>
              <h3 className="text-2xl font-bold text-[#1a2d25]">{users.length}</h3>
            </div>
          </div>
        </div>

        {/* Admins */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
              <span className="material-icons">admin_panel_settings</span>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Admins</p>
              <h3 className="text-2xl font-bold text-[#1a2d25]">{adminCount}</h3>
            </div>
          </div>
        </div>

        {/* Agents */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <span className="material-icons">support_agent</span>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Agents</p>
              <h3 className="text-2xl font-bold text-[#1a2d25]">{agentCount}</h3>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
