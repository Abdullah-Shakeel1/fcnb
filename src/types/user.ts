/**
 * User domain types
 * @module types/user
 *
 * Core user type definitions for authentication and profile management.
 */

/**
 * User role types
 */
export type UserRole = 'admin' | 'recruiter' | 'applicant' | 'viewer';

/**
 * User profile interface
 */
export interface User {
  readonly id: string;
  readonly email: string;
  readonly firstName: string;
  readonly lastName: string;
  readonly role: UserRole;
  readonly avatar?: string;
  readonly createdAt: string;
  readonly updatedAt: string;
}

/**
 * User login credentials
 */
export interface LoginCredentials {
  readonly email: string;
  readonly password: string;
}

/**
 * User registration data
 */
export interface RegisterData {
  readonly email: string;
  readonly password: string;
  readonly firstName: string;
  readonly lastName: string;
}

/**
 * Authentication response
 */
export interface AuthResponse {
  readonly user: User;
  readonly token: string;
  readonly expiresIn: number;
}
