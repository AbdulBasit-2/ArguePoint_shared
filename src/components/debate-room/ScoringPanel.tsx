import { useState } from 'react';
import { Brain, ThumbsUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import type { DebateSide } from '@/lib/debate-session';

interface ScoringPanelProps {
  aiScore: { user: number; opponent: number };
  communityVotes: { user: number; opponent: number };
  participants: { creator: string; opponent: string };
  myVote: DebateSide | null;
  canVote: boolean;
  onVote: (side: DebateSide) => void;
}

export function ScoringPanel({ aiScore, communityVotes, participants, myVote, canVote, onVote }: ScoringPanelProps) {
  const [voteDialogOpen, setVoteDialogOpen] = useState(false);

  const castVote = (side: DebateSide) => {
    onVote(side);
    setVoteDialogOpen(false);
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl px-6 py-3 border border-slate-200 dark:border-slate-800 shadow-sm transition-colors">
      <h3 className="text-slate-900 dark:text-white mb-4 flex items-center gap-2 font-medium">
        <Brain className="w-5 h-5 text-blue-600 dark:text-blue-400" />
        Real-Time Analytics
      </h3>
      
      <div className="space-y-6">
        {/* Argument scores */}
        <div>
          <div className="flex justify-between text-slate-600 dark:text-slate-400 mb-2 text-sm">
            <span>AI Logic Score</span>
            <div className="flex gap-4 font-mono font-medium">
              <span className="text-blue-600 dark:text-blue-400">{participants.creator}: {aiScore.user}%</span>
              <span className="text-teal-600 dark:text-teal-400">{participants.opponent}: {aiScore.opponent}%</span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="h-2 bg-slate-100 dark:bg-slate-950 rounded-full overflow-hidden border border-slate-200 dark:border-slate-800">
              <div className="h-full bg-blue-600 transition-all duration-1000 ease-out" style={{ width: `${aiScore.user}%` }} />
            </div>
            <div className="h-2 bg-slate-100 dark:bg-slate-950 rounded-full overflow-hidden border border-slate-200 dark:border-slate-800 dir-rtl">
              <div className="h-full bg-teal-600 transition-all duration-1000 ease-out" style={{ width: `${aiScore.opponent}%` }} />
            </div>
          </div>
        </div>

        {/* Community Votes */}
        <div>
          <div className="flex justify-between text-slate-600 dark:text-slate-400 mb-2 text-sm">
            <span>Community Votes</span>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">
              <div className="flex items-center justify-between gap-2 text-sm">
                <span className="truncate text-blue-700 dark:text-blue-300">{participants.creator}</span>
                <span className="font-mono font-semibold text-foreground">{communityVotes.user}</span>
              </div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                <div className="h-full bg-blue-600 transition-all duration-500" style={{ width: `${Math.min(100, communityVotes.user * 5)}%` }} />
              </div>
            </div>
            <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">
              <div className="flex items-center justify-between gap-2 text-sm">
                <span className="truncate text-teal-700 dark:text-teal-300">{participants.opponent}</span>
                <span className="font-mono font-semibold text-foreground">{communityVotes.opponent}</span>
              </div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                <div className="h-full bg-teal-600 transition-all duration-500" style={{ width: `${Math.min(100, communityVotes.opponent * 5)}%` }} />
              </div>
            </div>
          </div>
        </div>
      </div>

      <Dialog open={voteDialogOpen} onOpenChange={setVoteDialogOpen}>
        <DialogTrigger asChild>
          <Button className="mt-6 w-full" disabled={!canVote}>
            <ThumbsUp className="h-4 w-4" />
            {myVote ? `Voted for ${myVote === 'creator' ? participants.creator : participants.opponent}` : 'Cast your vote'}
          </Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Cast your vote</DialogTitle>
            <DialogDescription>Choose the debater whose argument you support.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-3 sm:grid-cols-2">
            <Button variant="outline" className="h-auto min-h-12 whitespace-normal py-3" onClick={() => castVote('creator')}>
              {participants.creator}
            </Button>
            <Button variant="outline" className="h-auto min-h-12 whitespace-normal py-3" onClick={() => castVote('opponent')}>
              {participants.opponent}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}