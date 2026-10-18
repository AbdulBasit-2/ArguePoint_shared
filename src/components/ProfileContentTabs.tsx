import { useNavigate } from 'react-router'
import { TrendingUp, Trophy, Calendar, Award } from 'lucide-react'

// Shadcn UI Imports
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"


const ProfileContentTabs = () => {
    return (
        <Tabs defaultValue="history" className="w-full">
            <TabsList className="grid w-full grid-cols-3 mb-6 h-auto p-0 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl">
                <TabsTrigger 
                    value="history" 
                    className="flex items-center gap-1 md:gap-2 text-xs md:text-sm lg:text-base py-3 rounded-lg data-[state=active]:bg-blue-600 data-[state=active]:text-white"
                >
                    <Calendar className="w-4 h-4" />
                    Debate History
                </TabsTrigger>
                <TabsTrigger 
                    value="badges"
                    className="flex items-center gap-1 md:gap-2 text-xs md:text-sm lg:text-base py-3  rounded-lg data-[state=active]:bg-blue-600 data-[state=active]:text-white"
                >
                    <Award className="w-4 h-4" />
                    Badges
                </TabsTrigger>
                <TabsTrigger 
                    value="stats"
                    className="flex items-center gap-1 md:gap-2 text-xs md:text-sm lg:text-base py-3 rounded-lg data-[state=active]:bg-blue-600 data-[state=active]:text-white"
                >
                    <TrendingUp className="w-4 h-4" />
                    Statistics
                </TabsTrigger>
            </TabsList>

            <TabsContent value="history">
                <DebateHistory />
            </TabsContent>
            <TabsContent value="badges">
                <BadgesView />
            </TabsContent>
            <TabsContent value="stats">
                <StatsView />
            </TabsContent>
        </Tabs>
    )
}

export default ProfileContentTabs


// --- Mock Data (Moved outside component for cleanliness) ---
const DEBATE_HISTORY = [
  { id: 1, result: 'won', date: '2 days ago', topic: 'AI Regulation', field: 'Technology', opponent: 'User123', score: 85 },
  { id: 2, result: 'lost', date: '5 days ago', topic: 'Universal Basic Income', field: 'Economics', opponent: 'DebateKing', score: 72 },
  { id: 3, result: 'won', date: '1 week ago', topic: 'Space Exploration', field: 'Science', opponent: 'MarsRover', score: 92 },
];

const BADGES = [
  { id: 1, emoji: '🗣️', rarity: 'common', name: 'First Voice', description: 'Completed your first debate', unlocked: true, progress: 10 },
  { id: 2, emoji: '🔥', rarity: 'rare', name: 'On Fire', description: 'Won 3 debates in a row', unlocked: false, progress: 2 },
  { id: 3, emoji: '🧠', rarity: 'epic', name: 'Mastermind', description: 'Achieve a score of 95+', unlocked: false, progress: 85 },
];

// --- Sub-Components for Tab Content ---

