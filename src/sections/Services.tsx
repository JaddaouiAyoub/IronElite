import { motion } from 'framer-motion';
import { User, Users, Dumbbell, Apple, ArrowRight } from 'lucide-react';
import { services } from '@/data/mockData';
import { SectionBadge, ScrollReveal, StaggerContainer, StaggerItem } from '@/components/ui';

const iconMap: Record<string, React.ElementType> = {
  User,
  Users,
  Dumbbell,
  Apple,
};

export function Services() {
  return (
    <section className="relative py-20 lg:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-elite-dark" />
      
      {/* Decorative Elements */}
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-elite-red/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-[400px] h-[400px] bg-elite-red/3 rounded-full blur-3xl" />

      <div className="relative z-10 container-premium">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 lg:mb-20">
          <ScrollReveal>
            <SectionBadge text="Nos Services" className="mb-6" />
          </ScrollReveal>
          
          <ScrollReveal delay={0.1}>
            <h2 className="text-heading-1 md:text-display-3 text-white mb-6">
              Une approche <span className="gradient-text">complète</span> du fitness
            </h2>
          </ScrollReveal>
          
          <ScrollReveal delay={0.2}>
            <p className="text-lg text-elite-muted">
              De l&apos;entraînement personnalisé à la nutrition, nous vous accompagnons 
              à chaque étape de votre transformation.
            </p>
          </ScrollReveal>
        </div>

        {/* Services Grid */}
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {services.map((service) => {
            const Icon = iconMap[service.icon] || Dumbbell;
            
            return (
              <StaggerItem key={service.id}>
                <motion.div
                  className="relative p-8 lg:p-10 rounded-2xl bg-white/[0.02] border border-white/5 backdrop-blur-sm overflow-hidden group h-full"
                  whileHover={{ 
                    y: -4, 
                    borderColor: 'rgba(225, 6, 0, 0.3)',
                  }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Background Gradient on Hover */}
                  <div className="absolute inset-0 bg-gradient-to-br from-elite-red/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  <div className="relative flex flex-col h-full">
                    {/* Icon & Title */}
                    <div className="flex items-start justify-between mb-6">
                      <div className="flex items-center gap-4">
                        <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-elite-red/10 border border-elite-red/20 group-hover:bg-elite-red/20 transition-colors">
                          <Icon className="w-7 h-7 text-elite-red" />
                        </div>
                        <h3 className="text-xl lg:text-2xl font-bold text-white">
                          {service.title}
                        </h3>
                      </div>
                      <motion.div
                        className="w-10 h-10 flex items-center justify-center rounded-full bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity"
                        whileHover={{ x: 4 }}
                      >
                        <ArrowRight className="w-5 h-5 text-elite-red" />
                      </motion.div>
                    </div>

                    {/* Description */}
                    <p className="text-elite-muted mb-6 flex-grow">
                      {service.description}
                    </p>

                    {/* Features */}
                    <div className="flex flex-wrap gap-2">
                      {service.features.map((feature) => (
                        <span
                          key={feature}
                          className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm text-white/80"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
