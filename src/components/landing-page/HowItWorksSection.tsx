import { HOW_IT_WORKS } from './constants';

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-20 px-4 bg-slate-50 dark:bg-slate-900">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-slate-900 dark:text-white mb-4 text-4xl!">
            How ArguePoint Works
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-xl max-w-2xl mx-auto">
            From signup to mastery in four simple steps
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {HOW_IT_WORKS.map((item, idx) => (
            <div key={idx} className="relative">
              <div className="bg-white dark:bg-slate-950 rounded-2xl p-8 border border-slate-200 dark:border-slate-800 text-center h-full">
                <div className="w-16 h-16 bg-linear-to-br from-blue-600 to-teal-600 rounded-full flex items-center justify-center text-white text-2xl mx-auto mb-6">
                  {item.icon}
                </div>
                <div className="absolute -top-4 -right-4 w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center">
                  {item.step}
                </div>
                <h3 className="text-slate-900 dark:text-white mb-3">{item.title}</h3>
                <p className="text-slate-600 dark:text-slate-400">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}