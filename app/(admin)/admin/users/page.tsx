import { UsersTable } from "@/app/(admin)/admin/users/_components/users-table";
import { getUsers } from "@/app/(admin)/admin/users/_actions/users";

export default async function UsersPage() {
  const users = await getUsers();

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Users</h1>
      <UsersTable data={users} />
    </div>
  );
}