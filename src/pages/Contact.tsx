import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send, Instagram, Youtube, Facebook, Twitter, Check } from 'lucide-react';
import { SectionBadge, ScrollReveal, GlowButton } from '@/components/ui';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

const contactInfo = [
  {
    icon: MapPin,
    title: 'Adresse',
    content: '123 Avenue de la Performance, Paris 75008',
  },
  {
    icon: Phone,
    title: 'Téléphone',
    content: '+33 1 23 45 67 89',
  },
  {
    icon: Mail,
    title: 'Email',
    content: 'contact@ironelite.fr',
  },
  {
    icon: Clock,
    title: 'Horaires',
    content: 'Lun-Dim: 6h - 23h',
  },
];

const socialLinks = [
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Youtube, href: '#', label: 'YouTube' },
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Twitter, href: '#', label: 'Twitter' },
];

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <main className="relative pt-32 pb-20">
      {/* Hero */}
      <section className="relative mb-16">
        <div className="container-premium">
          <div className="text-center max-w-3xl mx-auto">
            <ScrollReveal>
              <SectionBadge text="Contact" className="mb-6" />
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <h1 className="text-heading-1 md:text-display-2 text-white mb-6">
                Parlons de votre <span className="gradient-text">objectif</span>
              </h1>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <p className="text-lg text-elite-muted">
                Notre équipe est là pour répondre à toutes vos questions et vous accompagner 
                dans votre transformation.
              </p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="relative">
        <div className="container-premium">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            {/* Contact Info */}
            <ScrollReveal>
              <div className="space-y-8">
                <div>
                  <h2 className="text-heading-2 text-white mb-6">
                    Nos coordonnées
                  </h2>
                  <p className="text-elite-muted">
                    N&apos;hésitez pas à nous contacter par téléphone, email ou en venant nous rencontrer 
                    directement dans nos locaux.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {contactInfo.map((item) => (
                    <motion.div
                      key={item.title}
                      className="p-6 rounded-2xl bg-white/[0.02] border border-white/5"
                      whileHover={{ y: -4, borderColor: 'rgba(225, 6, 0, 0.3)' }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-elite-red/10 mb-4">
                        <item.icon className="w-6 h-6 text-elite-red" />
                      </div>
                      <h3 className="text-white font-semibold mb-2">{item.title}</h3>
                      <p className="text-elite-muted text-sm">{item.content}</p>
                    </motion.div>
                  ))}
                </div>

                {/* Social Links */}
                <div>
                  <h3 className="text-white font-semibold mb-4">Suivez-nous</h3>
                  <div className="flex items-center gap-3">
                    {socialLinks.map((social) => (
                      <motion.a
                        key={social.label}
                        href={social.href}
                        className="w-12 h-12 flex items-center justify-center rounded-xl bg-white/5 border border-white/10 text-white/70 hover:text-elite-red hover:border-elite-red/30 transition-colors"
                        whileHover={{ scale: 1.05, y: -2 }}
                        whileTap={{ scale: 0.95 }}
                        aria-label={social.label}
                      >
                        <social.icon className="w-5 h-5" />
                      </motion.a>
                    ))}
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Contact Form */}
            <ScrollReveal delay={0.2} direction="left">
              <div className="p-8 lg:p-10 rounded-3xl bg-white/[0.02] border border-white/5">
                <h2 className="text-heading-3 text-white mb-6">
                  Envoyez-nous un message
                </h2>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-white text-sm font-medium mb-2">
                        Nom complet
                      </label>
                      <Input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="John Doe"
                        required
                        className="w-full bg-white/5 border-white/10 text-white placeholder:text-elite-muted rounded-xl py-6"
                      />
                    </div>
                    <div>
                      <label className="block text-white text-sm font-medium mb-2">
                        Email
                      </label>
                      <Input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="john@example.com"
                        required
                        className="w-full bg-white/5 border-white/10 text-white placeholder:text-elite-muted rounded-xl py-6"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-white text-sm font-medium mb-2">
                        Téléphone
                      </label>
                      <Input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+33 6 12 34 56 78"
                        className="w-full bg-white/5 border-white/10 text-white placeholder:text-elite-muted rounded-xl py-6"
                      />
                    </div>
                    <div>
                      <label className="block text-white text-sm font-medium mb-2">
                        Sujet
                      </label>
                      <Input
                        type="text"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder="Demande d'information"
                        required
                        className="w-full bg-white/5 border-white/10 text-white placeholder:text-elite-muted rounded-xl py-6"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-white text-sm font-medium mb-2">
                      Message
                    </label>
                    <Textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Décrivez votre demande..."
                      required
                      rows={5}
                      className="w-full bg-white/5 border-white/10 text-white placeholder:text-elite-muted rounded-xl resize-none"
                    />
                  </div>

                  <GlowButton 
                    type="submit" 
                    className="w-full"
                    disabled={isSubmitted}
                  >
                    {isSubmitted ? (
                      <span className="flex items-center justify-center gap-2">
                        <Check className="w-5 h-5" />
                        Message envoyé !
                      </span>
                    ) : (
                      <span className="flex items-center justify-center gap-2">
                        <Send className="w-5 h-5" />
                        Envoyer le message
                      </span>
                    )}
                  </GlowButton>
                </form>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="relative mt-20 lg:mt-32">
        <div className="container-premium">
          <ScrollReveal>
            <div className="relative h-96 rounded-3xl overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2624.9916256937604!2d2.2922926!3d48.8583701!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e66e2964e34e2d%3A0x8ddca9ee380ef7e0!2sTour%20Eiffel!5e0!3m2!1sfr!2sfr!4v1704067200000!5m2!1sfr!2sfr"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'grayscale(100%) invert(92%)' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="IRON ELITE Location"
              />
              <div className="absolute inset-0 pointer-events-none border border-white/10 rounded-3xl" />
            </div>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}
