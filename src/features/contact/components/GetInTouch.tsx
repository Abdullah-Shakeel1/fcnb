'use client';

import React from 'react';

import { ChatIcon, EmailIcon, LocationIcon, PhoneIcon } from '@/components/ui/icons';

import type { ContactOption, GetInTouchProps } from '../types/contact.types';

/**
 * Default contact options data
 */
const DEFAULT_CONTACT_OPTIONS: readonly ContactOption[] = [
  {
    id: 1,
    title: 'Email Us',
    description: 'Send us your queries',
    icon: <EmailIcon />,
  },
  {
    id: 2,
    title: 'Contact Us',
    description: 'Call our helpline',
    icon: <PhoneIcon />,
  },
  {
    id: 3,
    title: 'Locate Us',
    description: 'Find our centers',
    icon: <LocationIcon />,
  },
  {
    id: 4,
    title: 'Feedback',
    description: 'Share your experience',
    icon: <ChatIcon />,
  },
];

const DEFAULT_TITLE = 'GET IN TOUCH';
const DEFAULT_SUBTITLE =
  "We're here to help you start your journey with the Pakistan Army";

/**
 * GetInTouch component displays contact options
 *
 * @param {GetInTouchProps} props - Component props
 * @returns {JSX.Element} The contact section
 */
export const GetInTouch: React.FC<GetInTouchProps> = ({
  contactOptions = DEFAULT_CONTACT_OPTIONS,
  title = DEFAULT_TITLE,
  subtitle = DEFAULT_SUBTITLE,
}: GetInTouchProps): JSX.Element => {
  return (
    <section className="bg-black py-12 sm:py-16 lg:py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 sm:mb-12 text-center">
          <h2 className="mb-3 sm:mb-4 text-3xl sm:text-4xl lg:text-5xl font-bold text-white">{title}</h2>
          <p className="mx-auto max-w-2xl text-sm sm:text-base lg:text-lg text-light-beige">{subtitle}</p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {contactOptions.map((option) => (
            <ContactOptionCard key={option.id} option={option} />
          ))}
        </div>
      </div>
    </section>
  );
};

/**
 * Individual contact option card component
 *
 * @param {Object} props - Component props
 * @param {ContactOption} props.option - The contact option data
 * @returns {JSX.Element} The contact option card
 */
interface ContactOptionCardProps {
  readonly option: ContactOption;
}

const ContactOptionCard: React.FC<ContactOptionCardProps> = ({
  option,
}: ContactOptionCardProps): JSX.Element => {
  const { title, description, icon } = option;

  return (
    <div 
      className="group cursor-pointer text-center rounded-lg p-6 transition-all duration-300 hover:scale-105"
      style={{
        background: 'rgba(255, 255, 255, 0.1)',
        backdropFilter: 'blur(10px)',
        WebkitBackdropFilter: 'blur(10px)',
        border: '1px solid rgba(255, 255, 255, 0.2)',
        boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.37)',
      }}
    >
      <div className="mx-auto mb-3 sm:mb-4 flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-full bg-white transition-colors duration-300 group-hover:bg-light-beige">
        <div className="text-military-green">{icon}</div>
      </div>
      <h3 className="mb-1 sm:mb-2 text-lg sm:text-xl font-bold text-white">{title}</h3>
      <p className="text-sm sm:text-base text-light-beige">{description}</p>
    </div>
  );
};

export default GetInTouch;
