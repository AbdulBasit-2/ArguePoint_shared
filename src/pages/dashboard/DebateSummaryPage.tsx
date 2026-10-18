import { useState } from 'react';
import { MessageCircle, Brain, BarChart3, Award } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { WinnerAnnouncement } from '@/components/debate-summary/WinnerAnnouncement';
import { SummaryContent } from '@/components/debate-summary/SummaryContent';
import { AICoachFeedback } from '@/components/debate-summary/AICoachFeedback';
import { VoteStats } from '@/components/debate-summary/VoteStats';
import { Button } from '@/components/ui/button';

type TabType = 'summary' | 'coach' | 'stats';

export default function DebateSummaryPage() {
  const { user } = useAuth();
  const [activeSection, setActiveSection] = useState<TabType>('summary');

  const finalScore = 77;
  const opponentScore = 66;
  const isWinner = finalScore > opponentScore;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        
        <WinnerAnnouncement
          isWinner={isWinner} 
          finalScore={finalScore} 
          opponentScore={opponentScore} 
          userName={user?.name} 
        />

        {/* Custom Tabs */}
        <div className="flex gap-2 mb-8 bg-white dark:bg-slate-900 rounded-xl p-1.5 border border-slate-200 dark:border-slate-800 shadow-sm">
          <TabButton 
            active={activeSection === 'summary'} 
            onClick={() => setActiveSection('summary')} 
            icon={MessageCircle} 
            label="Summary" 
          />
          <TabButton 
            active={activeSection === 'coach'} 
            onClick={() => setActiveSection('coach')} 
            icon={Brain} 
            label="AI Coach" 
          />
          <TabButton 
            active={activeSection === 'stats'} 
            onClick={() => setActiveSection('stats')} 
            icon={BarChart3} 
            label="Statistics" 
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column: Dynamic Content */}
          <div className="lg:col-span-2">
            {activeSection === 'summary' && <SummaryContent />}
            {activeSection === 'coach' && <AICoachFeedback />}
            {activeSection === 'stats' && <VoteStats />}
          </div>

          {/* Right Column: Sidebar Stats & Actions */}
          <div className="space-y-6">
            
            {/* Stats Card */}
            <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
              <h3 className="text-slate-900 dark:text-white mb-4 font-bold">Performance Overview</h3>
              <div className="space-y-3">
                <StatRow label="Overall Score" value={`${finalScore}/100`} />
                <StatRow label="AI Logic Score" value="65/100" />
                <StatRow label="Community Votes" value="12" />
                <StatRow label="Peak Viewers" value="67" />
              </div>
            </div>

            {/* Badge Card */}
            {isWinner && (
              <div className="bg-linear-to-br from-amber-400 to-orange-500 rounded-xl p-6 text-center text-white shadow-lg">
                <Award className="w-12 h-12 mx-auto mb-3" />
                <h3 className="mb-1 font-bold text-lg">Badge Unlocked!</h3>
                <p className="font-medium opacity-90 mb-2">🎯 First Victory</p>
                <p className="text-sm opacity-80">You've won your first debate!</p>
              </div>
            )}

            {/* Actions Card */}
            <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
              <h3 className="text-slate-900 dark:text-white mb-4 font-bold">Next Steps</h3>
              <div className="space-y-3">
                <Button className="w-full px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-all font-medium">
                  Challenge to Rematch
                </Button>
                <Button variant={"ghost"} className="w-full px-4 py-2.5 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-all font-medium">
                  Share Results
                </Button>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

// Small helper components to keep main file clean
const TabButton = ({ active, onClick, icon: Icon, label }: any) => (
  <Button
  variant={"ghost"}
    onClick={onClick}
    className={`flex-1 px-4 py-2.5 rounded-lg transition-all flex items-center justify-center gap-2 font-medium text-sm ${
      active
        ? 'bg-blue-600 text-white shadow-md'
        : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
    }`}
  >
    <Icon className="w-4 h-4" />
    {label}
  </Button>
);

const StatRow = ({ label, value }: { label: string, value: string }) => (
  <div className="flex justify-between items-center text-sm">
    <span className="text-slate-600 dark:text-slate-400">{label}</span>
    <span className="text-slate-900 dark:text-white font-semibold">{value}</span>
  </div>
);