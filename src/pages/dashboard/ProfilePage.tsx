import ProfileContentTabs from '@/components/ProfileContentTabs'
import { useAuth } from '@/context/AuthContext'
import { Crown, Share2, Swords, Target, TrendingUp, Trophy } from 'lucide-react'

function ProfilePage() {
    const userData = useAuth().user

    const winRate = 67;
    const totalDebates = 15;
    const wins = 10;
    const losses = 5;
    return (
        <div className="flex-1 p-4 md:p-8">
            {/* Profile Header */}
            <div className="bg-linear-to-r from-blue-600 to-teal-600 dark:from-blue-700 dark:to-teal-700 rounded-2xl p-8 mb-8 text-white">
                <div className="flex flex-col md:flex-row gap-6 items-start md:items-center">
                    <div className="w-24 h-24 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-4xl">
                        {userData?.name.charAt(0).toUpperCase()}
                    </div>

                    <div className="flex-1">
                        <h2 className="mb-2">{userData?.name}</h2>
                        {userData?.bio && (
                            <p className="text-blue-100 mb-4">{userData?.bio || 'Passionate debater exploring ideas across multiple fields.'}</p>
                        )}

                        <div className="flex flex-wrap gap-2 mb-4">
                            {userData?.fields.map((fieldId: string) => (
                                <span
                                    key={fieldId}
                                    className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-blue-100"
                                >
                                    {fieldId}
                                </span>
                            ))}
                        </div>

                        <div className="flex flex-wrap gap-6">
                            <div>
                                <p className="text-blue-100">Rank</p>
                                <p className="text-2xl">{userData?.rank}</p>
                            </div>
                            <div>
                                <p className="text-blue-100">Debates</p>
                                <p className="text-2xl">{totalDebates}</p>
                            </div>
                            <div>
                                <p className="text-blue-100">Win Rate</p>
                                <p className="text-2xl">{winRate}%</p>
                            </div>
                            <div>
                                <p className="text-blue-100">Reputation</p>
                                <p className="text-2xl">{userData?.reputation}</p>
                            </div>
                        </div>
                    </div>

                    <button className="px-6 py-3 bg-white text-blue-600 rounded-xl hover:shadow-lg transition-all flex items-center gap-2">
                        <Share2 className="w-4 h-4" />
                        Share Profile
                    </button>
                </div>
            </div>

            {/* Quick Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
                <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-6">
                    <div className="flex items-center justify-between mb-2">
                        <Trophy className="w-8 h-8 text-amber-500" />
                        <TrendingUp className="w-5 h-5 text-green-500" />
                    </div>
                    <p className="text-3xl text-slate-900 dark:text-white mb-1">{wins}</p>
                    <p className="text-slate-600 dark:text-slate-400">Total Wins</p>
                </div>

                <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-6">
                    <div className="flex items-center justify-between mb-2">
                        <Swords className="w-8 h-8 text-blue-500" />
                    </div>
                    <p className="text-3xl text-slate-900 dark:text-white mb-1">{losses}</p>
                    <p className="text-slate-600 dark:text-slate-400">Total Losses</p>
                </div>

                <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-6">
                    <div className="flex items-center justify-between mb-2">
                        <Target className="w-8 h-8 text-teal-500" />
                    </div>
                    <p className="text-3xl text-slate-900 dark:text-white mb-1">78</p>
                    <p className="text-slate-600 dark:text-slate-400">Avg AI Score</p>
                </div>

                <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-6">
                    <div className="flex items-center justify-between mb-2">
                        <Crown className="w-8 h-8 text-purple-500" />
                    </div>
                    <p className="text-3xl text-slate-900 dark:text-white mb-1">2</p>
                    <p className="text-slate-600 dark:text-slate-400">Win Streak</p>
                </div>
            </div>

           <ProfileContentTabs />
        </div>
    )
}

export default ProfilePage