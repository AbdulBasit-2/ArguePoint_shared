// note this is data for static page and we don't need to create the seprate data file in /src/data folder nor any interface needed for it

import { 
  Trophy, Brain, Users, Target,  
  Shield, MessageSquare, 
} from 'lucide-react';

export const STATS = [
  { number: '0', label: 'Active Debaters' },
  { number: '0', label: 'Debates Held' },
  { number: '100%', label: 'Satisfaction Rate' },
  { number: '4', label: 'Topic Fields' }
];

export const FEATURES = [
  {
    icon: Brain,
    title: 'AI-Powered Scoring',
    description: 'Advanced AI analyzes your logic, tone, and evidence in real-time for objective feedback.',
    color: 'blue'
  },
  {
    icon: Users,
    title: 'Hybrid Voting System',
    description: 'Combines AI analysis with community votes for balanced, fair debate outcomes.',
    color: 'teal'
  },
  {
    icon: Target,
    title: 'Personalized AI Coach',
    description: 'Get detailed feedback on your performance with actionable improvement tips.',
    color: 'purple'
  },
  {
    icon: Trophy,
    title: 'Gamification & Badges',
    description: 'Earn badges, climb ranks, and showcase achievements as you master debate skills.',
    color: 'amber'
  },
  {
    icon: MessageSquare,
    title: 'Voice & Text Debates',
    description: 'Choose your preferred debate format with full video/audio support or text-based arguments.',
    color: 'green'
  },
  {
    icon: Shield,
    title: 'Safe Environment',
    description: 'Moderated platform with toxicity detection to ensure respectful discourse.',
    color: 'red'
  }
];

export const HOW_IT_WORKS = [
  {
    step: 1,
    title: 'Create Your Profile',
    description: 'Sign up and choose your interests: Politics, Law, AI Ethics, and Education.',
    icon: '👤'
  },
  {
    step: 2,
    title: 'Choose Your Topic',
    description: 'Pick from trending topics or create your own debate question to challenge others.',
    icon: '💡'
  },
  {
    step: 3,
    title: 'Engage in Debate',
    description: 'Enter the debate room and present your arguments in a timed 60-minute session.',
    icon: '🎯'
  },
  {
    step: 4,
    title: 'Get AI Feedback',
    description: 'Receive detailed analysis from our AI coach to improve your debate skills continuously.',
    icon: '📊'
  }
];

export const TESTIMONIALS = [
  {
    name: 'Sarah Chen',
    role: 'Political Science Student',
    avatar: 'SC',
    content: 'ArguePoint transformed how I prepare for debates. The AI feedback is incredibly detailed and helps me improve with every session.',
    rating: 5
  },
  {
    name: 'Marcus Williams',
    role: 'Business Professional',
    avatar: 'MW',
    content: 'The hybrid scoring system is brilliant. It combines objective AI analysis with community perspectives perfectly.',
    rating: 5
  },
  {
    name: 'Elena Rodriguez',
    role: 'Education Advocate',
    avatar: 'ER',
    content: 'I love the gamification! Earning badges and climbing ranks makes improving my argumentation skills genuinely fun.',
    rating: 5
  }
];

export const FAQ_ITEMS = [
  {
    question: 'How does the AI scoring work?',
    answer: 'Our AI analyzes your arguments based on logical structure, evidence quality, tone, and delivery. It provides real-time scoring during debates and detailed feedback afterward, helping you understand your strengths and areas for improvement.'
  },
  {
    question: 'Can I debate against AI opponents?',
    answer: 'Yes! You can enable AI opponents when creating a debate. If no human joins within the waiting period, our advanced AI will debate with you, providing a challenging and educational experience.'
  },
  {
    question: 'What topics can I debate about?',
    answer: 'ArguePoint focuses on four fields: Politics, Law, AI Ethics, and Education. You can choose from trending topics or create your own custom debate questions within these areas.'
  },
  {
    question: 'How long do debates last?',
    answer: 'Standard debates are 60 minutes long, giving both participants ample time to present arguments, rebuttals, and closing statements. This duration is optimal for in-depth discussion while maintaining engagement.'
  },
  {
    question: 'Is my debate data private?',
    answer: 'Your privacy is our priority. Debate transcripts are private by default. You can choose to share results publicly or keep them visible only to you. We never share personal information without consent.'
  },
  {
    question: 'How do I earn badges and rank up?',
    answer: 'Badges are earned through achievements like winning debates, reaching score milestones, and participating consistently. Your rank increases based on your reputation points, which are earned through wins, high AI scores, and community votes.'
  }
];