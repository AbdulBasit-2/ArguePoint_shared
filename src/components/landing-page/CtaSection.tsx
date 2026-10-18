import { ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router';

export function CtaSection() {
  const navigate = useNavigate();

  return (
    <section className="py-20 px-4 bg-linear-to-r from-blue-600 to-teal-600 dark:from-blue-700 dark:to-teal-700 text-white">
      <div className="container mx-auto text-center">
        <h2 className="mb-6 text-4xl!">
          Ready to Become a Master Debater?
        </h2>
        <p className="text-blue-50 text-xl mb-8 max-w-2xl mx-auto">
          Join thousands of debaters improving their skills every day. Start your journey today – it's completely free!
        </p>
        <button
          onClick={() => navigate('/register')}
          className="px-8 py-4 bg-white text-blue-700 dark:bg-slate-900 dark:text-blue-300 cursor-pointer border border-white/50 dark:border-slate-700 rounded-xl hover:shadow-2xl transition-all flex items-center gap-2 mx-auto"
        >
          Get Started Now
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </section>
  );
}