const DebateHistory = () => {
    const navigate = useNavigate();
    
    return (
        <div className="space-y-4">
            {DEBATE_HISTORY.map((debate) => (
                <div
                    key={debate.id}
                    className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-6 hover:shadow-lg hover:border-blue-300 dark:hover:border-blue-700 transition-all cursor-pointer"
                >
                    <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                                    debate.result === 'won'
                                        ? 'bg-green-100 dark:bg-green-950/30 text-green-700 dark:text-green-400'
                                        : 'bg-red-100 dark:bg-red-950/30 text-red-700 dark:text-red-400'
                                }`}>
                                    {debate.result === 'won' ? '✓ Won' : '✗ Lost'}
                                </span>
                                <span className="text-slate-500 dark:text-slate-400 text-sm">{debate.date}</span>
                            </div>
                            <h4 className="text-slate-900 dark:text-white mb-2 font-semibold">{debate.topic}</h4>
                            <div className="flex items-center gap-4 text-slate-600 dark:text-slate-400 text-sm">
                                <span>{debate.field}</span>
                                <span>•</span>
                                <span>vs {debate.opponent}</span>
                            </div>
                        </div>
                        <div className="text-right">
                            <div className="text-3xl font-bold text-slate-900 dark:text-white">{debate.score}</div>
                            <p className="text-slate-500 dark:text-slate-400 text-xs">Final Score</p>
                        </div>
                    </div>
                    <button
                        onClick={() => navigate('/dashboard/debate-summary')} // Adjust route as needed
                        className="w-full mt-4 px-4 py-2 border-2 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-all text-sm font-medium"
                    >
                        View Summary
                    </button>
                </div>
            ))}
        </div>
    );
};

const BadgesView = () => {
    return (
        <div>
            <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-6 mb-6">
                <h3 className="text-slate-900 dark:text-white mb-4 font-semibold">Achievement Progress</h3>
                <div className="flex justify-between text-slate-600 dark:text-slate-400 mb-2 text-sm">
                    <span>Overall Completion</span>
                    <span>2/{BADGES.length}</span>
                </div>
                <div className="w-full h-3 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div
                        className="h-full bg-linear-to-r from-blue-500 to-teal-500"
                        style={{ width: `${(2 / BADGES.length) * 100}%` }}
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {BADGES.map((badge) => (
                    <div
                        key={badge.id}
                        className={`rounded-xl border-2 p-6 transition-all ${
                            badge.unlocked
                                ? 'bg-linear-to-br from-amber-50 to-orange-50 dark:from-amber-950/30 dark:to-orange-950/30 border-amber-300 dark:border-amber-800'
                                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800'
                        }`}
                    >
                        <div className="flex items-start justify-between mb-3">
                            <div className={`text-4xl ${!badge.unlocked && 'grayscale opacity-50'}`}>
                                {badge.emoji}
                            </div>
                            <span className={`px-2 py-1 rounded-full text-xs font-medium capitalize ${
                                badge.rarity === 'legendary' ? 'bg-purple-100 dark:bg-purple-950/30 text-purple-700 dark:text-purple-400' :
                                badge.rarity === 'epic' ? 'bg-blue-100 dark:bg-blue-950/30 text-blue-700 dark:text-blue-400' :
                                badge.rarity === 'rare' ? 'bg-teal-100 dark:bg-teal-950/30 text-teal-700 dark:text-teal-400' :
                                'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-400'
                            }`}>
                                {badge.rarity}
                            </span>
                        </div>
                        <h4 className={`mb-1 font-semibold ${badge.unlocked ? 'text-slate-900 dark:text-white' : 'text-slate-600 dark:text-slate-400'}`}>
                            {badge.name}
                        </h4>
                        <p className="text-slate-600 dark:text-slate-400 mb-3 text-sm">{badge.description}</p>

                        {!badge.unlocked && badge.progress !== undefined && (
                            <div className="mt-2">
                                <div className="flex justify-between text-slate-600 dark:text-slate-400 mb-1 text-xs">
                                    <span>Progress</span>
                                    <span>{badge.progress}/{badge.rarity === 'legendary' ? 2000 : badge.rarity === 'epic' ? 100 : 10}</span>
                                </div>
                                <div className="w-full h-2 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                                    <div
                                        className="h-full bg-linear-to-r from-blue-500 to-teal-500"
                                        style={{ width: `${(badge.progress / (badge.rarity === 'legendary' ? 2000 : badge.rarity === 'epic' ? 100 : 10)) * 100}%` }}
                                    />
                                </div>
                            </div>
                        )}

                        {badge.unlocked && (
                            <div className="flex items-center gap-2 text-green-600 dark:text-green-400 text-sm mt-2">
                                <Trophy className="w-4 h-4" />
                                <span>Unlocked!</span>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

const StatsView = () => {
    return (
        <div className="space-y-6">
            <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-6">
                <h3 className="text-slate-900 dark:text-white mb-6 font-semibold">Performance by Field</h3>
                <div className="space-y-4">
                    {['Education', 'Politics', 'Business'].map((field) => (
                        <div key={field}>
                            <div className="flex justify-between text-slate-600 dark:text-slate-400 mb-2 text-sm">
                                <span>{field}</span>
                                <span>{Math.floor(Math.random() * 5) + 3} debates</span>
                            </div>
                            <div className="w-full h-3 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                                <div
                                    className="h-full bg-linear-to-r from-blue-500 to-teal-500"
                                    style={{ width: `${Math.floor(Math.random() * 40) + 50}%` }}
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-6">
                <h3 className="text-slate-900 dark:text-white mb-6 font-semibold">Recent Performance Trend</h3>
                <div className="flex items-end justify-between h-48 gap-2">
                    {[65, 72, 68, 77, 82, 78, 85].map((score, idx) => (
                        <div key={idx} className="flex-1 flex flex-col items-center gap-2">
                            <div
                                className="w-full bg-linear-to-t from-blue-600 to-teal-600 rounded-t"
                                style={{ height: `${score}%` }}
                            />
                            <span className="text-xs text-slate-500 dark:text-slate-400">{score}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

// --- New Tabs Component ---

