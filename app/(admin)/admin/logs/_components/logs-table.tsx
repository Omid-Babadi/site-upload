"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { IActivityLog } from "@/models/ActivityLog";

interface LogsTableProps {
  data: IActivityLog[];
}

export function LogsTable({ data }: LogsTableProps) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>User</TableHead>
          <TableHead>Action</TableHead>
          <TableHead>IP Address</TableHead>
          <TableHead>Date</TableHead>
          <TableHead>Details</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {data.map((log) => (
          <TableRow key={log._id}>
            <TableCell>{log.userId?.userName}</TableCell>
            <TableCell>{log.action}</TableCell>
            <TableCell>{log.ipAddress}</TableCell>
            <TableCell>{new Date(log.createdAt).toLocaleString()}</TableCell>
            <TableCell>{JSON.stringify(log.details)}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}