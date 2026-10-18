import { Mic, MicOff, Video, VideoOff, Flag, MessageSquare, SkipForward } from 'lucide-react';
import { Dialog, DialogContent, DialogTrigger, DialogTitle } from "@/components/ui/dialog";
import { ChatInterface, type DebateChatMessage } from './ChatInterface';

interface DebateControlsProps {
  micOn: boolean;
  setMicOn: (val: boolean) => void;
  cameraOn: boolean;
  setCameraOn: (val: boolean) => void;
  canUseMic: boolean;
  showMicrophone: boolean;
  showCamera: boolean;
  canPassTurn: boolean;
  canRequestEnd: boolean;
  canSendMessage: boolean;
  onPassTurn: () => void;
  onRequestEnd: () => void;
  messages: DebateChatMessage[];
  onSendMessage: (msg: string) => void;
  viewers: number;
}

export function DebateControls({ 
  micOn, setMicOn, 
  cameraOn, setCameraOn, 
  canUseMic, showMicrophone, showCamera, canPassTurn, canRequestEnd,
  canSendMessage,
  onPassTurn, onRequestEnd,
  messages, onSendMessage, viewers 
}: DebateControlsProps) {
  
  return (
    <div className="mt-auto pb-2  shrink-0">
      <div className="flex justify-center gap-3 md:gap-6">
        {showMicrophone && (
          <button
            type="button"
            aria-label={canUseMic ? (micOn ? 'Mute microphone' : 'Turn on microphone') : 'Microphone unavailable during opponent turn'}
            title={canUseMic ? 'Toggle microphone' : 'Your microphone is disabled during the opponent’s turn'}
            disabled={!canUseMic}
            onClick={() => setMicOn(!micOn)}
            className={`w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center transition-all shadow-lg border border-slate-200 dark:border-slate-700 disabled:cursor-not-allowed disabled:opacity-50 ${
              micOn
                ? 'bg-white dark:bg-slate-800 text-slate-700 dark:text-white hover:bg-slate-50 dark:hover:bg-slate-700'
                : 'bg-red-600 text-white hover:bg-red-700 border-red-600'
            }`}
          >
            {micOn ? <Mic className="w-5 h-5 md:w-6 md:h-6" /> : <MicOff className="w-5 h-5 md:w-6 md:h-6" />}
          </button>
        )}
        
        {showCamera && <button
          type="button"
          aria-label={cameraOn ? 'Turn camera off' : 'Turn camera on'}
          onClick={() => setCameraOn(!cameraOn)} 
          className={`w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center transition-all shadow-lg border border-slate-200 dark:border-slate-700 ${
            cameraOn 
              ? 'bg-white dark:bg-slate-800 text-slate-700 dark:text-white hover:bg-slate-50 dark:hover:bg-slate-700' 
              : 'bg-red-600 text-white hover:bg-red-700 border-red-600'
          }`}
        >
          {cameraOn ? <Video className="w-5 h-5 md:w-6 md:h-6" /> : <VideoOff className="w-5 h-5 md:w-6 md:h-6" />}
        </button>}

        <button className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-white dark:bg-slate-800 text-yellow-500 dark:text-yellow-400 hover:bg-slate-50 dark:hover:bg-slate-700 flex items-center justify-center transition-all shadow-lg border border-slate-200 dark:border-slate-700">
          <Flag className="w-5 h-5 md:w-6 md:h-6" />
        </button>

        {/* Mobile Chat Trigger */}
        <Dialog>
          <DialogTrigger asChild>
            <button className="lg:hidden w-12 h-12 md:w-14 md:h-14 rounded-full bg-white dark:bg-slate-800 text-blue-600 dark:text-blue-400 hover:bg-slate-50 dark:hover:bg-slate-700 flex items-center justify-center transition-all relative shadow-lg border border-slate-200 dark:border-slate-700">
              <MessageSquare className="w-5 h-5 md:w-6 md:h-6" />
              <span className="absolute top-0 right-0 w-3 h-3 bg-red-500 rounded-full border-2 border-white dark:border-slate-900" />
            </button>
          </DialogTrigger>
          <DialogContent className="bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-800 p-0 h-[80vh] flex flex-col sm:max-w-md">
            <DialogTitle className="p-4 border-b border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white">Live Chat & Audience</DialogTitle>
            <ChatInterface 
              messages={messages} 
              onSendMessage={onSendMessage} 
              viewers={viewers}
              canSendMessage={canSendMessage}
              className="flex-1 rounded-none border-0" 
            />
          </DialogContent>
        </Dialog>

        {canPassTurn && (
          <button type="button" onClick={onPassTurn} className="inline-flex items-center gap-2 rounded-full border border-amber-300 bg-amber-50 px-4 py-3 text-sm font-semibold text-amber-900 hover:bg-amber-100 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200 dark:hover:bg-amber-950">
            <SkipForward className="h-4 w-4" />
            Pass turn
          </button>
        )}
        {canRequestEnd && <button
          type="button"
          onClick={onRequestEnd}
          className="px-5 py-3 bg-red-600 hover:bg-red-700 text-white rounded-full transition-all font-medium text-sm md:text-base shadow-lg"
        >
          End debate
        </button>}
      </div>
    </div>
  );
}