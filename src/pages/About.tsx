import { motion } from 'framer-motion';
import { Target, Eye, Heart, Zap, Award, Users } from 'lucide-react';
import { coaches } from '@/data/mockData';
import { SectionBadge, ScrollReveal, StaggerContainer, StaggerItem, AnimatedCounter } from '@/components/ui';

const values = [
  {
    icon: Target,
    title: 'Excellence',
    description: 'Nous visons l\'excellence dans chaque aspect de notre service, de l\'équipement aux programmes en passant par le coaching.',
  },
  {
    icon: Heart,
    title: 'Passion',
    description: 'Notre passion pour le fitness et le bien-être guide chacune de nos actions et nous pousse à innover constamment.',
  },
  {
    icon: Users,
    title: 'Communauté',
    description: 'Nous croyons en la force du collectif. Notre communauté se motive mutuellement et célèbre chaque victoire ensemble.',
  },
  {
    icon: Zap,
    title: 'Innovation',
    description: 'Nous intégrons les dernières avancées scientifiques et technologiques pour optimiser vos résultats.',
  },
];

const milestones = [
  { year: '2010', event: 'Fondation d\'IRON ELITE à Paris' },
  { year: '2015', event: 'Expansion à 5 villes en France' },
  { year: '2018', event: 'Lancement de l\'application mobile' },
  { year: '2020', event: 'Programme de coaching en ligne' },
  { year: '2023', event: '50 000 membres actifs' },
  { year: '2024', event: 'Ouverture internationale' },
];

