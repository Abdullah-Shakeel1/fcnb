'use client';

import React from 'react';

import {
  ClipboardIcon,
  DocumentIcon,
  EmailIcon,
} from '@/components/ui/icons';

import type { QuickAction, QuickActionsProps } from '../types/content.types';

/**
 * Default quick actions data
 */
const DEFAULT_ACTIONS: readonly QuickAction[] = [
  {
    id: 1,
    title: 'Apply Online',
    description: 'Submit your application',
    icon: <DocumentIcon />,
    href: '#apply',
  },
  {
    id: 2,
    title: 'Registration Slip',
    description: 'Download your slip',
    icon: <DocumentIcon />,
    href: '#registration',
  },
  {
    id: 3,
    title: 'Results',
    description: 'Check your results',
    icon: <ClipboardIcon />,
    href: '#results',
  },
  {
    id: 4,
    title: 'Contact',
    description: 'Get in touch',
    icon: <EmailIcon />,
    href: '#contact',
  },
];

/**
 * QuickActions component displays action cards
 *
 * @param {QuickActionsProps} props - Component props
 * @returns {JSX.Element} The quick actions section
 */
export const QuickActions: React.FC<QuickActionsProps> = ({
  actions = DEFAULT_ACTIONS,
}: QuickActionsProps): JSX.Element => {
  return (
    <section className="bg-gray-200 py-12 sm:py-16 lg:py-20 border-y border-gray-300">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-4">
          {actions.map((action) => (
            <QuickActionCard key={action.id} action={action} />
          ))}
        </div>
      </div>
    </section>
  );
};

/**
 * Individual quick action card component
 *
 * @param {Object} props - Component props
 * @param {QuickAction} props.action - The action data
 * @returns {JSX.Element} The action card
 */
interface QuickActionCardProps {
  readonly action: QuickAction;
}

const QuickActionCard: React.FC<QuickActionCardProps> = ({
  action,
}: QuickActionCardProps): JSX.Element => {
  const { title, description, icon, href } = action;

  return (
    <a
      href={href}
      className="group rounded-lg bg-white p-6 sm:p-8 text-center shadow-xl border-t-4 border-military-green transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
    >
      <div className="mb-4 text-military-green transition-transform duration-300 group-hover:scale-110 group-hover:text-olive">
        {icon}
      </div>
      <h3 className="mb-2 text-lg sm:text-xl font-bold text-gray-900">{title}</h3>
      <p className="text-sm sm:text-base text-gray-600">{description}</p>
    </a>
  );
};

export default QuickActions;
