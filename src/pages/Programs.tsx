import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, Zap, Filter, ChevronDown, Check, ArrowRight } from 'lucide-react';
import { programs } from '@/data/mockData';
import { SectionBadge, ScrollReveal, GlowButton } from '@/components/ui';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';

const categories = ['Tous', 'Musculation', 'Perte de poids', 'Cross Training', 'Tonification', 'Force', 'Bien-être'];
const intensities = ['Tous', 'Débutant', 'Intermédiaire', 'Avancé', 'Elite'];

export function Programs() {
  const [activeCategory, setActiveCategory] = useState('Tous');
  const [activeIntensity, setActiveIntensity] = useState('Tous');
  const [selectedProgram, setSelectedProgram] = useState<typeof programs[0] | null>(null);
  const [isFiltersOpen, setIsFiltersOpen] = useState(false);

  const filteredPrograms = programs.filter(p => {
    const categoryMatch = activeCategory === 'Tous' || p.category === activeCategory;
    const intensityMatch = activeIntensity === 'Tous' || p.intensity === activeIntensity;
    return categoryMatch && intensityMatch;
  });

  return (
    <main className="relative pt-32 pb-20">
      {/* Hero */}
      <section className="relative mb-16">
        <div className="container-premium">
          <div className="text-center max-w-3xl mx-auto">
            <ScrollReveal>
              <SectionBadge text="Programmes" className="mb-6" />
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <h1 className="text-heading-1 md:text-display-2 text-white mb-6">
                Trouvez votre <span className="gradient-text">programme idéal</span>
              </h1>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <p className="text-lg text-elite-muted">
                Des programmes conçus par nos experts pour tous les niveaux et tous les objectifs.
              </p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="relative mb-10">
        <div className="container-premium">
          <ScrollReveal>
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              {/* Category Filter - Desktop */}
              <div className="hidden lg:flex items-center gap-2 flex-wrap">
                {categories.map((category) => (
                  <motion.button
                    key={category}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                      activeCategory === category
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

              {/* Mobile Filter Toggle */}
              <motion.button
                className="lg:hidden flex items-center justify-between gap-2 px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white"
                onClick={() => setIsFiltersOpen(!isFiltersOpen)}
              >
                <div className="flex items-center gap-2">
                  <Filter className="w-5 h-5" />
                  <span>Filtres</span>
                </div>
                <ChevronDown className={`w-5 h-5 transition-transform ${isFiltersOpen ? 'rotate-180' : ''}`} />
              </motion.button>

              {/* Intensity Filter - Desktop */}
              <div className="hidden lg:flex items-center gap-2">
                <span className="text-elite-muted text-sm mr-2">Niveau:</span>
                {intensities.map((intensity) => (
                  <motion.button
                    key={intensity}
                    className={`px-3 py-1.5 rounded-full text-sm transition-all ${
                      activeIntensity === intensity
                        ? 'bg-elite-red/20 text-elite-red border border-elite-red/30'
                        : 'text-white/50 hover:text-white/80'
                    }`}
                    onClick={() => setActiveIntensity(intensity)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {intensity}
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Mobile Filters */}
            <AnimatePresence>
              {isFiltersOpen && (
                <motion.div
                  className="lg:hidden mt-4 p-4 rounded-xl bg-white/5 border border-white/10"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                >
                  <div className="mb-4">
                    <span className="text-white font-medium mb-2 block">Catégorie</span>
                    <div className="flex flex-wrap gap-2">
                      {categories.map((category) => (
                        <button
                          key={category}
                          className={`px-3 py-1.5 rounded-full text-sm transition-all ${
                            activeCategory === category
                              ? 'bg-elite-red text-white'
                              : 'bg-white/5 text-white/70'
                          }`}
                          onClick={() => setActiveCategory(category)}
                        >
                          {category}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <span className="text-white font-medium mb-2 block">Niveau</span>
                    <div className="flex flex-wrap gap-2">
                      {intensities.map((intensity) => (
                        <button
                          key={intensity}
                          className={`px-3 py-1.5 rounded-full text-sm transition-all ${
                            activeIntensity === intensity
                              ? 'bg-elite-red/20 text-elite-red border border-elite-red/30'
                              : 'bg-white/5 text-white/70'
                          }`}
                          onClick={() => setActiveIntensity(intensity)}
                        >
                          {intensity}
                        </button>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </ScrollReveal>
        </div>
      </section>

      {/* Programs Grid */}
      <section className="relative">
        <div className="container-premium">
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
                    className="relative rounded-2xl bg-white/[0.02] border border-white/5 overflow-hidden group cursor-pointer h-full"
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.3 }}
                    onClick={() => setSelectedProgram(program)}
                  >
                    {/* Image */}
                    <div className="relative h-56 overflow-hidden">
                      <motion.div
                        className="absolute inset-0 bg-cover bg-center"
                                        style={{
    backgroundImage: `url('${
      index === 0
        ? "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1200&auto=format&fit=crop"
        : index === 1
        ? "https://images.unsplash.com/photo-1546483875-ad9014c88eba?q=80&w=1200&auto=format&fit=crop"
        : index === 2
        ? "https://images.unsplash.com/photo-1599058917765-a780eda07a3e?q=80&w=1200&auto=format&fit=crop"
        : index === 3
        ? "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=1200&auto=format&fit=crop"
        : index === 4
        ? "https://images.unsplash.com/photo-1534258936925-c58bed479fcb?q=80&w=1200&auto=format&fit=crop"
        : "https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=1200&auto=format&fit=crop"
    }')`,
  }}
                        whileHover={{ scale: 1.05 }}
                        transition={{ duration: 0.5 }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-elite-dark via-transparent to-transparent" />
                      
                      {/* Badges */}
                      <div className="absolute top-4 left-4 flex gap-2">
                        <span className="px-3 py-1 rounded-full bg-elite-dark/80 backdrop-blur-sm text-xs font-medium text-white border border-white/10">
                          {program.category}
                        </span>
                      </div>
                      <div className="absolute top-4 right-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                          program.intensity === 'Débutant' ? 'bg-green-500/20 text-green-400' :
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

                      <div className="flex items-center justify-between pt-4 border-t border-white/5">
                        <div>
                          <span className="text-2xl font-bold text-white">{program.price}€</span>
                          <span className="text-sm text-elite-muted">/mois</span>
                        </div>
                        <span className="text-elite-red text-sm font-medium flex items-center gap-1">
                          Détails
                          <ArrowRight className="w-4 h-4" />
                        </span>
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {filteredPrograms.length === 0 && (
            <div className="text-center py-20">
              <p className="text-elite-muted text-lg">Aucun programme ne correspond à vos critères.</p>
              <button
                className="mt-4 text-elite-red hover:underline"
                onClick={() => {
                  setActiveCategory('Tous');
                  setActiveIntensity('Tous');
                }}
              >
                Réinitialiser les filtres
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Program Detail Dialog */}
      <Dialog open={!!selectedProgram} onOpenChange={() => setSelectedProgram(null)}>
        <DialogContent className="max-w-2xl bg-elite-dark-secondary border-white/10 text-white max-h-[90vh] overflow-y-auto">
          {selectedProgram && (
            <>
              <div 
                className="h-48 -mx-6 -mt-6 mb-6 bg-cover bg-center rounded-t-lg"
                style={{
                  backgroundImage: `url(${selectedProgram.image})`,
                }}
              />
              <DialogHeader>
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-3 py-1 rounded-full bg-elite-red/10 text-elite-red text-xs font-medium">
                    {selectedProgram.category}
                  </span>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    selectedProgram.intensity === 'Débutant' ? 'bg-green-500/20 text-green-400' :
                    selectedProgram.intensity === 'Intermédiaire' ? 'bg-yellow-500/20 text-yellow-400' :
                    selectedProgram.intensity === 'Avancé' ? 'bg-orange-500/20 text-orange-400' :
                    'bg-elite-red/20 text-elite-red'
                  }`}>
                    {selectedProgram.intensity}
                  </span>
                </div>
                <DialogTitle className="text-2xl font-bold text-white">
                  {selectedProgram.title}
                </DialogTitle>
                <DialogDescription className="text-elite-muted">
                  {selectedProgram.description}
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-6 mt-6">
                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-2">
                    <Clock className="w-5 h-5 text-elite-red" />
                    <span className="text-white">{selectedProgram.duration}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Zap className="w-5 h-5 text-elite-red" />
                    <span className="text-white">{selectedProgram.features.length} exercices</span>
                  </div>
                </div>

                <div>
                  <h4 className="text-white font-semibold mb-3">Ce programme inclut:</h4>
                  <ul className="space-y-2">
                    {selectedProgram.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-3">
                        <Check className="w-5 h-5 text-elite-red" />
                        <span className="text-white/80">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex items-center justify-between pt-6 border-t border-white/10">
                  <div>
                    <span className="text-3xl font-bold text-white">{selectedProgram.price}€</span>
                    <span className="text-elite-muted">/mois</span>
                  </div>
                  <GlowButton size="lg">
                    Commencer ce programme
                  </GlowButton>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </main>
  );
}
