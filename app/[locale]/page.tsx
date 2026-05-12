import { Suspense }        from 'react';
import NavBar             from '@/components/NavBar';
import Hero               from '@/components/Hero';
import SectionDivider     from '@/components/SectionDivider';
import DharmaSection      from '@/components/DharmaSection';
import AvatarGrid         from '@/components/AvatarGrid';
import MissionSection     from '@/components/MissionSection';
import TrustSection       from '@/components/TrustSection';
import AboutUs            from '@/components/AboutUs';
import NewsEvents         from '@/components/NewsEvents';
import GathbandhanTeaser  from '@/components/GathbandhanTeaser';
import WaitlistForm       from '@/components/WaitlistForm';
import Footer             from '@/components/Footer';
import ScrollToSection    from '@/components/ScrollToSection';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-bg">
      <Suspense fallback={null}><ScrollToSection /></Suspense>
      <NavBar />
      <Hero />
      <DharmaSection />
      <SectionDivider />
      <AvatarGrid />
      <SectionDivider symbol="✦" />
      <MissionSection />
      <SectionDivider />
      <TrustSection />
      <SectionDivider symbol="❋" />
      <AboutUs />
      <SectionDivider />
      <NewsEvents />
      <SectionDivider symbol="ॐ" />
      <GathbandhanTeaser />
      <SectionDivider />
      <WaitlistForm />
      <Footer />
    </main>
  );
}