export function About() {
  return (
    <main className="relative pt-32 pb-20">
      {/* Hero Section */}
      <section className="relative mb-20 lg:mb-32">
        <div className="container-premium">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <ScrollReveal>
              <SectionBadge text="À propos" className="mb-6" />
              <h1 className="text-heading-1 md:text-display-2 text-white mb-6">
                Notre histoire, <span className="gradient-text">votre succès</span>
              </h1>
              <p className="text-lg text-elite-muted mb-6">
                Fondé en 2010, IRON ELITE est né d&apos;une vision simple : créer un espace où chacun 
                peut dépasser ses limites et atteindre l&apos;excellence physique. 
              </p>
              <p className="text-lg text-elite-muted mb-8">
                Aujourd&apos;hui, avec plus de 50 000 membres et 150 coachs certifiés, nous sommes 
                devenus la référence du fitness premium en France et en Europe.
              </p>
              
              {/* Stats */}
              <div className="grid grid-cols-3 gap-6">
                <div>
                  <div className="text-3xl font-bold text-white mb-1">
                    <AnimatedCounter end={15} suffix="+" />
                  </div>
                  <div className="text-sm text-elite-muted">Années d&apos;expérience</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-white mb-1">
                    <AnimatedCounter end={50} suffix="K+" />
                  </div>
                  <div className="text-sm text-elite-muted">Membres actifs</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-white mb-1">
                    <AnimatedCounter end={150} suffix="+" />
                  </div>
                  <div className="text-sm text-elite-muted">Coachs experts</div>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.2} direction="left">
              <div className="relative">
                <div 
                  className="relative h-[500px] rounded-3xl overflow-hidden"
                  style={{
                    backgroundImage: `url('https://images.unsplash.com/photo-1571902943202-507ec2618e8f?q=80&w=1000&auto=format&fit=crop')`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                  }}
                />
                <div className="absolute -bottom-6 -left-6 p-6 rounded-2xl bg-elite-dark-secondary border border-white/10">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-elite-red/10">
                      <Award className="w-7 h-7 text-elite-red" />
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-white">#1</div>
                      <div className="text-sm text-elite-muted">Salle de sport premium</div>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="relative py-20 lg:py-32 bg-elite-dark-secondary">
        <div className="container-premium">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            <ScrollReveal>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-elite-red/10">
                  <Target className="w-6 h-6 text-elite-red" />
                </div>
                <h2 className="text-heading-2 text-white">Notre Mission</h2>
              </div>
              <p className="text-lg text-elite-muted leading-relaxed">
                Transformer des vies à travers le fitness en fournissant un environnement d&apos;excellence, 
                des programmes innovants et un accompagnement personnalisé. Nous croyons que chacun 
                possède le potentiel pour devenir la meilleure version de soi-même.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-elite-red/10">
                  <Eye className="w-6 h-6 text-elite-red" />
                </div>
                <h2 className="text-heading-2 text-white">Notre Vision</h2>
              </div>
              <p className="text-lg text-elite-muted leading-relaxed">
                Devenir la référence mondiale du fitness premium en créant une communauté d&apos;individus 
                passionnés qui s&apos;inspirent mutuellement à repousser leurs limites et à atteindre 
                l&apos;excellence dans tous les aspects de leur vie.
              </p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="relative py-20 lg:py-32">
        <div className="container-premium">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <ScrollReveal>
              <SectionBadge text="Nos Valeurs" className="mb-6" />
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <h2 className="text-heading-1 md:text-display-3 text-white">
                Ce qui nous <span className="gradient-text">anime</span>
              </h2>
            </ScrollReveal>
          </div>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {values.map((value) => (
              <StaggerItem key={value.title}>
                <motion.div
                  className="p-8 rounded-2xl bg-white/[0.02] border border-white/5 h-full"
                  whileHover={{ y: -4, borderColor: 'rgba(225, 6, 0, 0.3)' }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-elite-red/10 mb-6">
                    <value.icon className="w-7 h-7 text-elite-red" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{value.title}</h3>
                  <p className="text-elite-muted">{value.description}</p>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Timeline */}
      <section className="relative py-20 lg:py-32 bg-elite-dark-secondary">
        <div className="container-premium">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <ScrollReveal>
              <SectionBadge text="Notre Parcours" className="mb-6" />
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <h2 className="text-heading-1 md:text-display-3 text-white">
                Une histoire de <span className="gradient-text">succès</span>
              </h2>
            </ScrollReveal>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-elite-red/50 via-elite-red/30 to-transparent" />

              {/* Timeline Items */}
              <div className="space-y-12">
                {milestones.map((milestone, index) => (
                  <ScrollReveal key={milestone.year} delay={index * 0.1}>
                    <div className={`relative flex items-center gap-8 ${
                      index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                    }`}>
                      {/* Content */}
                      <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                        <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 inline-block">
                          <div className="text-elite-red font-bold text-lg mb-1">{milestone.year}</div>
                          <div className="text-white">{milestone.event}</div>
                        </div>
                      </div>

                      {/* Dot */}
                      <div className="absolute left-4 md:left-1/2 w-4 h-4 -translate-x-1/2 rounded-full bg-elite-red border-4 border-elite-dark-secondary" />

                      {/* Spacer */}
                      <div className="flex-1 hidden md:block" />
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="relative py-20 lg:py-32">
        <div className="container-premium">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <ScrollReveal>
              <SectionBadge text="Notre Équipe" className="mb-6" />
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <h2 className="text-heading-1 md:text-display-3 text-white mb-6">
                Rencontrez nos <span className="gradient-text">experts</span>
              </h2>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <p className="text-lg text-elite-muted">
                Une équipe de professionnels passionnés dédiée à votre réussite.
              </p>
            </ScrollReveal>
          </div>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {coaches.map((coach, index) => (
              <StaggerItem key={coach.id}>
                <motion.div
                  className="relative rounded-2xl overflow-hidden bg-white/[0.02] border border-white/5 group"
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.3 }}
                >
                  <div 
                    className="h-72 bg-cover bg-center"
                    style={{
                      backgroundImage: `url('https://images.unsplash.com/photo-${
                        index === 0 ? '1567013127542-490d757e51fc' :
                        index === 1 ? '1594381898411-5e622c12e848' :
                        index === 2 ? '1571019613454-1cb2f99fd2bd' :
                        '1518611012118-696072aa579a'
                      }?q=80&w=600&auto=format&fit=crop')`,
                    }}
                  />
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-white mb-1">{coach.name}</h3>
                    <p className="text-elite-red text-sm mb-3">{coach.role}</p>
                    <p className="text-elite-muted text-sm line-clamp-2">{coach.bio}</p>
                  </div>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>
    </main>
  );
}
