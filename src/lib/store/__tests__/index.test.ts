/**
 * Zustand store tests
 * @module lib/store/__tests__/index
 */

import { useAppStore } from '../index';

describe('useAppStore', () => {
  beforeEach(() => {
    // Reset store state before each test
    useAppStore.setState({
      sidebarOpen: false,
      theme: 'system',
      activeModal: null,
      currentUser: null,
      isAuthenticated: false,
    });
  });

  describe('sidebar state', () => {
    it('should toggle sidebar', () => {
      const { toggleSidebar } = useAppStore.getState();
      
      expect(useAppStore.getState().sidebarOpen).toBe(false);
      
      toggleSidebar();
      expect(useAppStore.getState().sidebarOpen).toBe(true);
      
      toggleSidebar();
      expect(useAppStore.getState().sidebarOpen).toBe(false);
    });

    it('should set sidebar open state', () => {
      const { setSidebarOpen } = useAppStore.getState();
      
      setSidebarOpen(true);
      expect(useAppStore.getState().sidebarOpen).toBe(true);
      
      setSidebarOpen(false);
      expect(useAppStore.getState().sidebarOpen).toBe(false);
    });
  });

  describe('theme state', () => {
    it('should set theme', () => {
      const { setTheme } = useAppStore.getState();
      
      setTheme('light');
      expect(useAppStore.getState().theme).toBe('light');
      
      setTheme('dark');
      expect(useAppStore.getState().theme).toBe('dark');
      
      setTheme('system');
      expect(useAppStore.getState().theme).toBe('system');
    });
  });

  describe('modal state', () => {
    it('should set active modal', () => {
      const { setActiveModal } = useAppStore.getState();
      
      setActiveModal('login');
      expect(useAppStore.getState().activeModal).toBe('login');
      
      setActiveModal(null);
      expect(useAppStore.getState().activeModal).toBeNull();
    });
  });

  describe('auth state', () => {
    it('should set current user', () => {
      const { setCurrentUser } = useAppStore.getState();
      const mockUser = {
        id: '1',
        email: 'test@example.com',
        firstName: 'Test',
        lastName: 'User',
        role: 'applicant' as const,
        createdAt: '2024-01-01',
        updatedAt: '2024-01-01',
      };
      
      setCurrentUser(mockUser);
      expect(useAppStore.getState().currentUser).toEqual(mockUser);
    });

    it('should set authenticated state', () => {
      const { setAuthenticated } = useAppStore.getState();
      
      setAuthenticated(true);
      expect(useAppStore.getState().isAuthenticated).toBe(true);
      
      setAuthenticated(false);
      expect(useAppStore.getState().isAuthenticated).toBe(false);
    });

    it('should logout and clear user state', () => {
      const { setCurrentUser, logout, setAuthenticated } = useAppStore.getState();
      const mockUser = {
        id: '1',
        email: 'test@example.com',
        firstName: 'Test',
        lastName: 'User',
        role: 'applicant' as const,
        createdAt: '2024-01-01',
        updatedAt: '2024-01-01',
      };
      
      setCurrentUser(mockUser);
      setAuthenticated(true);
      
      logout();
      
      expect(useAppStore.getState().currentUser).toBeNull();
      expect(useAppStore.getState().isAuthenticated).toBe(false);
    });
  });
});
