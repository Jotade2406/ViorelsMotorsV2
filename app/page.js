import Nav from '@/components/Nav';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import AboutUs from '@/components/AboutUs';
import Gallery from '@/components/Gallery';
import Simulator from '@/components/Simulator';
import Calendar from '@/components/Calendar';
import Footer from '@/components/Footer';
import WaFloat from '@/components/WaFloat';

export default function HomePage() {
  return (
    <main>
      <Nav />
      <Hero />
      <Services />
      <AboutUs />
      <Gallery />
      <Simulator />
      <Calendar />
      <Footer />
      <WaFloat />
    </main>
  );
}