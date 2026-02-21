import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote, ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { testimonials } from '@/data/mockData';
import { SectionBadge, ScrollReveal } from '@/components/ui';

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const currentTestimonial = testimonials[currentIndex];

  return (
    <section className="relative py-20 lg:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-elite-dark" />
      
      {/* Decorative Elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-elite-red/5 rounded-full blur-3xl" />

      <div className="relative z-10 container-premium">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <ScrollReveal>
            <SectionBadge text="Témoignages" className="mb-6" />
          </ScrollReveal>
          
          <ScrollReveal delay={0.1}>
            <h2 className="text-heading-1 md:text-display-3 text-white mb-6">
              Ils ont transformé <span className="gradient-text">leur vie</span>
            </h2>
          </ScrollReveal>
          
          <ScrollReveal delay={0.2}>
            <p className="text-lg text-elite-muted">
              Découvrez les histoires inspirantes de nos membres qui ont relevé le défi 
              et dépassé leurs limites.
            </p>
          </ScrollReveal>
        </div>

        {/* Testimonial Card */}
        <ScrollReveal delay={0.3}>
          <div className="max-w-4xl mx-auto">
            <div className="relative">
              {/* Quote Icon */}
              <div className="absolute -top-6 left-8 w-12 h-12 flex items-center justify-center rounded-full bg-elite-red/10 border border-elite-red/20">
                <Quote className="w-6 h-6 text-elite-red" />
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={currentIndex}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.4 }}
                  className="relative p-8 lg:p-12 rounded-3xl bg-white/[0.02] border border-white/5 backdrop-blur-sm"
                >
                  <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
                    {/* Avatar & Info */}
                    <div className="flex flex-col items-center lg:items-start">
                      <div 
                        className="w-24 h-24 lg:w-32 lg:h-32 rounded-2xl bg-cover bg-center mb-4"
                        style={{
                          backgroundImage: `url('https://images.unsplash.com/photo-${
                            currentIndex === 0 ? '1507003211169-0a1dd7228f2d' :
                            currentIndex === 1 ? '1494790108377-be9c29b29330' :
                            currentIndex === 2 ? '1500648767791-00dcc994a43e' :
                            '1438761681033-6461ffad8d80'
                          }?q=80&w=200&auto=format&fit=crop')`,
                        }}
                      />
                      <h4 className="text-xl font-bold text-white text-center lg:text-left">
                        {currentTestimonial.name}
                      </h4>
                      <p className="text-elite-muted text-sm text-center lg:text-left">
                        {currentTestimonial.role}
                      </p>
                      
                      {/* Rating */}
                      <div className="flex items-center gap-1 mt-3">
                        {[...Array(currentTestimonial.rating)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-elite-red text-elite-red" />
                        ))}
                      </div>
                    </div>

                    {/* Quote */}
                    <div className="flex-1 flex flex-col justify-center">
                      <p className="text-lg lg:text-xl text-white/90 leading-relaxed italic">
                        &ldquo;{currentTestimonial.content}&rdquo;
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Navigation */}
              <div className="flex items-center justify-center gap-4 mt-8">
                <motion.button
                  className="w-12 h-12 flex items-center justify-center rounded-full bg-white/5 border border-white/10 text-white hover:bg-elite-red/20 hover:border-elite-red/30 transition-colors"
                  onClick={prevTestimonial}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <ChevronLeft className="w-5 h-5" />
                </motion.button>

                {/* Dots */}
                <div className="flex items-center gap-2">
                  {testimonials.map((_, index) => (
                    <button
                      key={index}
                      className={`w-2 h-2 rounded-full transition-all ${
                        index === currentIndex
                          ? 'w-8 bg-elite-red'
                          : 'bg-white/20 hover:bg-white/40'
                      }`}
                      onClick={() => setCurrentIndex(index)}
                    />
                  ))}
                </div>

                <motion.button
                  className="w-12 h-12 flex items-center justify-center rounded-full bg-white/5 border border-white/10 text-white hover:bg-elite-red/20 hover:border-elite-red/30 transition-colors"
                  onClick={nextTestimonial}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <ChevronRight className="w-5 h-5" />
                </motion.button>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
