import { LeaderboardTable } from "@/app/(admin)/admin/leaderboard/_components/leaderboard-table";
import { getLeaderboards } from "@/app/(admin)/admin/leaderboard/_actions/leaderboard";

export default async function LeaderboardPage() {
  const leaderboard = await getLeaderboards();

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Leaderboard</h1>
      <LeaderboardTable data={leaderboard} />
    </div>
  );
}