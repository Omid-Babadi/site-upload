import { LogsTable } from "@/app/(admin)/admin/logs/_components/logs-table";
import { getActivityLogs } from "@/app/(admin)/admin/logs/_actions/log";

export default async function LogsPage() {
  const logs = await getActivityLogs();

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Activity Logs</h1>
      <LogsTable data={logs} />
    </div>
  );
}