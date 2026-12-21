import Hero from '@/components/hero';
import Marquee from '@/components/marquee';
import Collection from '@/components/home/collection';
import TechSection from '@/components/home/tech';
import Lifestyle from '@/components/home/lifestyle';
import Features from '@/components/home/features';
import Testimonials from '@/components/home/testimonials';
import Faq from '@/components/home/faq';
import Cta from '@/components/home/cta';

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <Collection />
      <TechSection />
      <Lifestyle />
      <Features />
      <Testimonials />
      <Faq />
      <Cta />
    </>
  );
}
