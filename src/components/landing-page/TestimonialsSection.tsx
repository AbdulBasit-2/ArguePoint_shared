import { Quote, Star } from 'lucide-react';
import { TESTIMONIALS } from './constants';

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-20 px-4 bg-slate-50 dark:bg-slate-900">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-slate-900 dark:text-white mb-4 text-4xl!">
            Loved by Debaters Worldwide
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-xl max-w-2xl mx-auto">
            See what our community has to say
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {TESTIMONIALS.map((testimonial, idx) => (
            <div
              key={idx}
              className="bg-white dark:bg-slate-950 rounded-2xl p-8 border border-slate-200 dark:border-slate-800"
            >
              <Quote className="w-10 h-10 text-blue-600 dark:text-blue-400 mb-4" />
              <p className="text-slate-700 dark:text-slate-300 mb-6">{testimonial.content}</p>
              
              <div className="flex items-center gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                ))}
              </div>

              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-linear-to-br from-blue-500 to-teal-500 flex items-center justify-center text-white">
                  {testimonial.avatar}
                </div>
                <div>
                  <p className="text-slate-900 dark:text-white">{testimonial.name}</p>
                  <p className="text-slate-600 dark:text-slate-400">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}