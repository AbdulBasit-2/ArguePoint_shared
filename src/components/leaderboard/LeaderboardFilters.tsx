import { Search, Filter, Target, Calendar } from 'lucide-react';
import { CATEGORIES, TIME_PERIODS } from '@/data/leaderboardData';

interface LeaderboardFiltersProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  showFilters: boolean;
  setShowFilters: (show: boolean) => void;
  selectedCategory: string;
  setSelectedCategory: (id: string) => void;
  selectedPeriod: string;
  setSelectedPeriod: (id: string) => void;
}

export function LeaderboardFilters({
  searchQuery, setSearchQuery,
  showFilters, setShowFilters,
  selectedCategory, setSelectedCategory,
  selectedPeriod, setSelectedPeriod
}: LeaderboardFiltersProps) {
  
  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6">
      <div className="flex flex-col lg:flex-row gap-4">
        {/* Search */}
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search debaters..."
            className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400"
          />
        </div>

        {/* Filter Toggle */}
        <button
          onClick={() => setShowFilters(!showFilters)}
          className={`px-6 py-3 rounded-xl transition-all flex items-center gap-2 ${
            showFilters 
            ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300' 
            : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
          }`}
        >
          <Filter className="w-5 h-5" />
          Filters
        </button>
      </div>

      {/* Expanded Filters */}
      {showFilters && (
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-800 space-y-6">
          {/* Category Filter */}
          <div>
            <label className="text-slate-700 dark:text-slate-300 mb-3 flex items-center gap-2 font-medium">
              <Target className="w-4 h-4" />
              Filter by Category
            </label>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3">
              {CATEGORIES.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`p-3 rounded-xl border-2 transition-all text-center ${selectedCategory === category.id
                    ? 'border-blue-500 dark:border-blue-400 bg-blue-50 dark:bg-blue-950/30'
                    : 'border-slate-300 dark:border-slate-700 hover:border-slate-400 dark:hover:border-slate-600'
                  }`}
                >
                  <div className="text-2xl mb-1">{category.emoji}</div>
                  <div className="text-xs text-slate-900 dark:text-white">{category.name}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Time Period Filter */}
          <div>
            <label className="text-slate-700 dark:text-slate-300 mb-3 flex items-center gap-2 font-medium">
              <Calendar className="w-4 h-4" />
              Time Period
            </label>
            <div className="flex flex-wrap gap-3">
              {TIME_PERIODS.map((period) => (
                <button
                  key={period.id}
                  onClick={() => setSelectedPeriod(period.id)}
                  className={`px-6 py-2 rounded-xl border-2 transition-all ${selectedPeriod === period.id
                    ? 'border-blue-500 dark:border-blue-400 bg-blue-50 dark:bg-blue-950/30 text-blue-700 dark:text-blue-300'
                    : 'border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-slate-400 dark:hover:border-slate-600'
                  }`}
                >
                  {period.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Active Filters Badges */}
      <div className="mt-4 flex flex-wrap gap-2">
        {selectedCategory !== 'all' && (
          <span className="px-3 py-1 bg-blue-100 dark:bg-blue-950/30 text-blue-700 dark:text-blue-300 rounded-full flex items-center gap-2 text-sm font-medium">
            {CATEGORIES.find(c => c.id === selectedCategory)?.emoji} {CATEGORIES.find(c => c.id === selectedCategory)?.name}
            <button onClick={() => setSelectedCategory('all')} className="hover:text-blue-900 dark:hover:text-blue-100 ml-1">×</button>
          </span>
        )}
        {selectedPeriod !== 'all-time' && (
          <span className="px-3 py-1 bg-teal-100 dark:bg-teal-950/30 text-teal-700 dark:text-teal-300 rounded-full flex items-center gap-2 text-sm font-medium">
            {TIME_PERIODS.find(p => p.id === selectedPeriod)?.name}
            <button onClick={() => setSelectedPeriod('all-time')} className="hover:text-teal-900 dark:hover:text-teal-100 ml-1">×</button>
          </span>
        )}
      </div>
    </div>
  );
}