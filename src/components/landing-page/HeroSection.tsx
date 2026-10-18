import { Zap, ArrowRight, Play } from 'lucide-react';
import { useNavigate } from 'react-router';
import { STATS } from './constants';

export function HeroSection() {
  const navigate = useNavigate();

  return (
    <section className="pt-32 pb-20 px-4 bg-linear-to-br from-slate-50 via-blue-50 to-teal-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      <div className="container mx-auto">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 dark:bg-blue-950/30 text-blue-700 dark:text-blue-300 rounded-full mb-6">
            <Zap className="w-4 h-4" />
            <span>AI-Powered Debate Platform</span>
          </div>
          
          <h1 className="text-slate-900 dark:text-white mb-6 text-5xl! md:text-6xl!">
            Master the Art of <br />
            <span className="text-blue-600 dark:text-blue-400">Persuasive Debate</span>
          </h1>
          
          <p className="text-slate-600 dark:text-slate-400 text-xl mb-8 max-w-2xl mx-auto">
            Sharpen your argumentation skills with AI-powered feedback, compete with debaters worldwide, 
            and earn recognition through our gamified learning platform.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <button
              onClick={() => navigate('/register')}
              className="px-8 py-4 bg-white text-blue-600 cursor-pointer border rounded-xl hover:shadow-2xl transition-all flex items-center justify-center gap-2 shadow-lg hover:shadow-xl"
            >
              Start Debating Free
              <ArrowRight className="w-5 h-5" />
            </button>
            <button className="px-8 py-4 border-2 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 rounded-xl hover:shadow-2xl dark:hover:bg-slate-800 transition-all flex items-center justify-center gap-2">
              <Play className="w-5 h-5" />
              Watch Demo
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-3xl mx-auto">
            {STATS.map((stat, idx) => (
              <div key={idx} className="text-center">
                <p className="text-3xl md:text-4xl text-slate-900 dark:text-white mb-2">{stat.number}</p>
                <p className="text-slate-600 dark:text-slate-400">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}