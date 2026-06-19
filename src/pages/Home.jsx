import Hero from '../components/home/Hero';
import FeaturedPets from '../components/home/FeaturedPets';
import HowItWorks from '../components/home/HowItWorks';
import DonationSection from '../components/home/DonationSection';

/** PawFinder landing page */
export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedPets />
      <HowItWorks />
      <DonationSection />
    </>
  );
}
