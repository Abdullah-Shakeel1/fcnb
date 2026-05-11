/**
 * Icon component tests
 * @module components/ui/__tests__/icons
 */

import React from 'react';

import { render, screen } from '@/test-utils/test-utils';

import { EmailIcon, PhoneIcon, LocationIcon, ChatIcon } from '../icons';

describe('Icon Components', () => {
  describe('EmailIcon', () => {
    it('renders with default className', () => {
      render(<EmailIcon />);
      const icon = screen.getByRole('img', { hidden: true });
      expect(icon).toBeInTheDocument();
      expect(icon).toHaveClass('w-8', 'h-8');
    });

    it('renders with custom className', () => {
      render(<EmailIcon className="w-12 h-12" />);
      const icon = screen.getByRole('img', { hidden: true });
      expect(icon).toHaveClass('w-12', 'h-12');
    });

    it('has correct aria-hidden attribute', () => {
      render(<EmailIcon />);
      const icon = screen.getByRole('img', { hidden: true });
      expect(icon).toHaveAttribute('aria-hidden', 'true');
    });
  });

  describe('PhoneIcon', () => {
    it('renders successfully', () => {
      render(<PhoneIcon />);
      const icon = screen.getByRole('img', { hidden: true });
      expect(icon).toBeInTheDocument();
    });
  });

  describe('LocationIcon', () => {
    it('renders successfully', () => {
      render(<LocationIcon />);
      const icon = screen.getByRole('img', { hidden: true });
      expect(icon).toBeInTheDocument();
    });
  });

  describe('ChatIcon', () => {
    it('renders successfully', () => {
      render(<ChatIcon />);
      const icon = screen.getByRole('img', { hidden: true });
      expect(icon).toBeInTheDocument();
    });
  });
});
