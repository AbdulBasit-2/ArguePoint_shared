import { Users, X } from 'lucide-react';
import { useNavigate } from 'react-router';

interface DebateHeaderProps {
  timeLeft: number;
  viewers: number;
  topic: string;
  field: string;
  mode: string;
  waitingForOpponent: boolean;
  turnName: string;
}

export function DebateHeader({ timeLeft, viewers, topic, field, mode, waitingForOpponent, turnName }: DebateHeaderProps) {
  const navigate = useNavigate();

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-4 py-3 sticky top-0 z-10 transition-colors">
      <div className="container mx-auto flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate('/dashboard')}
            className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-all text-slate-500 dark:text-slate-400"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="hidden sm:block">
            <h3 className="text-slate-900 dark:text-white text-sm md:text-base font-medium">{topic}</h3>
            <p className="text-slate-500 dark:text-slate-400 text-xs">{field} · {mode} debate</p>
          </div>
        </div>

        <div className="flex items-center gap-4 md:gap-6">
          <div className="flex items-center gap-2 px-3 py-1.5 md:px-4 md:py-2 bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl">
            <div className={`w-2 h-2 rounded-full ${waitingForOpponent ? 'bg-amber-500' : timeLeft > 60 ? 'bg-green-500' : 'bg-red-500'} animate-pulse`} />
            <span className="text-slate-900 dark:text-white text-sm md:text-base font-medium">{waitingForOpponent ? 'Waiting' : `${turnName}: ${formatTime(timeLeft)}`}</span>
          </div>
          
          <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400 text-sm">
            <Users className="w-4 h-4" />
            <span className="hidden sm:inline">{viewers} watching</span>
            <span className="sm:hidden">{viewers}</span>
          </div>
        </div>
      </div>
    </div>
  );
}