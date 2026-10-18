// data/dashboardData.ts

export interface ITopic {
  id: number;
  title: string;
  category: string;
  participants: number;
  image: string;
}

export interface IDebate {
  id: number;
  topic: string;
  field: string;
  timeLeft: string;
  participants: string[];
  viewers: number;
}

export const trendingTopics: ITopic[] = [
  {
    id: 1,
    title: "Should AI replace teachers in classrooms?",
    category: "Education",
    participants: 234,
    image: "https://images.unsplash.com/photo-1758873269317-51888e824b28?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: 2,
    title: "Universal Basic Income: Solution or Problem?",
    category: "Economics",
    participants: 456,
    image: "https://images.unsplash.com/photo-1764874299006-bf4266427ec9?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: 3,
    title: "Climate Action vs. Economic Growth",
    category: "Politics",
    participants: 789,
    image: "https://images.unsplash.com/photo-1758518729685-f88df7890776?auto=format&fit=crop&w=400&q=80",
  },
];

export const liveDebates: IDebate[] = [
  {
    id: 1,
    topic: "Voter Rights Reform",
    field: "Politics",
    timeLeft: "12:34",
    participants: ["Alex M.", "Jordan K."],
    viewers: 45,
  },
  {
    id: 2,
    topic: "AI Ethics in Healthcare",
    field: "AI Ethics",
    timeLeft: "08:15",
    participants: ["Sam P.", "AI Opponent"],
    viewers: 67,
  },
  {
    id: 3,
    topic: "Remote Work Future",
    field: "Business",
    timeLeft: "05:42",
    participants: ["Taylor R.", "Morgan L."],
    viewers: 89,
  },
];