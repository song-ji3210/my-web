import GlowBackground from '@/components/welcome/GlowBackground';
import HeroSection from '@/components/welcome/HeroSection';
import IntroSection from '@/components/welcome/IntroSection';
import PlatformSection from '@/components/welcome/PlatformSection';
import Footer from '@/components/welcome/Footer';

export default function HomePage() {
  return (
    <main className="relative min-h-screen">
      <GlowBackground colorWarm="#d4a574" colorCool="#5eead4" />
      <div className="relative z-10">
        <HeroSection />
        <IntroSection />
        <PlatformSection />
        <Footer />
      </div>
    </main>
  );
}
