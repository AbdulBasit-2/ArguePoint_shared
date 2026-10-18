export type DebateMode = 'text' | 'voice' | 'video';
export type DebateRole = 'creator' | 'opponent';
export type DebateSide = DebateRole;

export interface DebateSession {
  id: string;
  topic: string;
  field: string;
  mode: DebateMode;
  opponentType: 'ai' | 'human';
  durationMinutes: 10 | 20 | 30;
  creatorName: string;
  opponentName: string | null;
  status: 'waiting' | 'active' | 'finished';
  currentTurn: DebateRole | null;
  turnEndsAt: number | null;
  remainingSeconds: Record<DebateRole, number>;
  forfeited: Record<DebateRole, boolean>;
  extraTimeUsed: Record<DebateRole, boolean>;
  extensionWindowOpen: boolean;
  endRequested: boolean;
  votes: Record<string, DebateSide>;
}

const STORAGE_KEY = 'argue_point_debate_sessions';
const UPDATE_EVENT = 'argue-point-debates-updated';

export function getDebateSessions(): DebateSession[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) as DebateSession[] : [];
  } catch {
    return [];
  }
}

export function getDebateSession(id: string): DebateSession | undefined {
  return getDebateSessions().find(session => session.id === id);
}

export function saveDebateSession(session: DebateSession): void {
  const sessions = getDebateSessions();
  const existingIndex = sessions.findIndex(item => item.id === session.id);
  if (existingIndex === -1) {
    sessions.unshift(session);
  } else {
    sessions[existingIndex] = session;
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(sessions));
  window.dispatchEvent(new Event(UPDATE_EVENT));
}

export function updateDebateSession(
  id: string,
  update: (session: DebateSession) => DebateSession,
): DebateSession | undefined {
  const session = getDebateSession(id);
  if (!session) return undefined;
  const updatedSession = update(session);
  saveDebateSession(updatedSession);
  return updatedSession;
}

export function subscribeToDebateSessions(onChange: () => void): () => void {
  window.addEventListener('storage', onChange);
  window.addEventListener(UPDATE_EVENT, onChange);
  return () => {
    window.removeEventListener('storage', onChange);
    window.removeEventListener(UPDATE_EVENT, onChange);
  };
}

export function createDebateSession(
  settings: {
    id: string;
    topic: string;
    field: string;
    mode: DebateMode;
    opponentType: 'ai' | 'human';
    durationMinutes: 10 | 20 | 30;
  },
  creatorName: string,
): DebateSession {
  const halfDurationSeconds = settings.durationMinutes * 30;
  const isWaiting = settings.opponentType === 'human';
  const now = Date.now();

  return {
    ...settings,
    creatorName,
    opponentName: isWaiting ? null : 'AI Opponent',
    status: isWaiting ? 'waiting' : 'active',
    currentTurn: isWaiting ? null : 'creator',
    turnEndsAt: isWaiting ? null : now + halfDurationSeconds * 1000,
    remainingSeconds: { creator: halfDurationSeconds, opponent: halfDurationSeconds },
    forfeited: { creator: false, opponent: false },
    extraTimeUsed: { creator: false, opponent: false },
    extensionWindowOpen: false,
    endRequested: false,
    votes: {},
  };
}

export function joinDebateSession(session: DebateSession, opponentName: string): DebateSession {
  const now = Date.now();
  return {
    ...session,
    opponentName,
    status: 'active',
    currentTurn: 'creator',
    turnEndsAt: now + session.remainingSeconds.creator * 1000,
  };
}

export function passDebateTurn(session: DebateSession, role: DebateRole, now = Date.now()): DebateSession {
  if (session.status !== 'active' || session.currentTurn !== role) return session;

  const nextRole: DebateRole = role === 'creator' ? 'opponent' : 'creator';
  const remainingSeconds = { ...session.remainingSeconds, [role]: 0 };
  const forfeited = { ...session.forfeited, [role]: true };
  const hasNextTurn = !forfeited[nextRole] && remainingSeconds[nextRole] > 0;

  return {
    ...session,
    remainingSeconds,
    forfeited,
    status: hasNextTurn ? 'active' : 'finished',
    currentTurn: hasNextTurn ? nextRole : null,
    turnEndsAt: hasNextTurn ? now + remainingSeconds[nextRole] * 1000 : null,
    extensionWindowOpen: hasNextTurn && session.extensionWindowOpen,
    endRequested: hasNextTurn && session.endRequested,
  };
}

export function grantRebuttalTime(session: DebateSession, role: DebateRole, now = Date.now()): DebateSession {
  if (session.status === 'finished' || session.extraTimeUsed[role]) return session;

  const remainingSeconds = { ...session.remainingSeconds, [role]: session.remainingSeconds[role] + 120 };
  const forfeited = { ...session.forfeited, [role]: false };
  const extraTimeUsed = { ...session.extraTimeUsed, [role]: true };
  const bothUsed = extraTimeUsed.creator && extraTimeUsed.opponent;
  const startsTurn = session.currentTurn === null;

  return {
    ...session,
    remainingSeconds,
    forfeited,
    extraTimeUsed,
    extensionWindowOpen: !bothUsed,
    endRequested: !bothUsed && session.endRequested,
    status: 'active',
    currentTurn: startsTurn ? role : session.currentTurn,
    turnEndsAt: startsTurn ? now + 120_000 : session.currentTurn === role && session.turnEndsAt
      ? session.turnEndsAt + 120_000
      : session.turnEndsAt,
  };
}