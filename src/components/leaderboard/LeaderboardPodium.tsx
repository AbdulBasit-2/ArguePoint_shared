import { Crown, Medal } from 'lucide-react';
import type { ILeaderboardUser } from '@/data/leaderboardData';

interface PodiumProps {
  topThree: ILeaderboardUser[];
}

export function LeaderboardPodium({ topThree }: PodiumProps) {
  const first = topThree[0];
  const second = topThree[1];
  const third = topThree[2];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-4xl mx-auto items-end">
      {/* 2nd Place */}
      {second && (
        <div className="md:order-1 bg-white dark:bg-slate-900 rounded-2xl border-2 border-slate-300 dark:border-slate-700 p-6 text-center">
          <div className="w-20 h-20 rounded-full bg-linear-to-br from-slate-300 to-slate-400 flex items-center justify-center text-white text-2xl mx-auto mb-4 ring-4 ring-slate-200 dark:ring-slate-800">
            {second.avatar}
          </div>
          <Medal className="w-8 h-8 text-slate-400 mx-auto mb-2" />
          <div className="text-4xl mb-2">🥈</div>
          <h3 className="text-slate-900 dark:text-white mb-1 font-bold">{second.name}</h3>
          <p className="text-3xl text-slate-900 dark:text-white mb-2 font-bold">{second.score}</p>
          <p className="text-slate-600 dark:text-slate-400 text-sm">Rank #{second.rank}</p>
        </div>
      )}

      {/* 1st Place */}
      {first && (
        <div className="md:order-2 bg-linear-to-br from-amber-400 to-yellow-500 rounded-2xl border-2 border-amber-300 p-8 text-center transform md:scale-110 shadow-xl z-10">
          <div className="w-24 h-24 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white text-3xl mx-auto mb-4 ring-4 ring-amber-300">
            {first.avatar}
          </div>
          <Crown className="w-10 h-10 text-white mx-auto mb-2" />
          <div className="text-5xl mb-2">🏆</div>
          <h3 className="text-white mb-1 text-xl font-bold">{first.name}</h3>
          <p className="text-4xl text-white mb-2 font-bold">{first.score}</p>
          <p className="text-amber-100 font-medium">Champion</p>
        </div>
      )}

      {/* 3rd Place */}
      {third && (
        <div className="md:order-3 bg-white dark:bg-slate-900 rounded-2xl border-2 border-amber-700 dark:border-amber-800 p-6 text-center">
          <div className="w-20 h-20 rounded-full bg-linear-to-br from-amber-600 to-amber-700 flex items-center justify-center text-white text-2xl mx-auto mb-4 ring-4 ring-amber-200 dark:ring-amber-900">
            {third.avatar}
          </div>
          <Medal className="w-8 h-8 text-amber-600 mx-auto mb-2" />
          <div className="text-4xl mb-2">🥉</div>
          <h3 className="text-slate-900 dark:text-white mb-1 font-bold">{third.name}</h3>
          <p className="text-3xl text-slate-900 dark:text-white mb-2 font-bold">{third.score}</p>
          <p className="text-slate-600 dark:text-slate-400 text-sm">Rank #{third.rank}</p>
        </div>
      )}
    </div>
  );
}