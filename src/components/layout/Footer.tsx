import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Dumbbell, 
  Instagram, 
  Youtube, 
  Facebook, 
  Twitter, 
  MapPin, 
  Phone, 
  Mail,
  ArrowUpRight 
} from 'lucide-react';
import { ScrollReveal } from '@/components/ui';

const footerLinks = {
  company: [
    { label: 'À propos', href: '/about' },
    { label: 'Carrières', href: '#' },
    { label: 'Presse', href: '#' },
    { label: 'Partenaires', href: '#' },
  ],
  programs: [
    { label: 'Musculation', href: '/programs' },
    { label: 'Perte de poids', href: '/programs' },
    { label: 'Cross Training', href: '/programs' },
    { label: 'Coaching privé', href: '/programs' },
  ],
  support: [
    { label: 'Centre d\'aide', href: '#' },
    { label: 'Contact', href: '/contact' },
    { label: 'FAQ', href: '/pricing' },
    { label: 'Blog', href: '/blog' },
  ],
  legal: [
    { label: 'CGV', href: '#' },
    { label: 'Confidentialité', href: '#' },
    { label: 'Mentions légales', href: '#' },
    { label: 'Cookies', href: '#' },
  ],
};

const socialLinks = [
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Youtube, href: '#', label: 'YouTube' },
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Twitter, href: '#', label: 'Twitter' },
];

export function Footer() {
  return (
    <footer className="relative bg-elite-dark-secondary border-t border-white/5">
      {/* Main Footer */}
      <div className="container-premium py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">
          {/* Brand Column */}
          <ScrollReveal className="lg:col-span-4" delay={0}>
            <Link to="/" className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 flex items-center justify-center bg-elite-red rounded-xl">
                <Dumbbell className="w-7 h-7 text-white" />
              </div>
              <span className="text-2xl font-bold text-white">
                IRON <span className="text-elite-red">ELITE</span>
              </span>
            </Link>
            <p className="text-elite-muted text-body-sm mb-6 max-w-sm">
              Transformez votre corps, dépassez vos limites. Rejoignez la communauté 
              fitness la plus exigeante et atteignez l&apos;excellence physique.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-3 text-elite-muted text-body-sm">
                <MapPin className="w-4 h-4 text-elite-red" />
                <span>123 Avenue de la Performance, Paris 75008</span>
              </div>
              <div className="flex items-center gap-3 text-elite-muted text-body-sm">
                <Phone className="w-4 h-4 text-elite-red" />
                <span>+33 1 23 45 67 89</span>
              </div>
              <div className="flex items-center gap-3 text-elite-muted text-body-sm">
                <Mail className="w-4 h-4 text-elite-red" />
                <span>contact@ironelite.fr</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  className="w-10 h-10 flex items-center justify-center rounded-xl bg-white/5 border border-white/10 text-white/70 hover:text-elite-red hover:border-elite-red/30 transition-colors"
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </ScrollReveal>

          {/* Links Columns */}
          <div className="lg:col-span-8 grid grid-cols-2 md:grid-cols-4 gap-8">
            <ScrollReveal delay={0.1}>
              <h4 className="text-white font-semibold mb-4">Entreprise</h4>
              <ul className="space-y-3">
                {footerLinks.company.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.href}
                      className="text-elite-muted text-body-sm hover:text-white transition-colors inline-flex items-center gap-1 group"
                    >
                      {link.label}
                      <ArrowUpRight className="w-3 h-3 opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all" />
                    </Link>
                  </li>
                ))}
              </ul>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <h4 className="text-white font-semibold mb-4">Programmes</h4>
              <ul className="space-y-3">
                {footerLinks.programs.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.href}
                      className="text-elite-muted text-body-sm hover:text-white transition-colors inline-flex items-center gap-1 group"
                    >
                      {link.label}
                      <ArrowUpRight className="w-3 h-3 opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all" />
                    </Link>
                  </li>
                ))}
              </ul>
            </ScrollReveal>

            <ScrollReveal delay={0.3}>
              <h4 className="text-white font-semibold mb-4">Support</h4>
              <ul className="space-y-3">
                {footerLinks.support.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.href}
                      className="text-elite-muted text-body-sm hover:text-white transition-colors inline-flex items-center gap-1 group"
                    >
                      {link.label}
                      <ArrowUpRight className="w-3 h-3 opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all" />
                    </Link>
                  </li>
                ))}
              </ul>
            </ScrollReveal>

            <ScrollReveal delay={0.4}>
              <h4 className="text-white font-semibold mb-4">Légal</h4>
              <ul className="space-y-3">
                {footerLinks.legal.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.href}
                      className="text-elite-muted text-body-sm hover:text-white transition-colors inline-flex items-center gap-1 group"
                    >
                      {link.label}
                      <ArrowUpRight className="w-3 h-3 opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all" />
                    </Link>
                  </li>
                ))}
              </ul>
            </ScrollReveal>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/5">
        <div className="container-premium py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-elite-muted-dark text-caption">
              © 2026 IRON ELITE. Tous droits réservés.
            </p>
            <div className="flex items-center gap-6">
              <Link to="#" className="text-elite-muted-dark text-caption hover:text-white transition-colors">
                CGV
              </Link>
              <Link to="#" className="text-elite-muted-dark text-caption hover:text-white transition-colors">
                Confidentialité
              </Link>
              <Link to="#" className="text-elite-muted-dark text-caption hover:text-white transition-colors">
                Cookies
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
