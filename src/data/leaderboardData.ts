import { v4 as uuidv4 } from "uuid";

export const CATEGORIES = [
  { id: 'all', name: 'All Categories', emoji: '🌐' },
  { id: 'politics', name: 'Politics', emoji: '🏛️' },
  { id: 'education', name: 'Education', emoji: '📚' },
  { id: 'ai-ethics', name: 'AI Ethics', emoji: '🤖' },
  { id: 'business', name: 'Business', emoji: '💼' },
  { id: 'environment', name: 'Environment', emoji: '🌍' },
  { id: 'law', name: 'Law', emoji: '⚖️' },
];

export const TIME_PERIODS = [
  { id: 'all-time', name: 'All Time' },
  { id: 'monthly', name: 'This Month' },
  { id: 'weekly', name: 'This Week' },
  { id: 'daily', name: 'Today' },
];

export interface ILeaderboardUser {
  id: string;
  rank: number;
  name: string;
  avatar: string;
  score: number;
  totalDebates: number;
  wins: number;
  winRate: number;
  topCategories: string[];
  streak: number;
  reputation: number;
  badges: number;
}

export const generateLeaderboardData = (category: string, currentUserId?: string): ILeaderboardUser[] => {
  const names = [
    'Alexandra Chen', 'Marcus Johnson', 'Sarah Williams', 'David Kim', 'Elena Rodriguez',
    'James Taylor', 'Priya Patel', 'Michael Brown', 'Sophia Martinez', 'Daniel Lee',
    'Emma Wilson', 'Ryan Anderson', 'Olivia Garcia', 'Lucas Miller', 'Ava Davis',
    'Ethan Moore', 'Isabella Thomas', 'Noah Jackson', 'Mia White', 'William Harris',
    'Charlotte Martin', 'Benjamin Thompson', 'Amelia Garcia', 'Jacob Robinson', 'Emily Clark'
  ];

  const topCategoriesList = ['politics', 'education', 'ai-ethics', 'business', 'environment', 'law'];

  return names.map((name, idx) => {
    const userTopCategories = topCategoriesList
      .sort(() => Math.random() - 0.5)
      .slice(0, 3);

    const baseRank = 2500 - (idx * 80);
    const categoryRank = category === 'all' ? baseRank : baseRank + Math.floor(Math.random() * 100);

    return {
      id: idx === 2 && currentUserId ? currentUserId : uuidv4(),
      rank: idx + 1,
      name,
      avatar: name.split(' ').map(n => n[0]).join(''),
      score: categoryRank,
      totalDebates: Math.floor(Math.random() * 100) + 50,
      wins: Math.floor(Math.random() * 70) + 30,
      winRate: Math.floor(Math.random() * 30) + 60,
      topCategories: userTopCategories,
      streak: Math.floor(Math.random() * 15),
      reputation: Math.floor(Math.random() * 5000) + 1000,
      badges: Math.floor(Math.random() * 8) + 2,
    };
  });
};