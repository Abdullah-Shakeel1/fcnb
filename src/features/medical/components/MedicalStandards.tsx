import Image from 'next/image';
import type { MedicalCategory, MedicalStandardsProps } from '../types/medical.types';

/**
 * Default medical categories data
 */
const DEFAULT_MEDICAL_CATEGORIES: readonly MedicalCategory[] = [
  {
    id: 3,
    title: 'GENERAL HEALTH',
    description: 'Overall medical fitness criteria',
    image: '/gallery/fc3.jpg',
  },
  {
    id: 2,
    title: 'VISION STANDARDS',
    description: 'Visual acuity and eye health requirements',
    image: '/gallery/fc2.jpg',
  },
  {
    id: 1,
    title: 'PHYSICAL FITNESS',
    description: 'Meet the physical requirements for FCNB service',
    image: '/gallery/high_quality_parade.jpg',
  },
];

const DEFAULT_TITLE = 'REQUIRED MEDICAL STANDARDS';
const DEFAULT_SUBTITLE =
  'Ensure you meet the medical requirements for joining the Frontier Corps North Balochistan';

/**
 * MedicalStandards component displays medical requirements for recruitment
 *
 * @param {MedicalStandardsProps} props - Component props
 * @returns {JSX.Element} The medical standards section
 */
export const MedicalStandards: React.FC<MedicalStandardsProps> = ({
  categories = DEFAULT_MEDICAL_CATEGORIES,
  title = DEFAULT_TITLE,
  subtitle = DEFAULT_SUBTITLE,
}: MedicalStandardsProps): JSX.Element => {
  return (
    <section className="bg-black py-12 sm:py-16 lg:py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 sm:mb-12 text-center">
          <h2 className="mb-3 sm:mb-4 text-3xl sm:text-4xl lg:text-5xl font-bold text-white">{title}</h2>
          <p className="mx-auto max-w-2xl text-sm sm:text-base lg:text-lg text-light-beige">{subtitle}</p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <MedicalCategoryCard key={category.id} category={category} />
          ))}
        </div>
      </div>
    </section>
  );
};

/**
 * Individual medical category card component
 *
 * @param {Object} props - Component props
 * @param {MedicalCategory} props.category - The medical category data
 * @returns {JSX.Element} The category card
 */
interface MedicalCategoryCardProps {
  readonly category: MedicalCategory;
}

const MedicalCategoryCard: React.FC<MedicalCategoryCardProps> = ({
  category,
}: MedicalCategoryCardProps): JSX.Element => {
  const { title, description, image } = category;

  return (
    <a 
      href="#" 
      className="group block overflow-hidden transition-all duration-300 hover:scale-105 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-military-green"
      style={{
        background: 'rgba(255, 255, 255, 0.1)',
        backdropFilter: 'blur(10px)',
        WebkitBackdropFilter: 'blur(10px)',
        border: '1px solid rgba(255, 255, 255, 0.2)',
        boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.37)',
      }}
    >
      <div className="relative overflow-hidden m-4 h-48 sm:h-56 md:h-64">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover opacity-40 transition-opacity duration-500 group-hover:opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
      </div>
      <div className="p-4 sm:p-6">
        <h3 className="mb-2 sm:mb-3 text-lg sm:text-xl font-bold text-white drop-shadow-md">{title}</h3>
        <p className="mb-4 text-sm sm:text-base text-white/90">{description}</p>
        <div
          className="inline-block px-6 py-2 text-white transition-all duration-300 group-hover:scale-105"
          style={{
            background: 'rgba(255, 255, 255, 0.15)',
            backdropFilter: 'blur(5px)',
            WebkitBackdropFilter: 'blur(5px)',
            border: '1px solid rgba(255, 255, 255, 0.3)',
          }}
        >
          See Details
        </div>
      </div>
    </a>
  );
};

export default MedicalStandards;
