import { motion } from 'framer-motion';
import { TrendingUp, Users, Trophy, Target } from 'lucide-react';
import { StaggerContainer, StaggerItem } from '@/components/ui';

const stats = [
  {
    icon: TrendingUp,
    value: '98%',
    label: 'Taux de satisfaction',
    description: 'Nos membres atteignent leurs objectifs',
  },
  {
    icon: Users,
    value: '50K+',
    label: 'Membres actifs',
    description: 'Une communauté qui se motive mutuellement',
  },
  {
    icon: Trophy,
    value: '150+',
    label: 'Coachs certifiés',
    description: 'Des experts passionnés à votre service',
  },
  {
    icon: Target,
    value: '1M+',
    label: 'Séances réalisées',
    description: 'Des résultats prouvés chaque jour',
  },
];

export function Stats() {
  return (
    <section id="stats-section" className="relative py-20 lg:py-28 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-elite-dark-secondary" />
      <div className="absolute inset-0 bg-gradient-to-b from-elite-dark via-transparent to-elite-dark" />
      
      {/* Decorative Elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-elite-red/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-elite-red/5 rounded-full blur-3xl" />

      <div className="relative z-10 container-premium">
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {stats.map((stat, index) => (
            <StaggerItem key={stat.label}>
              <motion.div
                className="relative p-8 rounded-2xl bg-white/[0.02] border border-white/5 backdrop-blur-sm overflow-hidden group"
                whileHover={{ 
                  y: -4, 
                  borderColor: 'rgba(225, 6, 0, 0.3)',
                  boxShadow: '0 20px 40px rgba(0, 0, 0, 0.2), 0 0 30px rgba(225, 6, 0, 0.1)'
                }}
                transition={{ duration: 0.3 }}
              >
                {/* Glow Effect */}
                <div className="absolute -top-20 -right-20 w-40 h-40 bg-elite-red/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Icon */}
                <div className="relative mb-6">
                  <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-elite-red/10 border border-elite-red/20">
                    <stat.icon className="w-7 h-7 text-elite-red" />
                  </div>
                </div>

                {/* Content */}
                <div className="relative">
                  <motion.div
                    className="text-4xl lg:text-5xl font-bold text-white mb-2"
                    initial={{ opacity: 0, scale: 0.5 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    {stat.value}
                  </motion.div>
                  <div className="text-lg font-semibold text-white mb-1">
                    {stat.label}
                  </div>
                  <div className="text-sm text-elite-muted">
                    {stat.description}
                  </div>
                </div>

                {/* Bottom Line */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-elite-red/0 via-elite-red/50 to-elite-red/0 opacity-0 group-hover:opacity-100 transition-opacity" />
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
