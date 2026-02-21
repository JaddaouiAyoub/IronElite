import { motion } from 'framer-motion';
import { Instagram, Linkedin, Twitter } from 'lucide-react';
import { coaches } from '@/data/mockData';
import { SectionBadge, ScrollReveal, StaggerContainer, StaggerItem } from '@/components/ui';

export function Coaches() {
  return (
    <section className="relative py-20 lg:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-elite-dark-secondary" />
      
      {/* Decorative Elements */}
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-elite-red/5 rounded-full blur-3xl" />

      <div className="relative z-10 container-premium">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 lg:mb-20">
          <ScrollReveal>
            <SectionBadge text="Notre Équipe" className="mb-6" />
          </ScrollReveal>
          
          <ScrollReveal delay={0.1}>
            <h2 className="text-heading-1 md:text-display-3 text-white mb-6">
              Des coachs <span className="gradient-text">d&apos;exception</span>
            </h2>
          </ScrollReveal>
          
          <ScrollReveal delay={0.2}>
            <p className="text-lg text-elite-muted">
              Notre équipe de professionnels certifiés est là pour vous guider 
              et vous motiver à chaque étape de votre parcours.
            </p>
          </ScrollReveal>
        </div>

        {/* Coaches Grid */}
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {coaches.map((coach, index) => (
            <StaggerItem key={coach.id}>
              <motion.div
                className="relative group"
                whileHover={{ y: -8 }}
                transition={{ duration: 0.3 }}
              >
                <div className="relative rounded-2xl overflow-hidden bg-white/[0.02] border border-white/5">
                  {/* Image */}
                  <div className="relative h-80 overflow-hidden">
                    <motion.div
                      className="absolute inset-0 bg-cover bg-center"
                      style={{
  backgroundImage: `url('${
    index === 0
      ? "https://images.unsplash.com/photo-1599058917765-a780eda07a3e?q=80&w=600&auto=format&fit=crop"
      : index === 1
      ? "https://images.unsplash.com/photo-1546483875-ad9014c88eba?q=80&w=600&auto=format&fit=crop"
      : index === 2
      ? "https://images.unsplash.com/photo-1605296867304-46d5465a13f1?q=80&w=600&auto=format&fit=crop"
      : "https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=600&auto=format&fit=crop"
  }')`,
}}
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.5 }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-elite-dark-secondary via-elite-dark-secondary/20 to-transparent" />
                    
                    {/* Social Links - Appear on Hover */}
                    <motion.div
                      className="absolute top-4 right-4 flex flex-col gap-2"
                      initial={{ opacity: 0, x: 20 }}
                      whileHover={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      {coach.social.instagram && (
                        <a
                          href={`https://instagram.com/${coach.social.instagram}`}
                          className="w-10 h-10 flex items-center justify-center rounded-full bg-elite-dark/80 backdrop-blur-sm text-white hover:text-elite-red hover:bg-elite-dark transition-colors"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Instagram className="w-5 h-5" />
                        </a>
                      )}
                      {coach.social.linkedin && (
                        <a
                          href={`https://linkedin.com/in/${coach.social.linkedin}`}
                          className="w-10 h-10 flex items-center justify-center rounded-full bg-elite-dark/80 backdrop-blur-sm text-white hover:text-elite-red hover:bg-elite-dark transition-colors"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Linkedin className="w-5 h-5" />
                        </a>
                      )}
                      {coach.social.twitter && (
                        <a
                          href={`https://twitter.com/${coach.social.twitter}`}
                          className="w-10 h-10 flex items-center justify-center rounded-full bg-elite-dark/80 backdrop-blur-sm text-white hover:text-elite-red hover:bg-elite-dark transition-colors"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Twitter className="w-5 h-5" />
                        </a>
                      )}
                    </motion.div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-white mb-1 group-hover:text-elite-red transition-colors">
                      {coach.name}
                    </h3>
                    <p className="text-elite-red text-sm font-medium mb-3">
                      {coach.role}
                    </p>
                    <p className="text-elite-muted text-sm mb-4 line-clamp-2">
                      {coach.bio}
                    </p>

                    {/* Specialties */}
                    <div className="flex flex-wrap gap-2">
                      {coach.specialties.map((specialty) => (
                        <span
                          key={specialty}
                          className="px-2.5 py-1 rounded-full bg-white/5 text-xs text-white/70"
                        >
                          {specialty}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
