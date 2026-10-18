import { AI_FEEDBACK } from '@/data/debateData';
import { Brain, Target, MessageCircle, TrendingUp } from 'lucide-react';


export function AICoachFeedback() {
  return (
    <div className="space-y-6">
      <div className="bg-linear-to-r from-blue-600 to-teal-600 dark:from-blue-700 dark:to-teal-700 rounded-xl p-6 text-white">
        <div className="flex items-center gap-3 mb-2">
          <Brain className="w-6 h-6" />
          <h3 className="text-xl font-bold">AI Coach Feedback</h3>
        </div>
        <p className="text-blue-100">Personalized insights to help you improve your debate skills</p>
      </div>

      <ScoreCard 
        title="Logic & Structure" 
        icon={Target} 
        data={AI_FEEDBACK.logic} 
        colorClass="text-blue-600 dark:text-blue-400"
        barColor="bg-blue-600"
      />
      <ScoreCard 
        title="Tone & Delivery" 
        icon={MessageCircle} 
        data={AI_FEEDBACK.tone} 
        colorClass="text-teal-600 dark:text-teal-400"
        barColor="bg-teal-500"
      />
      <ScoreCard 
        title="Evidence & Citations" 
        icon={TrendingUp} 
        data={AI_FEEDBACK.evidence} 
        colorClass="text-purple-600 dark:text-purple-400"
        barColor="bg-purple-600"
      />
    </div>
  );
}


// Helper for score bars
const ScoreCard = ({ title, icon: Icon, data, colorClass, barColor }: any) => (
  <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-6">
    <div className="flex items-center justify-between mb-4">
      <div className="flex items-center gap-2">
        <Icon className={`w-5 h-5 ${colorClass}`} />
        <h4 className="text-slate-900 dark:text-white font-semibold">{title}</h4>
      </div>
      <div className="flex items-center gap-2">
        <span className="text-2xl font-bold text-slate-900 dark:text-white">{data.score}</span>
        <span className="text-slate-500">/100</span>
      </div>
    </div>
    
    <div className="w-full h-3 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden mb-4">
      <div 
        className={`h-full transition-all ${barColor}`}
        style={{ width: `${data.score}%` }}
      />
    </div>

    <p className="text-slate-600 dark:text-slate-400 mb-4">{data.feedback}</p>

    <div className="grid md:grid-cols-2 gap-4">
      <div className="p-3 bg-green-50 dark:bg-green-950/30 rounded-lg border border-green-200 dark:border-green-900">
        <p className="text-green-800 dark:text-green-300 mb-2 font-medium">✓ Strengths</p>
        <ul className="space-y-1 text-green-700 dark:text-green-400 text-sm">
          {data.strengths.map((item: string, idx: number) => <li key={idx}>• {item}</li>)}
        </ul>
      </div>
      <div className="p-3 bg-amber-50 dark:bg-amber-950/30 rounded-lg border border-amber-200 dark:border-amber-900">
        <p className="text-amber-800 dark:text-amber-300 mb-2 font-medium">→ Improvements</p>
        <ul className="space-y-1 text-amber-700 dark:text-amber-400 text-sm">
          {data.improvements.map((item: string, idx: number) => <li key={idx}>• {item}</li>)}
        </ul>
      </div>
    </div>
  </div>
);
