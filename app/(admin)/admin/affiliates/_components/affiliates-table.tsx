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
import { IAffiliateReward } from "@/models/AffiliateReward";
import { deleteAffiliate } from "@/app/(admin)/admin/affiliates/_actions/affiliates";

interface AffiliatesTableProps {
  data: IAffiliateReward[];
}

export function AffiliatesTable({ data }: AffiliatesTableProps) {
  const handleDelete = async (affiliateId: string) => {
    if (window.confirm("Are you sure you want to delete this affiliate record?")) {
      await deleteAffiliate(affiliateId);
    }
  };

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>User</TableHead>
          <TableHead>Amount</TableHead>
          <TableHead>Referral</TableHead>
          <TableHead>Date</TableHead>
          <TableHead>Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {data.map((affiliate) => (
          <TableRow key={affiliate._id}>
            <TableCell>{affiliate.userId.userName}</TableCell>
            <TableCell>{affiliate.amount}</TableCell>
            <TableCell>{affiliate.referralId}</TableCell>
            <TableCell>{new Date(affiliate.createdAt).toLocaleDateString()}</TableCell>
            <TableCell>
              <Button
                variant="destructive"
                size="sm"
                onClick={() => handleDelete(affiliate._id)}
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