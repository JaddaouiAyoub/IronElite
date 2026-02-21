import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { ScrollReveal } from '@/components/ui';

export function CTA() {
  return (
    <section className="relative py-20 lg:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-elite-dark-secondary" />
      
      {/* Gradient Orbs */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-elite-red/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-elite-red/10 rounded-full blur-3xl" />

      <div className="relative z-10 container-premium">
        <ScrollReveal>
          <div className="relative max-w-4xl mx-auto">
            <motion.div
              className="relative p-10 lg:p-16 rounded-3xl overflow-hidden"
              style={{
                background: 'linear-gradient(135deg, rgba(225, 6, 0, 0.15) 0%, rgba(11, 11, 15, 0.9) 50%, rgba(225, 6, 0, 0.05) 100%)',
              }}
            >
              {/* Border Gradient */}
              <div className="absolute inset-0 rounded-3xl border border-elite-red/20" />
              
              {/* Decorative Grid */}
              <div 
                className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage: `linear-gradient(rgba(225, 6, 0, 0.1) 1px, transparent 1px),
                                    linear-gradient(90deg, rgba(225, 6, 0, 0.1) 1px, transparent 1px)`,
                  backgroundSize: '40px 40px',
                }}
              />

              <div className="relative text-center">
                {/* Icon */}
                <motion.div
                  className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-elite-red/10 border border-elite-red/30 mb-8"
                  animate={{ 
                    boxShadow: [
                      '0 0 20px rgba(225, 6, 0, 0.2)',
                      '0 0 40px rgba(225, 6, 0, 0.4)',
                      '0 0 20px rgba(225, 6, 0, 0.2)',
                    ]
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <Sparkles className="w-8 h-8 text-elite-red" />
                </motion.div>

                <h2 className="text-heading-1 md:text-display-3 text-white mb-6">
                  Prêt à relever le <span className="gradient-text">défi</span> ?
                </h2>

                <p className="text-lg text-elite-muted mb-10 max-w-2xl mx-auto">
                  Rejoignez IRON ELITE dès aujourd&apos;hui et bénéficiez de 7 jours d&apos;essai gratuits. 
                  Commencez votre transformation maintenant.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <Link to="/programs" className="btn-primary group">
                    <span>Commencer gratuitement</span>
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                  <Link 
                    to="/contact" 
                    className="px-8 py-4 rounded-xl text-white font-semibold border border-white/20 hover:bg-white/5 transition-colors"
                  >
                    Nous contacter
                  </Link>
                </div>

                {/* Trust Badges */}
                <div className="flex flex-wrap items-center justify-center gap-6 mt-10 pt-10 border-t border-white/10">
                  <div className="flex items-center gap-2 text-white/60 text-sm">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    Sans engagement
                  </div>
                  <div className="flex items-center gap-2 text-white/60 text-sm">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    Annulation facile
                  </div>
                  <div className="flex items-center gap-2 text-white/60 text-sm">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    Support 24/7
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
