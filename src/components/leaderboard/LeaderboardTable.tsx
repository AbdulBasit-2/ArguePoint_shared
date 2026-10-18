import { TrendingUp, Flame, Crown, Medal } from 'lucide-react';
import { CATEGORIES, type ILeaderboardUser } from '@/data/leaderboardData';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";

interface LeaderboardTableProps {
  data: ILeaderboardUser[];
  currentUserId?: string;
}

export function LeaderboardTable({ data, currentUserId }: LeaderboardTableProps) {
  const getRankColor = (rank: number) => {
    if (rank === 1) return 'from-amber-400 to-yellow-500';
    if (rank === 2) return 'from-slate-300 to-slate-400';
    if (rank === 3) return 'from-amber-600 to-amber-700';
    return 'from-slate-500 to-slate-600';
  };

  const getRankIcon = (rank: number) => {
    if (rank === 1) return <Crown className="w-4 h-4 md:w-5 md:h-5" />;
    if (rank === 2) return <Medal className="w-4 h-4 md:w-5 md:h-5" />;
    if (rank === 3) return <Medal className="w-4 h-4 md:w-5 md:h-5" />;
    return null;
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
      {/* Shadcn's Table component usually handles overflow, 
         but we ensure the container clips corners correctly.
      */}
      <Table>
        <TableHeader className="bg-slate-50 dark:bg-slate-800">
          <TableRow>
            <TableHead className="w-20 text-left font-semibold text-slate-700 dark:text-slate-300">Rank</TableHead>
            <TableHead className="text-left font-semibold text-slate-700 dark:text-slate-300">Debater</TableHead>
            {/* Hidden on mobile, visible on lg screens */}
            <TableHead className="hidden lg:table-cell text-left font-semibold text-slate-700 dark:text-slate-300">Top Categories</TableHead>
            <TableHead className="text-center font-semibold text-slate-700 dark:text-slate-300">Score</TableHead>
            {/* Hidden on mobile, visible on md screens */}
            <TableHead className="hidden md:table-cell text-center font-semibold text-slate-700 dark:text-slate-300">Win Rate</TableHead>
            {/* Hidden on mobile, visible on sm screens */}
            <TableHead className="hidden sm:table-cell text-center font-semibold text-slate-700 dark:text-slate-300">Streak</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.map((user) => (
            <TableRow
              key={user.id}
              className={`hover:bg-slate-50 dark:hover:bg-slate-800 transition-all cursor-pointer ${
                user.id === currentUserId ? 'bg-blue-50 dark:bg-blue-900/30' : ''
              }`}
            >
              {/* Rank */}
              <TableCell className="font-medium">
                <div className="flex items-center gap-2 md:gap-3 whitespace-nowrap">
                  {user.rank <= 3 ? (
                    <div className={`w-7 h-7 md:w-8 md:h-8 rounded-full bg-linear-to-br ${getRankColor(user.rank)} flex items-center justify-center text-white`}>
                      {getRankIcon(user.rank)}
                    </div>
                  ) : (
                    <div className="w-7 h-7 md:w-8 md:h-8 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-slate-700 dark:text-slate-300 font-medium text-xs md:text-sm">
                      #{user.rank}
                    </div>
                  )}
                  {user.rank <= 10 && <TrendingUp className="hidden sm:block w-4 h-4 text-green-500" />}
                </div>
              </TableCell>

              {/* Debater Info */}
              <TableCell>
                <div className="flex items-center gap-2 md:gap-3 whitespace-nowrap">
                  <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-linear-to-br from-blue-500 to-teal-500 flex items-center justify-center text-white font-bold text-xs md:text-base">
                    {user.avatar}
                  </div>
                  <div>
                    <p className="text-slate-900 dark:text-white font-medium text-sm md:text-base">
                      {user.name}
                    </p>
                    <p className="text-slate-500 dark:text-slate-400 text-[10px] md:text-xs">
                      {user.reputation} rep
                    </p>
                  </div>
                  {user.id === currentUserId && (
                    <span className="hidden sm:inline-block px-2 py-0.5 bg-blue-100 dark:bg-blue-950/30 text-blue-700 dark:text-blue-300 rounded-full text-xs font-medium ml-2">
                      You
                    </span>
                  )}
                </div>
              </TableCell>

              {/* Categories */}
              <TableCell className="hidden lg:table-cell">
                <div className="flex gap-2">
                  {user.topCategories.slice(0, 3).map((categoryId, idx) => {
                    const category = CATEGORIES.find(c => c.id === categoryId);
                    return (
                      <span key={idx} className="px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded-md text-xs flex items-center gap-1 whitespace-nowrap" title={category?.name}>
                        <span>{category?.emoji}</span>
                        <span>{category?.name}</span>
                      </span>
                    );
                  })}
                </div>
              </TableCell>

              {/* Score */}
              <TableCell className="text-center">
                <span className="font-bold text-slate-900 dark:text-white text-sm md:text-base">{user.score}</span>
              </TableCell>

              {/* Win Rate */}
              <TableCell className="hidden md:table-cell text-center">
                <div className="flex flex-col items-center">
                  <span className="text-sm font-medium text-slate-900 dark:text-white">{user.winRate}%</span>
                  <div className="w-16 h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden mt-1">
                    <div className="h-full bg-green-500" style={{ width: `${user.winRate}%` }} />
                  </div>
                </div>
              </TableCell>

              {/* Streak */}
              <TableCell className="hidden sm:table-cell text-center">
                <div className="flex items-center justify-center gap-1">
                  <Flame className={`w-4 h-4 ${user.streak > 5 ? 'text-orange-500' : 'text-slate-400'}`} />
                  <span className="text-slate-900 dark:text-white font-medium">{user.streak}</span>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      
      {/* Pagination Footer */}
      <div className="px-4 md:px-6 py-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4 bg-white dark:bg-slate-900">
         <p className="text-xs md:text-sm text-slate-600 dark:text-slate-400">
           <span className="hidden sm:inline">Showing </span> {data.length} results
         </p>
         <div className="flex gap-2">
            <Button variant="outline" size="sm" className="h-8 text-xs">Prev</Button>
            <Button variant="default" size="sm" className="h-8 text-xs bg-blue-600 hover:bg-blue-700">1</Button>
            <Button variant="outline" size="sm" className="h-8 text-xs">2</Button>
            <Button variant="outline" size="sm" className="h-8 text-xs">Next</Button>
         </div>
      </div>
    </div>
  );
}