import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, Users } from "lucide-react";
import { liveDebates } from "@/data/dashboardData";
import { useAuth } from "@/context/AuthContext";
import { useNavigate } from "react-router";
import { getDebateSessions, joinDebateSession, saveDebateSession, subscribeToDebateSessions, type DebateSession } from "@/lib/debate-session";

export function LiveDebatesSection() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [sessions, setSessions] = useState<DebateSession[]>(getDebateSessions);

  useEffect(() => subscribeToDebateSessions(() => setSessions(getDebateSessions())), []);

  const enterSession = (session: DebateSession) => {
    if (session.status === 'waiting') {
      saveDebateSession(joinDebateSession(session, user?.name || 'Guest debater'));
      navigate('/dashboard/debate-room', { state: { sessionId: session.id, role: 'opponent' } });
      return;
    }
    navigate('/dashboard/debate-room', { state: { sessionId: session.id, role: 'viewer' } });
  };

  return (
    <section>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <div className="h-2 w-2 rounded-full bg-red-500 animate-pulse" />
          <h3 className="text-lg font-semibold">Live Now</h3>
        </div>
      </div>
      <div className="space-y-4">
        {sessions.filter(session => session.status !== 'finished').map(session => (
          <Card key={session.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0 flex-1">
                  <div className="mb-2 flex flex-wrap items-center gap-2">
                    <Badge variant="outline">{session.field}</Badge>
                    <Badge variant={session.status === 'waiting' ? 'secondary' : 'default'}>
                      {session.status === 'waiting' ? 'Waiting for player' : session.mode === 'video' ? 'Video debate' : `${session.mode} debate`}
                    </Badge>
                  </div>
                  <h4 className="mb-2 font-medium">{session.topic}</h4>
                  <p className="text-sm text-muted-foreground">
                    {session.creatorName} vs {session.opponentName || 'Open seat'} · {session.durationMinutes} min total
                  </p>
                </div>
                <Button size="sm" onClick={() => enterSession(session)}>
                  {session.status === 'waiting' ? 'Join debate' : 'Watch'}
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
        {liveDebates?.map((debate) => (
          <Card key={debate.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <Badge variant="outline">{debate.field}</Badge>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Clock className="h-4 w-4 mr-1" />
                      {debate.timeLeft} remaining
                    </div>
                  </div>
                  <h4 className="mb-2 font-medium">{debate.topic}</h4>
                  <p className="text-sm text-muted-foreground">
                    {debate.participants[0]} vs {debate.participants[1]}
                  </p>
                </div>
                <div className="flex flex-col items-end space-y-2">
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Users className="h-4 w-4 mr-1" />
                    {debate.viewers}
                  </div>
                  <Button
                    size="sm"
                    onClick={() => navigate('/dashboard/debate-room', {
                      state: {
                        demoTopic: debate.topic,
                        demoField: debate.field,
                        demoOpponent: debate.participants[1],
                        durationMinutes: 10,
                        mode: 'video',
                        role: 'viewer',
                      },
                    })}
                  >Watch</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}