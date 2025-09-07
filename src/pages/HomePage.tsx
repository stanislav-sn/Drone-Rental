import { Benefits } from '@/components/Benefits';
import { Features } from '@/components/Features';
import { Hero } from '@/components/Hero';
import { Header } from '@/components/layout/Header';
import { Stats } from '@/components/Stats';
import { CTA } from '@/components/CTA';
import { Footer } from '@/components/layout/Footer';

const HomePage = () => {
  return (
    <div className="bg-primary-foreground min-h-screen transition-colors duration-300">
      <Header />
      <Hero />
      <Stats />
      <Features />
      <Benefits />
      <CTA />
      <Footer />
    </div>
  );
};

export default HomePage;
