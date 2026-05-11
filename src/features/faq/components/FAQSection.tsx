import Image from 'next/image';
import type { FAQCategory, FAQSectionProps } from '../types/faq.types';

/**
 * Default FAQ categories data
 */
const DEFAULT_FAQ_CATEGORIES: readonly FAQCategory[] = [
  {
    id: 1,
    title: 'PROMOTION POLICY',
    image: '/gallery/high_quality_parade.jpg',
  },
  {
    id: 2,
    title: 'JOIN FCNB',
    image: '/gallery/fc2.jpg',
  },
  {
    id: 3,
    title: 'TRAINING',
    image: '/gallery/fc3.jpg',
  },
  {
    id: 4,
    title: 'BENEFITS & FACILITIES',
    image: '/gallery/high_quality_image.jpg',
  },
  {
    id: 5,
    title: 'MEDICAL CRITERIA',
    image: '/gallery/high_quality_security_scene.jpg',
  },
  {
    id: 6,
    title: 'SELECTION PROCESS',
    image: '/gallery/fc6.jpg',
  },
];

const DEFAULT_TITLE = 'FREQUENTLY ASKED QUESTIONS';
const DEFAULT_SUBTITLE =
  'Find answers to common questions about joining and serving in the Frontier Corps North Balochistan';

/**
 * FAQSection component displays FAQ categories
 *
 * @param {FAQSectionProps} props - Component props
 * @returns {JSX.Element} The FAQ section
 */
export const FAQSection: React.FC<FAQSectionProps> = ({
  categories = DEFAULT_FAQ_CATEGORIES,
  title = DEFAULT_TITLE,
  subtitle = DEFAULT_SUBTITLE,
}: FAQSectionProps): JSX.Element => {
  return (
    <section className="bg-black py-12 sm:py-16 lg:py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 sm:mb-12 text-center">
          <h2 className="mb-3 sm:mb-4 text-3xl sm:text-4xl lg:text-5xl font-bold text-military-green">{title}</h2>
          <p className="mx-auto max-w-2xl text-sm sm:text-base lg:text-lg text-gray-400">{subtitle}</p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <FAQCategoryCard key={category.id} category={category} />
          ))}
        </div>
      </div>
    </section>
  );
};

/**
 * Individual FAQ category card component
 *
 * @param {Object} props - Component props
 * @param {FAQCategory} props.category - The FAQ category data
 * @returns {JSX.Element} The FAQ category card
 */
interface FAQCategoryCardProps {
  readonly category: FAQCategory;
}

const FAQCategoryCard: React.FC<FAQCategoryCardProps> = ({
  category,
}: FAQCategoryCardProps): JSX.Element => {
  const { title, image } = category;

  return (
    <button className="group h-full w-full text-left focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-military-green focus-visible:ring-offset-2 focus-visible:ring-offset-black rounded-lg">
      <div className="image-frame-card image-frame-hover relative overflow-hidden bg-white h-48 md:h-56 lg:h-64 rounded-lg">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-70" />
        <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6">
          <h3 className="text-lg sm:text-xl font-bold text-white">{title}</h3>
        </div>
      </div>
    </button>
  );
};

export default FAQSection;
