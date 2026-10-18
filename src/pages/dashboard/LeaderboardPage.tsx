import { useState, useMemo } from 'react';
import { useAuth } from '@/context/AuthContext';
import { generateLeaderboardData } from '@/data/leaderboardData';
import { LeaderboardHeader } from '@/components/leaderboard/LeaderboardHeader';
import { LeaderboardFilters } from '@/components/leaderboard/LeaderboardFilters';
import { LeaderboardPodium } from '@/components/leaderboard/LeaderboardPodium';
import { LeaderboardTable } from '@/components/leaderboard/LeaderboardTable';
import { Trophy } from 'lucide-react';

export default function LeaderboardPage() {
  const { user } = useAuth();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedPeriod, setSelectedPeriod] = useState('all-time');
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  // Memoize data generation so it doesn't run on every render unless category/user changes
  const leaderboardData = useMemo(() => {
    return generateLeaderboardData(selectedCategory, user?.id);
  }, [selectedCategory, user?.id]);

  const filteredData = leaderboardData.filter(u =>
    u.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-8 container mx-auto px-4 py-8 max-w-6xl">
      <LeaderboardHeader />

      <LeaderboardFilters
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        showFilters={showFilters}
        setShowFilters={setShowFilters}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        selectedPeriod={selectedPeriod}
        setSelectedPeriod={setSelectedPeriod}
      />

      <div className="space-y-8">
        {/* Podium for Top 3 */}
        {filteredData.length > 0 && (
          <LeaderboardPodium topThree={filteredData} />
        )}

        {/* Full Table */}
        {filteredData.length > 0 ? (
          <LeaderboardTable 
            data={filteredData} 
            currentUserId={user?.id} 
          />
        ) : (
          <div className="text-center py-12 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700">
            <Trophy className="w-16 h-16 text-slate-300 dark:text-slate-700 mx-auto mb-4" />
            <h3 className="text-slate-900 dark:text-white mb-2 font-semibold">No debaters found</h3>
            <p className="text-slate-600 dark:text-slate-400">Try adjusting your filters or search query</p>
          </div>
        )}
      </div>
    </div>
  );
}