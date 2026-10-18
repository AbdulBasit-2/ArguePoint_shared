import { CheckCircle2, ArrowRight, Brain, Trophy, Users, Award } from 'lucide-react';
import { useNavigate } from 'react-router';

export function BenefitsSection() {
  const navigate = useNavigate();

  return (
    <section className="py-20 px-4 bg-white dark:bg-slate-950">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-slate-900 dark:text-white mb-6 text-4xl!">
              Why Choose ArguePoint?
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-lg mb-8">
              More than just a debate platform – it's your personal training ground for 
              developing critical thinking, persuasion, and communication skills.
            </p>
            
            <div className="space-y-4">
              {[
                'Real-time AI analysis of your arguments',
                'Compete with debaters from around the world',
                'Track your progress with detailed analytics',
                'Earn badges and climb the leaderboard',
                'Safe, moderated environment for discourse',
                'Voice and text debate options'
              ].map((benefit, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <CheckCircle2 className="w-6 h-6 text-green-600 dark:text-green-400 shrink-0" />
                  <span className="text-slate-700 dark:text-slate-300">{benefit}</span>
                </div>
              ))}
            </div>

            <button
              onClick={() => navigate('/register')}
              className="mt-8 px-8 py-4 bg-white text-blue-700 dark:bg-slate-900 dark:text-blue-300 cursor-pointer border border-slate-200 dark:border-slate-700 rounded-xl hover:shadow-2xl transition-all flex items-center gap-2"
            >
              Join Now - It's Free
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-linear-to-br from-blue-600 to-blue-700 rounded-2xl p-6 text-white">
              <Brain className="w-12 h-12 mb-4" />
              <h4 className="mb-2">AI Feedback</h4>
              <p className="text-blue-100">Get instant insights on logic and structure</p>
            </div>
            <div className="bg-linear-to-br from-teal-600 to-teal-700 rounded-2xl p-6 text-white mt-8">
              <Trophy className="w-12 h-12 mb-4" />
              <h4 className="mb-2">Gamification</h4>
              <p className="text-teal-100">Earn badges and rank up as you improve</p>
            </div>
            <div className="bg-linear-to-br from-purple-600 to-purple-700 rounded-2xl p-6 text-white -mt-8">
              <Users className="w-12 h-12 mb-4" />
              <h4 className="mb-2">Community</h4>
              <p className="text-purple-100">Join 50K+ active debaters worldwide</p>
            </div>
            <div className="bg-linear-to-br from-amber-600 to-amber-700 rounded-2xl p-6 text-white">
              <Award className="w-12 h-12 mb-4" />
              <h4 className="mb-2">Recognition</h4>
              <p className="text-amber-100">Showcase your achievements</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}