import { useState } from 'react';
import { Mic, MessageSquare, Bot, Users, Video, Clock } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter
} from "@/components/ui/dialog"; // Import Shadcn Dialog
import { Button } from "@/components/ui/button"; // Reuse your button component
import { Label } from '../ui/label';
import type { DebateMode } from '@/lib/debate-session';

interface CreateDebateModalProps {
  // We change props slightly to fit the "Controlled Component" pattern of Shadcn
  isOpen: boolean;
  onClose: (open: boolean) => void;
  onCreate: (settings: {
    topic: string;
    field: string;
    mode: DebateMode;
    opponentType: 'ai' | 'human';
    durationMinutes: 10 | 20 | 30;
  }) => void;
}

const CATEGORIES = [
  { id: 'politics', name: 'Politics', emoji: '🏛️' },
  { id: 'law', name: 'Law', emoji: '⚖️' },
  { id: 'ai-ethics', name: 'AI Ethics', emoji: '🤖' },
  { id: 'education', name: 'Education', emoji: '📚' },
];

export function CreateDebateModal({ isOpen, onClose, onCreate }: CreateDebateModalProps) {
  const [topic, setTopic] = useState('');
  const [category, setCategory] = useState('');
  const [mode, setMode] = useState<DebateMode>('video');
  const [opponentType, setOpponentType] = useState<'ai' | 'human'>('ai');
  const [durationMinutes, setDurationMinutes] = useState<10 | 20 | 30>(10);

  const handleCreate = () => {
    if (topic.trim() && category) {
      onCreate({ topic: topic.trim(), field: category, mode, opponentType, durationMinutes });
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      {/* max-w-2xl matches your previous width. max-h-[90vh] ensures it fits on screen */}
      <DialogContent className="sm:max-w-2xl max-h-[90vh] flex flex-col p-0 gap-0 overflow-hidden">

        {/* Header */}
        <DialogHeader className="px-6 py-4 border-b border-slate-200 dark:border-slate-800">
          <DialogTitle>Create New Debate</DialogTitle>
        </DialogHeader>

        {/* Scrollable Content Area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">

          {/* Topic Input */}
          <div>
            <Label className="block text-slate-700 dark:text-slate-300 mb-2 font-medium">
              Debate Topic
            </Label>
            <input
              type="text"
              value={topic}
              maxLength={200}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g., Should schools ban smartphones in classrooms?"
              className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400"
            />
            <p className="text-slate-500 dark:text-slate-400 mt-1 text-xs text-right">{topic.length}/200</p>
          </div>

          {/* Category Selection */}
          <div>
            <Label className="block text-slate-700 dark:text-slate-300 mb-3 font-medium">
              Field Category
            </Label>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  aria-pressed={category === cat.id}
                  onClick={() => setCategory(cat.id)}
                  className={`p-4 rounded-xl border-2 transition-all text-center ${category === cat.id
                      ? 'border-blue-500 dark:border-blue-400 bg-blue-50 dark:bg-blue-950/30'
                      : 'border-slate-300 dark:border-slate-700 hover:border-slate-400 dark:hover:border-slate-600'
                    }`}
                >
                  <div className="text-2xl mb-1">{cat.emoji}</div>
                  <div className="text-slate-900 dark:text-white font-medium">{cat.name}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Debate Mode */}
          <div>
            <Label className="block text-slate-700 dark:text-slate-300 mb-3 font-medium">
              Debate Mode
            </Label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <button
                type="button"
                aria-pressed={mode === 'text'}
                onClick={() => setMode('text')}
                className={`p-5 rounded-xl border-2 transition-all ${mode === 'text'
                    ? 'border-blue-500 dark:border-blue-400 bg-blue-50 dark:bg-blue-950/30'
                    : 'border-slate-300 dark:border-slate-700 hover:border-slate-400 dark:hover:border-slate-600'
                  }`}
              >
                <MessageSquare className={`w-8 h-8 mb-2 ${mode === 'text' ? 'text-blue-600 dark:text-blue-400' : 'text-slate-400'
                  }`} />
                <h4 className="text-slate-900 dark:text-white mb-1 font-semibold">Text Debate</h4>
              </button>

              <button
                type="button"
                onClick={() => setMode('voice')}
                aria-pressed={mode === 'voice'}
                className={`p-5 rounded-xl border-2 transition-all ${mode === 'voice'
                    ? 'border-blue-500 dark:border-blue-400 bg-blue-50 dark:bg-blue-950/30'
                    : 'border-slate-300 dark:border-slate-700 hover:border-slate-400 dark:hover:border-slate-600'
                  }`}
              >
                <Mic className={`w-8 h-8 mb-2 ${mode === 'voice' ? 'text-blue-600 dark:text-blue-400' : 'text-slate-400'
                  }`} />
                <h4 className="text-slate-900 dark:text-white mb-1 font-semibold">Voice Debate</h4>
              </button>
              <button
                type="button"
                aria-pressed={mode === 'video'}
                onClick={() => setMode('video')}
                className={`p-5 rounded-xl border-2 transition-all ${mode === 'video'
                    ? 'border-blue-500 dark:border-blue-400 bg-blue-50 dark:bg-blue-950/30'
                    : 'border-slate-300 dark:border-slate-700 hover:border-slate-400 dark:hover:border-slate-600'
                  }`}
              >
                <Video className={`w-8 h-8 mb-2 ${mode === 'video' ? 'text-blue-600 dark:text-blue-400' : 'text-slate-400'}`} />
                <h4 className="text-slate-900 dark:text-white mb-1 font-semibold">Video Debate</h4>
              </button>
            </div>
          </div>


          {/* Opponent Selection */}
          <div>
            <Label className="block text-slate-700 dark:text-slate-300 mb-3 font-medium">
              Select Opponent
            </Label>
            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                aria-pressed={opponentType === 'ai'}
                onClick={() => setOpponentType('ai')}
                className={`p-5 rounded-xl border-2 transition-all ${opponentType === 'ai'
                    ? 'border-blue-500 dark:border-blue-400 bg-blue-50 dark:bg-blue-950/30'
                    : 'border-slate-300 dark:border-slate-700 hover:border-slate-400 dark:hover:border-slate-600'
                  }`}
              >
                <Bot className={`w-8 h-8 mb-2 ${opponentType === 'ai' ? 'text-blue-600 dark:text-blue-400' : 'text-slate-400'}`} />
                <h4 className="text-slate-900 dark:text-white mb-1 font-semibold">AI Opponent</h4>
                <p className="text-sm text-slate-500 dark:text-slate-400">Start instantly with AI</p>
              </button>

              <button
                type="button"
                aria-pressed={opponentType === 'human'}
                onClick={() => setOpponentType('human')}
                className={`p-5 rounded-xl border-2 transition-all ${opponentType === 'human'
                    ? 'border-blue-500 dark:border-blue-400 bg-blue-50 dark:bg-blue-950/30'
                    : 'border-slate-300 dark:border-slate-700 hover:border-slate-400 dark:hover:border-slate-600'
                  }`}
              >
                <Users className={`w-8 h-8 mb-2 ${opponentType === 'human' ? 'text-blue-600 dark:text-blue-400' : 'text-slate-400'}`} />
                <h4 className="text-slate-900 dark:text-white mb-1 font-semibold">Human Opponent</h4>
                <p className="text-sm text-slate-500 dark:text-slate-400">The clock starts when both players join</p>
              </button>
            </div>
          </div>

          <div>
            <Label className="block text-slate-700 dark:text-slate-300 mb-3 font-medium">
              Debate clock
            </Label>
            <div className="grid grid-cols-3 gap-3">
              {([10, 20, 30] as const).map(minutes => (
                <button
                  key={minutes}
                  type="button"
                  aria-pressed={durationMinutes === minutes}
                  onClick={() => setDurationMinutes(minutes)}
                  className={`rounded-xl border-2 p-4 text-left transition-colors ${durationMinutes === minutes
                    ? 'border-blue-500 bg-blue-50 dark:border-blue-400 dark:bg-blue-950/30'
                    : 'border-slate-300 hover:border-slate-400 dark:border-slate-700 dark:hover:border-slate-600'
                    }`}
                >
                  <span className="block text-lg font-semibold text-slate-900 dark:text-white">{minutes} min</span>
                  <span className="mt-1 block text-sm text-slate-500 dark:text-slate-400">{minutes / 2} min each</span>
                </button>
              ))}
            </div>
            <p className="mt-2 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
              <Clock className="h-4 w-4" /> Each player gets half the selected time.
            </p>
          </div>
        </div>

        {/* Footer */}
        <DialogFooter className="px-6 py-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 sm:justify-between gap-3">
          <Button variant="outline" onClick={() => onClose(false)} className="px-6">
            Cancel
          </Button>
          <Button
            onClick={handleCreate}
            disabled={!topic.trim() || !category}
            className="px-6 flex-1 sm:flex-none bg-blue-600 hover:bg-blue-700"
          >
            <Users className="w-5 h-5 mr-2" />
            Open Waiting Room
          </Button>
        </DialogFooter>

      </DialogContent>
    </Dialog>
  );
}