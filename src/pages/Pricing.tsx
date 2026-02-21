import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, X } from 'lucide-react';
import { pricingPlans, faqs } from '@/data/mockData';
import { SectionBadge, ScrollReveal, GlowButton } from '@/components/ui';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

export function Pricing() {
  const [isYearly, setIsYearly] = useState(false);

  return (
    <main className="relative pt-32 pb-20">
      {/* Hero */}
      <section className="relative mb-16">
        <div className="container-premium">
          <div className="text-center max-w-3xl mx-auto">
            <ScrollReveal>
              <SectionBadge text="Tarifs" className="mb-6" />
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <h1 className="text-heading-1 md:text-display-2 text-white mb-6">
                Investissez en <span className="gradient-text">vous</span>
              </h1>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <p className="text-lg text-elite-muted mb-8">
                Choisissez la formule qui correspond à vos objectifs. Tous nos plans incluent 
                un essai gratuit de 7 jours.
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
                    Économisez 20%
                  </span>
                )}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="relative mb-20 lg:mb-32">
        <div className="container-premium">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto">
            {pricingPlans.map((plan, index) => (
              <ScrollReveal key={plan.id} delay={index * 0.1}>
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
                    {isYearly && (
                      <p className="text-sm text-green-400 mt-2">
                        Économisez {(plan.monthlyPrice - plan.yearlyPrice) * 12}€/an
                      </p>
                    )}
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
                  <GlowButton 
                    variant={plan.highlighted ? 'primary' : 'secondary'}
                    className="w-full"
                  >
                    Choisir {plan.name}
                  </GlowButton>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="relative py-20 lg:py-32 bg-elite-dark-secondary">
        <div className="container-premium">
          <ScrollReveal>
            <h2 className="text-heading-2 text-white text-center mb-12">
              Comparaison des <span className="gradient-text">formules</span>
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="text-left py-4 px-4 text-white font-semibold">Fonctionnalité</th>
                    <th className="text-center py-4 px-4 text-white font-semibold">Essential</th>
                    <th className="text-center py-4 px-4 text-elite-red font-semibold">Premium</th>
                    <th className="text-center py-4 px-4 text-white font-semibold">Elite</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { feature: 'Accès salle', essential: '6h-23h', premium: '24/7', elite: '24/7' },
                    { feature: 'Cours collectifs', essential: true, premium: true, elite: true },
                    { feature: 'Vestiaires premium', essential: true, premium: true, elite: true },
                    { feature: 'Application mobile', essential: true, premium: true, elite: true },
                    { feature: 'Séances coaching', essential: '1/mois', premium: '4/mois', elite: 'Illimité' },
                    { feature: 'Plan nutritionnel', essential: false, premium: true, elite: true },
                    { feature: 'Sauna & Spa', essential: false, premium: true, elite: true },
                    { feature: 'Invitations', essential: false, premium: '1/mois', elite: '3/mois' },
                    { feature: 'Analyse corporelle', essential: false, premium: false, elite: 'Mensuelle' },
                    { feature: 'Service conciergerie', essential: false, premium: false, elite: true },
                    { feature: 'Accès worldwide', essential: false, premium: false, elite: true },
                    { feature: 'Événements exclusifs', essential: false, premium: false, elite: true },
                  ].map((row) => (
                    <tr key={row.feature} className="border-b border-white/5">
                      <td className="py-4 px-4 text-white/80">{row.feature}</td>
                      <td className="text-center py-4 px-4">
                        {typeof row.essential === 'boolean' ? (
                          row.essential ? (
                            <Check className="w-5 h-5 text-green-400 mx-auto" />
                          ) : (
                            <X className="w-5 h-5 text-white/20 mx-auto" />
                          )
                        ) : (
                          <span className="text-white/70">{row.essential}</span>
                        )}
                      </td>
                      <td className="text-center py-4 px-4 bg-elite-red/5">
                        {typeof row.premium === 'boolean' ? (
                          row.premium ? (
                            <Check className="w-5 h-5 text-green-400 mx-auto" />
                          ) : (
                            <X className="w-5 h-5 text-white/20 mx-auto" />
                          )
                        ) : (
                          <span className="text-white/70">{row.premium}</span>
                        )}
                      </td>
                      <td className="text-center py-4 px-4">
                        {typeof row.elite === 'boolean' ? (
                          row.elite ? (
                            <Check className="w-5 h-5 text-green-400 mx-auto" />
                          ) : (
                            <X className="w-5 h-5 text-white/20 mx-auto" />
                          )
                        ) : (
                          <span className="text-white/70">{row.elite}</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="relative py-20 lg:py-32">
        <div className="container-premium">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <ScrollReveal>
              <SectionBadge text="FAQ" className="mb-6" />
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <h2 className="text-heading-2 text-white">
                Questions <span className="gradient-text">fréquentes</span>
              </h2>
            </ScrollReveal>
          </div>

          <ScrollReveal delay={0.2}>
            <div className="max-w-3xl mx-auto">
              <Accordion type="single" collapsible className="space-y-4">
                {faqs.map((faq, index) => (
                  <AccordionItem 
                    key={index} 
                    value={`item-${index}`}
                    className="border border-white/10 rounded-xl px-6 bg-white/[0.02]"
                  >
                    <AccordionTrigger className="text-white hover:text-elite-red py-4 text-left">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-elite-muted pb-4">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}
