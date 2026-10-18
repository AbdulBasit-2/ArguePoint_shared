export function SummaryContent() {
  return (
    <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-6">
      <h3 className="text-slate-900 dark:text-white mb-4 text-xl font-bold">Debate Summary</h3>
      
      <div className="space-y-4">
        <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-xl">
          <h4 className="text-slate-900 dark:text-white mb-2 font-semibold">Your Position</h4>
          <p className="text-slate-600 dark:text-slate-400">
            You argued <strong>against</strong> AI replacing teachers in classrooms, emphasizing the importance 
            of human emotional intelligence, adaptability, and the irreplaceable mentor-student relationship.
          </p>
        </div>

        <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-xl">
          <h4 className="text-slate-900 dark:text-white mb-2 font-semibold">Key Arguments</h4>
          <ul className="space-y-2 text-slate-600 dark:text-slate-400">
            {['Teachers provide emotional support that AI cannot replicate', 
              'Human adaptability in teaching methods based on individual student needs',
              'The role of teachers in developing critical thinking and social skills',
              'AI as a tool to augment, not replace, human educators'].map((arg, i) => (
              <li key={i} className="flex gap-2">
                <span className="text-blue-500">•</span>
                <span>{arg}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="p-4 bg-blue-50 dark:bg-blue-950/30 rounded-xl border border-blue-200 dark:border-blue-900">
          <h4 className="text-slate-900 dark:text-white mb-2 font-semibold">Debate Outcome</h4>
          <p className="text-slate-600 dark:text-slate-400">
            Your emphasis on the human element of education resonated strongly with the audience. 
            The combination of emotional appeals and practical examples gave you the edge.
          </p>
        </div>
      </div>
    </div>
  );
}