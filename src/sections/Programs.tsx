import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, Zap, Filter, ArrowRight } from 'lucide-react';
import { programs } from '@/data/mockData';
import { SectionBadge, ScrollReveal } from '@/components/ui';

const categories = ['Tous', 'Musculation', 'Perte de poids', 'Cross Training', 'Tonification', 'Force', 'Bien-être'];

export function Programs() {
  const [activeCategory, setActiveCategory] = useState('Tous');

  const filteredPrograms = activeCategory === 'Tous'
    ? programs
    : programs.filter(p => p.category === activeCategory);

  return (
    <section className="relative py-20 lg:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-elite-dark-secondary" />

      {/* Decorative Elements */}
      <div className="absolute top-0 left-1/3 w-[600px] h-[600px] bg-elite-red/5 rounded-full blur-3xl" />

      <div className="relative z-10 container-premium">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-12 lg:mb-16">
          <div className="max-w-2xl">
            <ScrollReveal>
              <SectionBadge text="Nos Programmes" className="mb-6" />
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <h2 className="text-heading-1 md:text-display-3 text-white mb-6">
                Des programmes pour <span className="gradient-text">tous les niveaux</span>
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <p className="text-lg text-elite-muted">
                Que vous soyez débutant ou athlète confirmé, nous avons le programme
                parfait pour atteindre vos objectifs.
              </p>
            </ScrollReveal>
          </div>

          <ScrollReveal delay={0.3}>
            <span className="inline-flex items-center gap-2 text-elite-red font-semibold">
              {filteredPrograms.length} programmes disponibles
            </span>
          </ScrollReveal>
        </div>

        {/* Category Filter */}
        <ScrollReveal delay={0.3} className="mb-10">
          <div className="flex items-center gap-3 overflow-x-auto pb-4 scrollbar-hide">
            <Filter className="w-5 h-5 text-elite-muted flex-shrink-0" />
            {categories.map((category) => (
              <motion.button
                key={category}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${activeCategory === category
                    ? 'bg-elite-red text-white'
                    : 'bg-white/5 text-white/70 border border-white/10 hover:bg-white/10'
                  }`}
                onClick={() => setActiveCategory(category)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {category}
              </motion.button>
            ))}
          </div>
        </ScrollReveal>

        {/* Programs Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          layout
        >
          <AnimatePresence mode="popLayout">
            {filteredPrograms.map((program, index) => (
              <motion.div
                key={program.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
              >
                <motion.div
                  className="relative rounded-2xl bg-white/[0.02] border border-white/5 overflow-hidden group h-full"
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Image */}
                  <div className="relative h-56 overflow-hidden">
                    <motion.div
                      className="absolute inset-0 bg-contain bg-center"
                      style={{
                        backgroundImage: `url(${program.image})`,
                      }}
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.5 }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-elite-dark via-transparent to-transparent" />

                    {/* Category Badge */}
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 rounded-full bg-elite-dark/80 backdrop-blur-sm text-xs font-medium text-white border border-white/10">
                        {program.category}
                      </span>
                    </div>

                    {/* Intensity Badge */}
                    <div className="absolute top-4 right-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${program.intensity === 'Débutant' ? 'bg-green-500/20 text-green-400' :
                          program.intensity === 'Intermédiaire' ? 'bg-yellow-500/20 text-yellow-400' :
                            program.intensity === 'Avancé' ? 'bg-orange-500/20 text-orange-400' :
                              'bg-elite-red/20 text-elite-red'
                        }`}>
                        {program.intensity}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-elite-red transition-colors">
                      {program.title}
                    </h3>
                    <p className="text-elite-muted text-sm mb-4 line-clamp-2">
                      {program.description}
                    </p>

                    {/* Meta */}
                    <div className="flex items-center gap-4 mb-4">
                      <div className="flex items-center gap-1.5 text-sm text-white/70">
                        <Clock className="w-4 h-4" />
                        <span>{program.duration}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-sm text-white/70">
                        <Zap className="w-4 h-4" />
                        <span>{program.features.length} exercices</span>
                      </div>
                    </div>

                    {/* Price & CTA */}
                    <div className="flex items-center justify-between pt-4 border-t border-white/5">
                      <div>
                        <span className="text-2xl font-bold text-white">{program.price}€</span>
                        <span className="text-sm text-elite-muted">/mois</span>
                      </div>
                      <motion.button
                        className="flex items-center gap-2 text-elite-red font-medium text-sm group/btn"
                        whileHover={{ x: 4 }}
                      >
                        En savoir plus
                        <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
