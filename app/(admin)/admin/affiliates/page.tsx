import { AffiliatesTable } from "@/app/(admin)/admin/affiliates/_components/affiliates-table";
import { getAffiliates } from "@/app/(admin)/admin/affiliates/_actions/affiliates";

export default async function AffiliatesPage() {
  const affiliates = await getAffiliates();

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Affiliates</h1>
      <AffiliatesTable data={affiliates} />
    </div>
  );
}