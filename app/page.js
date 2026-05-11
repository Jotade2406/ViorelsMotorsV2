import Nav from '@/components/Nav';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import AboutUs from '@/components/AboutUs';

import Simulator from '@/components/Simulator';
import Calendar from '@/components/Calendar';
import Footer from '@/components/Footer';
import WaFloat from '@/components/WaFloat';

const SectionDivider = () => (
  <div className="flex items-center justify-center py-2 opacity-20">
    <div className="h-px w-24 bg-red-500" />
    <div className="mx-3 h-1 w-1 rounded-full bg-red-500" />
    <div className="h-px w-24 bg-red-500" />
  </div>
);

export default function HomePage() {
  return (
    <main>
      <Nav />
      <Hero />
      <SectionDivider />
      <Services />
      <SectionDivider />
      <AboutUs />
      <SectionDivider />
      <Simulator />
      <SectionDivider />
      <Calendar />
      <Footer />
      <WaFloat />
    </main>
  );
}