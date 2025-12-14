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
import { IComment } from "@/models/Comment";
import { deleteComment } from "@/app/(admin)/admin/comments/_actions/comments";

interface CommentsTableProps {
  data: IComment[];
}

export function CommentsTable({ data }: CommentsTableProps) {
  const handleDelete = async (commentId: string) => {
    if (window.confirm("Are you sure you want to delete this comment?")) {
      await deleteComment(commentId);
    }
  };

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>User</TableHead>
          <TableHead>Comment</TableHead>
          <TableHead>Date</TableHead>
          <TableHead>Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {data.map((comment) => (
          <TableRow key={comment._id}>
            <TableCell>{comment.userId?.userName}</TableCell>
            <TableCell>{comment.text}</TableCell>
            <TableCell>{new Date(comment.createdAt).toLocaleDateString()}</TableCell>
            <TableCell>
              <Button
                variant="destructive"
                size="sm"
                onClick={() => handleDelete(comment._id)}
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