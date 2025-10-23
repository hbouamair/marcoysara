import Header from '@/components/Header';
import Hero from '@/components/Hero';
import FeaturedClasses from '@/components/FeaturedClasses';
import Categories from '@/components/Categories';
import Pricing from '@/components/Pricing';
import Testimonials from '@/components/Testimonials';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="relative min-h-screen bg-black">
      <Header />
      <Hero />
      <FeaturedClasses />
      <Categories />
      <Testimonials />
      <Pricing />
      <Footer />
    </main>
  );
}


