import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check, ArrowRight } from 'lucide-react';
import { pricingPlans } from '@/data/mockData';
import { SectionBadge, ScrollReveal } from '@/components/ui';

export function PricingPreview() {
  const [isYearly, setIsYearly] = useState(false);

  return (
    <section className="relative py-20 lg:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-elite-dark" />
      
      {/* Decorative Elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-elite-red/5 rounded-full blur-3xl" />

      <div className="relative z-10 container-premium">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <ScrollReveal>
            <SectionBadge text="Tarifs" className="mb-6" />
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="text-heading-1 md:text-display-3 text-white mb-6">
              Choisissez votre <span className="gradient-text">formule</span>
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="text-lg text-elite-muted mb-8">
              Des options flexibles pour s&apos;adapter à vos objectifs et à votre budget.
            </p>
          </ScrollReveal>

          {/* Toggle */}
          <ScrollReveal delay={0.3}>
            <div className="flex items-center justify-center gap-4">
              <span className={`text-sm font-medium ${!isYearly ? 'text-white' : 'text-elite-muted'}`}>
                Mensuel
              </span>
              <motion.button
                className="relative w-16 h-8 rounded-full bg-white/10 border border-white/10 p-1"
                onClick={() => setIsYearly(!isYearly)}
              >
                <motion.div
                  className="w-6 h-6 rounded-full bg-elite-red"
                  animate={{ x: isYearly ? 32 : 0 }}
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                />
              </motion.button>
              <span className={`text-sm font-medium ${isYearly ? 'text-white' : 'text-elite-muted'}`}>
                Annuel
              </span>
              {isYearly && (
                <span className="px-2 py-1 rounded-full bg-green-500/20 text-green-400 text-xs font-medium">
                  -20%
                </span>
              )}
            </div>
          </ScrollReveal>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto">
          {pricingPlans.map((plan, planIndex) => (
            <ScrollReveal key={plan.id} delay={planIndex * 0.1}>
              <motion.div
                className={`relative rounded-2xl p-8 h-full ${
                  plan.highlighted
                    ? 'bg-gradient-to-b from-elite-red/20 to-elite-dark-secondary border-2 border-elite-red/50'
                    : 'bg-white/[0.02] border border-white/5'
                }`}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.3 }}
              >
                {/* Badge */}
                {plan.badge && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className={`px-4 py-1.5 rounded-full text-sm font-medium ${
                      plan.highlighted
                        ? 'bg-elite-red text-white'
                        : 'bg-white/10 text-white'
                    }`}>
                      {plan.badge}
                    </span>
                  </div>
                )}

                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                  <p className="text-elite-muted text-sm mb-6">{plan.description}</p>
                  <div className="flex items-baseline justify-center gap-1">
                    <motion.span 
                      className="text-4xl lg:text-5xl font-bold text-white"
                      key={isYearly ? 'yearly' : 'monthly'}
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      {isYearly ? plan.yearlyPrice : plan.monthlyPrice}€
                    </motion.span>
                    <span className="text-elite-muted">/mois</span>
                  </div>
                </div>

                {/* Features */}
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <div className={`w-5 h-5 flex items-center justify-center rounded-full flex-shrink-0 mt-0.5 ${
                        plan.highlighted ? 'bg-elite-red/20' : 'bg-white/10'
                      }`}>
                        <Check className={`w-3 h-3 ${
                          plan.highlighted ? 'text-elite-red' : 'text-white/70'
                        }`} />
                      </div>
                      <span className="text-white/80 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <motion.button
                  className={`w-full py-4 rounded-xl font-semibold transition-all ${
                    plan.highlighted
                      ? 'bg-elite-red text-white hover:bg-elite-red-light'
                      : 'bg-white/5 text-white border border-white/10 hover:bg-white/10'
                  }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Choisir {plan.name}
                </motion.button>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>

        {/* View All Link */}
        <ScrollReveal delay={0.5} className="text-center mt-12">
          <Link 
            to="/pricing" 
            className="inline-flex items-center gap-2 text-elite-red font-semibold hover:gap-3 transition-all"
          >
            Voir tous les détails
            <ArrowRight className="w-5 h-5" />
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}
