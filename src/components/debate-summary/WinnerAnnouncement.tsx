import { Trophy, Award } from 'lucide-react';

interface WinnerAnnouncementProps {
  isWinner: boolean;
  finalScore: number;
  opponentScore: number;
  userName?: string;
}

export function WinnerAnnouncement({ isWinner, finalScore, opponentScore, userName }: WinnerAnnouncementProps) {
  return (
    <div className={`rounded-2xl p-8 md:p-12 mb-8 text-center text-white ${
      isWinner
        ? 'bg-linear-to-r from-amber-400 to-orange-500'
        : 'bg-linear-to-r from-slate-600 to-slate-700'
    }`}>
      <Trophy className="w-16 h-16 mx-auto mb-4" />
      <h2 className="mb-2 text-3xl font-bold">
        {isWinner ? 'Congratulations! You Won!' : 'Great Effort!'}
      </h2>
      <p className="mb-6 text-xl opacity-90">
        Should AI Replace Teachers in Classrooms?
      </p>
      
      <div className="flex justify-center items-center gap-8 mb-6">
        <div className="text-center">
          <div className="text-5xl font-bold mb-2">{finalScore}</div>
          <p className="font-medium">{userName || 'You'}</p>
        </div>
        <div className="text-4xl font-light opacity-75">vs</div>
        <div className="text-center">
          <div className="text-5xl font-bold mb-2">{opponentScore}</div>
          <p className="font-medium">AI Opponent</p>
        </div>
      </div>

      {isWinner && (
        <div className="flex items-center justify-center gap-2 bg-white/20 backdrop-blur-sm py-2 px-4 rounded-full w-fit mx-auto">
          <Award className="w-5 h-5" />
          <span className="font-medium">+50 Reputation Points • +1 Badge Progress</span>
        </div>
      )}
    </div>
  );
}