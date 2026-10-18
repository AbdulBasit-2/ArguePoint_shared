// src/data/debateSummaryData.ts

export const AI_FEEDBACK = {
  logic: {
    score: 78,
    feedback: 'Your arguments were well-structured with clear premises. Consider strengthening your evidence with more specific data points.',
    strengths: ['Clear logical flow', 'Good use of examples'],
    improvements: ['Add statistical evidence', 'Address counterarguments earlier'],
  },
  tone: {
    score: 85,
    feedback: 'Excellent professional tone throughout. You maintained composure even during challenging rebuttals.',
    strengths: ['Respectful language', 'Confident delivery'],
    improvements: ['Reduce filler words', 'Pace yourself in heated moments'],
  },
  evidence: {
    score: 72,
    feedback: 'Good use of examples, but citations were sometimes vague. Specific sources would strengthen credibility.',
    strengths: ['Diverse range of examples', 'Relevant real-world cases'],
    improvements: ['Cite specific studies', 'Use more recent data'],
  },
};

export const VOTE_TIMELINE = [
  { time: '00:05', userVotes: 2, opponentVotes: 1 },
  { time: '00:15', userVotes: 5, opponentVotes: 3 },
  { time: '00:30', userVotes: 8, opponentVotes: 6 },
  { time: '00:45', userVotes: 10, opponentVotes: 8 },
  { time: '01:00', userVotes: 12, opponentVotes: 8 },
];