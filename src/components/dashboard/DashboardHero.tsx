import { Button } from "@/components/ui/button";
import { Plus, Play } from "lucide-react";
import { useNavigate } from "react-router";
import { CreateDebateModal } from "../Modals/CreateDebateModal";
import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { v4 as uuidv4 } from "uuid";
import { createDebateSession, getDebateSessions, joinDebateSession, saveDebateSession } from "@/lib/debate-session";

export function DashboardHero() {
    const navigate = useNavigate();
    const { user } = useAuth();
    const [showCreateModal, setShowCreateModal] = useState(false);

    const joinWaitingDebate = () => {
        const waitingSession = getDebateSessions().find(session => session.status === 'waiting');
        if (waitingSession) {
            saveDebateSession(joinDebateSession(waitingSession, user?.name || 'Guest debater'));
            navigate('/dashboard/debate-room', { state: { sessionId: waitingSession.id, role: 'opponent' } });
            return;
        }

        const activeSession = getDebateSessions().find(session => session.status === 'active');
        if (activeSession) {
            navigate('/dashboard/debate-room', { state: { sessionId: activeSession.id, role: 'viewer' } });
            return;
        }

        navigate('/dashboard/debate-room', {
            state: { role: 'viewer', demoTopic: 'Should AI Replace Teachers?', demoField: 'Education', demoOpponent: 'AI Opponent', mode: 'video' },
        });
    };

    return (
        <div className="mb-12">
            <div className="max-w-3xl">
                <h1 className="mb-4 text-3xl font-bold">Welcome back, Alex</h1>
                <p className="text-muted-foreground text-lg mb-6">
                    Ready to engage in thoughtful discourse? Start a new debate or join an ongoing discussion.
                </p>
                <div className="flex flex-wrap gap-4">
                    <Button size="lg" onClick={() => setShowCreateModal(true)}>
                        <Plus className="mr-2 h-5 w-5" />
                        Start a Debate
                    </Button>
                    <Button size="lg" variant="outline" onClick={joinWaitingDebate}>
                        <Play className="mr-2 h-5 w-5" />
                        Join Active Session
                    </Button>
                </div>
            </div>

            {/* Create Debate Modal */}
            {/* {showCreateModal && (
                <CreateDebateModal
                    onClose={() => setShowCreateModal(false)}
                    onCreate={() => {
                        setShowCreateModal(false);
                        navigate('/dashboard/debate-room', { state: settings });
                    }}
                />
            )} */}
              <CreateDebateModal
                isOpen={showCreateModal}
                onClose={setShowCreateModal} // Pass the state setter directly
                onCreate={(settings) => {
                    setShowCreateModal(false);
                    const session = createDebateSession({ ...settings, id: uuidv4() }, user?.name || 'Debater');
                    saveDebateSession(session);
                    navigate('/dashboard/debate-room', {
                        state: { sessionId: session.id, role: 'creator' },
                    });
                }}
            />
        </div>
    );
}