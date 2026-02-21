import { Hero, Stats, Services, Programs, Testimonials, Coaches, PricingPreview, CTA } from '@/sections';

export function Home() {
  return (
    <main className="relative">
      <Hero />
      <Stats />
      <Services />
      <Programs />
      <Testimonials />
      <Coaches />
      <PricingPreview />
      <CTA />
    </main>
  );
}
