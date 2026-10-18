import { Trophy } from 'lucide-react';

export function LeaderboardHeader() {
  return (
    <div className="bg-linear-to-r from-amber-500 to-orange-500 dark:from-amber-600 dark:to-orange-600 rounded-2xl p-8 text-white">
      <div className="flex items-center gap-3 mb-4">
        <Trophy className="w-10 h-10" />
        <h2 className="text-3xl font-bold text-white">Global Leaderboard</h2>
      </div>
      <p className="text-amber-100 text-lg">
        Compete with the best debaters worldwide. Rankings updated in real-time.
      </p>
    </div>
  );
}