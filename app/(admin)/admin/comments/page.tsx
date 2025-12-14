import { CommentsTable } from "@/app/(admin)/admin/comments/components/comments-table";
import { getComments } from "@/app/(admin)/admin/comments/_actions/comments";

export default async function CommentsPage() {
  const comments = await getComments();

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Comments</h1>
      <CommentsTable data={comments} />
    </div>
  );
}