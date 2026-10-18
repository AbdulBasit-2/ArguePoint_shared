import { VOTE_TIMELINE } from "@/data/debateData";

export function VoteStats() {
  return (
    <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-6">
      <h3 className="text-slate-900 dark:text-white mb-6 text-xl font-bold">Vote Timeline</h3>
      <div className="space-y-4">
        {VOTE_TIMELINE.map((point, idx) => (
          <div key={idx} className="space-y-2">
            <div className="flex justify-between text-slate-600 dark:text-slate-400 text-sm">
              <span>{point.time}</span>
              <div className="flex gap-8">
                <span className="text-blue-600 dark:text-blue-400 font-medium">You: {point.userVotes}</span>
                <span className="text-teal-600 dark:text-teal-400 font-medium">Opponent: {point.opponentVotes}</span>
              </div>
            </div>
            <div className="relative h-4 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
              <div
                className="absolute left-0 top-0 h-full bg-blue-500"
                style={{ width: `${(point.userVotes / (point.userVotes + point.opponentVotes)) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}