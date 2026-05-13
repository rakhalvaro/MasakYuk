import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Problems from '@/components/Problems';
import Solutions from '@/components/Solutions';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Problems />
      <Solutions />
      <CTA />
      <Footer />
    </main>
  );
}
