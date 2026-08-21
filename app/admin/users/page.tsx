import { getUsers } from '@/lib/queries/users';
import UsersClient from './UsersClient';

export const dynamic = 'force-dynamic';

export default async function AdminUsersPage() {
  const users = await getUsers();

  return <UsersClient users={users} />;
}
