import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { FAQ_ITEMS } from './constants';

export function FaqSection() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  return (
    <section id="faq" className="py-20 px-4 bg-white dark:bg-slate-950">
      <div className="container mx-auto max-w-3xl">
        <div className="text-center mb-16">
          <h2 className="text-slate-900 dark:text-white mb-4 text-4xl!">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-xl">
            Everything you need to know about ArguePoint
          </p>
        </div>

        <div className="space-y-4">
          {FAQ_ITEMS.map((item, idx) => (
            <div
              key={idx}
              className="bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setExpandedFaq(expandedFaq === idx ? null : idx)}
                className="w-full px-6 py-5 bg-transparent text-left flex items-center justify-between hover:bg-slate-100 dark:hover:bg-slate-800 transition-all"
              >
                <h4 className="text-slate-900 dark:text-white">{item.question}</h4>
                <div className={`transition-transform ${expandedFaq === idx ? 'rotate-180' : ''}`}>
                  <ArrowRight className="w-5 h-5 text-slate-400 rotate-90" />
                </div>
              </button>
              {expandedFaq === idx && (
                <div className="px-6 pb-5">
                  <p className="text-slate-600 dark:text-slate-400">{item.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}