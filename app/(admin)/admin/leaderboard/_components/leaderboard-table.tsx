"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { ILeaderBoard } from "@/models/LeaderBoard";
import { deleteLeaderboard } from "@/app/(admin)/admin/leaderboard/_actions/leaderboard";

interface LeaderboardTableProps {
  data: ILeaderBoard[];
}

export function LeaderboardTable({ data }: LeaderboardTableProps) {
  const handleDelete = async (boardId: string) => {
    if (window.confirm("Are you sure you want to delete this leaderboard?")) {
      await deleteLeaderboard(boardId);
    }
  };

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Week Of</TableHead>
          <TableHead>Rankings</TableHead>
          <TableHead>Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {data.map((board) => (
          <TableRow key={board._id}>
            <TableCell>{new Date(board.weekOf).toLocaleDateString()}</TableCell>
            <TableCell>{board.ranking.length}</TableCell>
            <TableCell>
              <Button
                variant="destructive"
                size="sm"
                onClick={() => handleDelete(board._id)}
              >
                Delete
              </Button>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}