import { useState, useEffect, useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/button';
import { Clock3, Mic, Users } from 'lucide-react';

// Import Separated Components
import { DebateHeader } from '@/components/debate-room/DebateHeader';
import { VideoFeed } from '@/components/debate-room/VideoFeed';
import { ScoringPanel } from '@/components/debate-room/ScoringPanel';
import { ChatInterface } from '@/components/debate-room/ChatInterface';
import { DebateControls } from '@/components/debate-room/DebateControls';
import {
  createDebateSession,
  getDebateSession,
  grantRebuttalTime,
  passDebateTurn,
  subscribeToDebateSessions,
  updateDebateSession,
  type DebateMode,
  type DebateRole,
  type DebateSession,
  type DebateSide,
} from '@/lib/debate-session';

const SAMPLE_MESSAGES = [
  { id: 1, user: 'Alex K.', message: 'Great point about data privacy!', time: '12:34' },
  { id: 2, user: 'Jordan M.', message: 'I disagree with that premise...', time: '12:35' },
];

interface DebateRoomRouteState {
  sessionId?: string;
  role?: DebateRole | 'viewer';
  demoTopic?: string;
  demoField?: string;
  demoOpponent?: string;
  durationMinutes?: 10 | 20 | 30;
  mode?: DebateMode;
}

function formatClock(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

export default function DebateRoomPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const routeState = location.state as DebateRoomRouteState | null;
  const { user: userData } = useAuth();
  const sessionId = routeState?.sessionId;
  const role = routeState?.role ?? 'creator';
  const userId = userData?.id ?? 'guest-viewer';

  const [savedSession, setSavedSession] = useState<DebateSession | null>(() =>
    sessionId ? getDebateSession(sessionId) ?? null : null
  );
  const [clockNow, setClockNow] = useState(0);
  const [micEnabled, setMicEnabled] = useState(true);
  const [cameraOn, setCameraOn] = useState(true);
  const [videoStream, setVideoStream] = useState<MediaStream | null>(null);
  const [mediaError, setMediaError] = useState('');
  const [messages, setMessages] = useState(SAMPLE_MESSAGES);
  const [aiScore, setAiScore] = useState({ user: 65, opponent: 58 });
  const [viewers] = useState(45);

  const [demoSession] = useState(() => {
    const fallback = createDebateSession({
      id: 'dashboard-demo',
      topic: routeState?.demoTopic ?? 'Should AI Replace Teachers?',
      field: routeState?.demoField ?? 'Education',
      mode: routeState?.mode ?? 'video',
      opponentType: 'ai',
      durationMinutes: routeState?.durationMinutes ?? 10,
    }, 'Alex M.');
    return { ...fallback, opponentName: routeState?.demoOpponent ?? 'AI Opponent' };
  });
  const session = savedSession ?? demoSession;
  const myRole = role === 'viewer' ? null : role;
  const isMyTurn = myRole !== null && session.currentTurn === myRole;
  const currentTurnSeconds = session.currentTurn && session.turnEndsAt
    ? Math.max(0, Math.ceil((session.turnEndsAt - clockNow) / 1000))
    : 0;
  const remainingFor = (side: DebateRole) => side === session.currentTurn && session.turnEndsAt
    ? currentTurnSeconds
    : session.remainingSeconds[side];
  const creatorName = session.creatorName;
  const opponentName = session.opponentName ?? 'Open seat';
  const turnName = session.currentTurn === 'creator' ? creatorName : session.currentTurn === 'opponent' ? opponentName : 'No active turn';
  const waitingForOpponent = session.status === 'waiting';
  const canSendMessage = role !== 'viewer' && isMyTurn && session.status === 'active';
  const canUseMic = session.status === 'active' && isMyTurn && session.mode !== 'text';
  const micOn = canUseMic && micEnabled;
  const canUseExtension = myRole !== null
    && session.status !== 'finished'
    && !session.extraTimeUsed[myRole]
    && (session.extensionWindowOpen || session.endRequested || (session.status === 'active' && currentTurnSeconds <= 60));
  const voteSides = Object.values(session.votes);
  const communityVotes = {
    user: voteSides.filter(side => side === 'creator').length,
    opponent: voteSides.filter(side => side === 'opponent').length,
  };
  const myVote = session.votes[userId] ?? null;
  const participants = { creator: creatorName, opponent: opponentName };

  useEffect(() => {
    if (!sessionId) return;
    const syncSession = () => {
      setSavedSession(getDebateSession(sessionId) ?? null);
      setClockNow(Date.now());
    };
    syncSession();
    return subscribeToDebateSessions(syncSession);
  }, [sessionId]);

  useEffect(() => {
    const refreshClock = () => setClockNow(Date.now());
    const initialRefresh = window.setTimeout(refreshClock, 0);
    const timer = setInterval(refreshClock, 1000);
    window.addEventListener('focus', refreshClock);
    document.addEventListener('visibilitychange', refreshClock);
    return () => {
      window.clearTimeout(initialRefresh);
      clearInterval(timer);
      window.removeEventListener('focus', refreshClock);
      document.removeEventListener('visibilitychange', refreshClock);
    };
  }, []);

  const updateCurrentSession = useCallback((update: (current: DebateSession) => DebateSession) => {
    if (sessionId) {
      const updated = updateDebateSession(sessionId, update);
      if (updated) {
        setSavedSession(updated);
        setClockNow(Date.now());
      }
      return;
    }
    setSavedSession(current => update(current ?? demoSession));
  }, [sessionId, demoSession]);

  useEffect(() => {
    const refreshClock = () => {
      const now = Date.now();
      setClockNow(now);

      if (session.status !== 'active' || !session.currentTurn || !session.turnEndsAt) return;
      if (now >= session.turnEndsAt) {
        const expiredRole = session.currentTurn;
        const expiredDeadline = session.turnEndsAt;
        updateCurrentSession(current => {
          if (current.currentTurn !== expiredRole || current.turnEndsAt !== expiredDeadline || Date.now() < expiredDeadline) return current;
          return passDebateTurn(current, expiredRole);
        });
      } else if (session.turnEndsAt - now <= 60_000 && !session.extensionWindowOpen) {
        updateCurrentSession(current => current.extensionWindowOpen ? current : { ...current, extensionWindowOpen: true });
      }
    };

    const initialRefresh = window.setTimeout(refreshClock, 0);
    const timer = setInterval(refreshClock, 1000);
    window.addEventListener('focus', refreshClock);
    document.addEventListener('visibilitychange', refreshClock);
    return () => {
      window.clearTimeout(initialRefresh);
      clearInterval(timer);
      window.removeEventListener('focus', refreshClock);
      document.removeEventListener('visibilitychange', refreshClock);
    };
  }, [session, updateCurrentSession]);

  useEffect(() => {
    if (session.status !== 'active' || role === 'viewer' || session.mode === 'text') {
      return;
    }

    const needsVideo = session.mode === 'video' && cameraOn;
    const needsAudio = canUseMic && micEnabled;
    if (!needsVideo && !needsAudio) {
      return;
    }

    if (!navigator.mediaDevices?.getUserMedia) {
      const errorTimer = window.setTimeout(() => setMediaError('Camera and microphone are not available in this browser.'), 0);
      return () => window.clearTimeout(errorTimer);
    }

    let disposed = false;
    let stream: MediaStream | null = null;
    navigator.mediaDevices.getUserMedia({ video: needsVideo, audio: needsAudio })
      .then(media => {
        setMediaError('');
        if (disposed) {
          media.getTracks().forEach(track => track.stop());
          return;
        }
        stream = media;
        setVideoStream(media);
      })
      .catch(() => setMediaError('Allow camera or microphone access in your browser to use live media.'));

    return () => {
      disposed = true;
      stream?.getTracks().forEach(track => track.stop());
      setVideoStream(current => current === stream ? null : current);
    };
  }, [cameraOn, canUseMic, micEnabled, role, session.mode, session.status]);

  useEffect(() => {
    const timer = setInterval(() => {
      if (Math.random() > 0.7) {
        setAiScore(prev => ({
          user: Math.min(100, prev.user + Math.floor(Math.random() * 3)),
          opponent: Math.min(100, prev.opponent + Math.floor(Math.random() * 3)),
        }));
      }
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleSendMessage = (text: string) => {
    if (!canSendMessage) return;
    setMessages([...messages, {
      id: messages.length + 1,
      user: userData?.name || 'You',
      message: text,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    }]);
  };

  const handleVote = (side: DebateSide) => {
    if (role !== 'viewer' || myVote || session.status !== 'active') return;
    updateCurrentSession(current => ({
      ...current,
      votes: { ...current.votes, [userId]: side },
    }));
  };

  const handlePassTurn = () => {
    if (!myRole || !isMyTurn) return;
    updateCurrentSession(current => passDebateTurn(current, myRole));
  };

  const handleUseExtension = () => {
    if (!myRole || !canUseExtension) return;
    updateCurrentSession(current => grantRebuttalTime(current, myRole));
  };

  const handleRequestEnd = () => {
    if (role === 'viewer' || session.status === 'finished') return;
    updateCurrentSession(current => ({ ...current, endRequested: true, extensionWindowOpen: true }));
  };

  const handleFinishDebate = () => {
    if (role === 'viewer') return;
    updateCurrentSession(current => ({ ...current, status: 'finished', currentTurn: null, turnEndsAt: null, endRequested: false, extensionWindowOpen: false }));
  };

  const setMicrophone = (enabled: boolean) => {
    if (canUseMic) setMicEnabled(enabled);
  };

  const creatorScore = aiScore.user + communityVotes.user;
  const opponentScore = aiScore.opponent + communityVotes.opponent;
  const showEndgameOption = session.status === 'active' && session.extensionWindowOpen;

  return (
    <div className="h-[calc(100vh-4rem)] bg-slate-50 dark:bg-slate-950 flex flex-col transition-colors">
      {waitingForOpponent && (
        <div className="flex items-center justify-center gap-2 bg-amber-100 px-4 py-3 text-center text-sm font-medium text-amber-950 dark:bg-amber-950 dark:text-amber-100">
          <Users className="h-4 w-4" /> Waiting for another debater. Your clock starts when both players join.
        </div>
      )}

      <DebateHeader
        timeLeft={currentTurnSeconds}
        viewers={viewers}
        topic={session.topic}
        field={session.field}
        mode={session.mode}
        waitingForOpponent={waitingForOpponent}
        turnName={turnName}
      />

      <main className="flex-1 container mx-auto p-4 flex flex-col lg:flex-row gap-4 overflow-hidden">
        <div className="flex-1 flex flex-col gap-4 overflow-y-auto lg:overflow-visible custom-scrollbar">
          <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-foreground">
                  {waitingForOpponent ? 'Waiting for opponent' : session.status === 'finished' ? 'Debate finished' : `${turnName} has the floor`}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {role === 'viewer' ? 'You are watching this debate.' : isMyTurn ? 'Your turn. The other microphone is locked.' : 'Your microphone is locked while the other debater speaks.'}
                </p>
              </div>
              <div className="flex gap-3 text-right">
                <div className="min-w-24 rounded-lg bg-blue-50 px-3 py-2 dark:bg-blue-950/40">
                  <p className="truncate text-xs text-blue-700 dark:text-blue-300">{creatorName}</p>
                  <p className="font-mono font-semibold text-foreground">{formatClock(remainingFor('creator'))}</p>
                </div>
                <div className="min-w-24 rounded-lg bg-teal-50 px-3 py-2 dark:bg-teal-950/40">
                  <p className="truncate text-xs text-teal-700 dark:text-teal-300">{opponentName}</p>
                  <p className="font-mono font-semibold text-foreground">{formatClock(remainingFor('opponent'))}</p>
                </div>
              </div>
            </div>
          </section>

          {session.endRequested && (
            <section className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-300 bg-amber-50 p-4 text-amber-950 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-100">
              <p className="text-sm font-medium">End-of-debate options are open to both players.</p>
              <div className="flex flex-wrap gap-2">
                {canUseExtension && <Button size="sm" onClick={handleUseExtension}>Take my 2-minute rebuttal</Button>}
                {role !== 'viewer' && <Button size="sm" variant="outline" onClick={handleFinishDebate}>Finish debate now</Button>}
              </div>
            </section>
          )}

          {showEndgameOption && !session.endRequested && canUseExtension && (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-blue-200 bg-blue-50 px-4 py-3 text-blue-950 dark:border-blue-900 dark:bg-blue-950/30 dark:text-blue-100">
              <p className="flex items-center gap-2 text-sm"><Clock3 className="h-4 w-4" /> Endgame rebuttal is available to both debaters.</p>
              <Button size="sm" onClick={handleUseExtension}>Add 2 minutes to my clock</Button>
            </div>
          )}

          {session.mode !== 'text' && (
            <div className="grid grid-cols-1 gap-4 shrink-0 md:grid-cols-2">
              <VideoFeed
                name={creatorName}
                score={creatorScore}
                colorFrom="from-blue-600"
                colorTo="to-blue-800"
                micOn={session.currentTurn === 'creator' && session.status === 'active'}
                cameraOn={role === 'creator' && cameraOn && session.mode === 'video'}
                videoStream={role === 'creator' && session.mode === 'video' ? videoStream : null}
                label={role === 'creator' ? 'You' : 'Creator'}
              />
              <VideoFeed
                name={opponentName}
                isAi={session.opponentType === 'ai'}
                score={opponentScore}
                colorFrom="from-teal-600"
                colorTo="to-teal-800"
                micOn={session.currentTurn === 'opponent' && session.status === 'active'}
                cameraOn={role === 'opponent' && cameraOn && session.mode === 'video'}
                videoStream={role === 'opponent' && session.mode === 'video' ? videoStream : null}
                label={role === 'opponent' ? 'You' : session.opponentType === 'ai' ? 'AI opponent' : 'Opponent'}
              />
            </div>
          )}

          {session.mode === 'text' && (
            <div className="rounded-xl border border-slate-200 bg-white p-5 text-sm text-muted-foreground dark:border-slate-800 dark:bg-slate-900">
              <div className="mb-2 flex items-center gap-2 font-medium text-foreground"><Mic className="h-4 w-4" /> Text debate</div>
              Video and microphone are off for this format. Use the debate chat to present your arguments.
            </div>
          )}

          {mediaError && <p role="status" className="text-sm text-amber-700 dark:text-amber-300">{mediaError}</p>}

          <ScoringPanel
            aiScore={aiScore}
            communityVotes={communityVotes}
            participants={participants}
            myVote={myVote}
            canVote={role === 'viewer' && session.status === 'active' && !myVote}
            onVote={handleVote}
          />

          <DebateControls
            micOn={micOn}
            setMicOn={setMicrophone}
            cameraOn={cameraOn}
            setCameraOn={setCameraOn}
            canUseMic={canUseMic}
            showMicrophone={session.mode !== 'text' && role !== 'viewer'}
            showCamera={session.mode === 'video' && role !== 'viewer'}
            canPassTurn={isMyTurn && session.status === 'active'}
            canRequestEnd={role !== 'viewer' && session.status !== 'finished'}
            canSendMessage={canSendMessage}
            onPassTurn={handlePassTurn}
            onRequestEnd={handleRequestEnd}
            messages={messages}
            onSendMessage={handleSendMessage}
            viewers={viewers}
          />
          {session.status === 'finished' && role !== 'viewer' && (
            <Button onClick={() => navigate('/dashboard/debate-summary')}>View debate summary</Button>
          )}
        </div>

        <div className="hidden lg:flex w-80 xl:w-96 shrink-0 h-full pb-0">
          <ChatInterface 
            messages={messages} 
            onSendMessage={handleSendMessage} 
            viewers={viewers}
            canSendMessage={canSendMessage}
            className="w-full h-full rounded-2xl shadow-sm"
          />
        </div>
      </main>
    </div>
  );
}