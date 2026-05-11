import { Footer } from '@/components/layout';

import {
  LifeOfValour,
  QuoteSection,
} from '@/features/content';

import { GetInTouch } from '@/features/contact';
import { FAQSection } from '@/features/faq';
import { ImageGallery } from '@/features/gallery';
import { Hero } from '@/features/hero';
import { MedicalStandards } from '@/features/medical';
import { TopBar } from '@/features/navigation';
import { RecruitmentCards } from '@/features/recruitment';

/**
 * Home page component
 * Composed of feature sections following Microsoft best practices
 *
 * @returns {JSX.Element} The home page
 */
export default function Home(): JSX.Element {
  return (
    <main className="min-h-screen">
      <TopBar />
      <Hero />
      <RecruitmentCards />
      <QuoteSection />
      <LifeOfValour />
      <FAQSection />
      <MedicalStandards />
      <ImageGallery />
      <GetInTouch />
      <Footer />
    </main>
  );
}
