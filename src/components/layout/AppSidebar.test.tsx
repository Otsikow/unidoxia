import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { SidebarProvider } from '@/components/ui/sidebar';
import { AppSidebar } from './AppSidebar';

vi.mock('@/hooks/use-mobile', () => ({ useIsMobile: () => false }));

const state = vi.hoisted(() => ({ role: 'student', order: [] as string[] }));
vi.mock('@/hooks/useAuth', () => ({ useAuth: () => ({ profile: { full_name: 'Sample student' }, signOut: vi.fn() }) }));
vi.mock('@/hooks/useUserRoles', () => ({ useUserRoles: () => ({ primaryRole: state.role, loading: false }) }));
vi.mock('@/hooks/useMessageUnreadCount', () => ({ useMessageUnreadCount: () => 0 }));
vi.mock('@/hooks/useNotifications', () => ({ useNotifications: () => ({ unreadCount: 0 }) }));
vi.mock('@/hooks/useDashboardNavPreferences', () => ({ useDashboardNavPreferences: () => ({ savedOrder: state.order, saveOrder: vi.fn(), resetToDefault: vi.fn(), isSaving: false }) }));

const open = () => render(<MemoryRouter><SidebarProvider><AppSidebar /></SidebarProvider></MemoryRouter>);
beforeEach(() => { state.role = 'student'; state.order = []; });

describe('student browsing navigation', () => {
  it.each([false, true])('hides applications and payments even with a saved menu order (%s)', (customised) => {
    state.order = customised ? ['/student/payments', '/student/applications', '/courses'] : [];
    open();
    expect(screen.queryByRole('link', { name: 'My Applications' })).not.toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'Payments' })).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Course search (optional)' })).toHaveAttribute('href', '/courses');
    expect(screen.getByRole('link', { name: 'My Profile' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Documents' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Messages' })).toBeInTheDocument();
  });
  it('preserves agent applications and payments', () => {
    state.role = 'agent';
    open();
    expect(screen.getByRole('link', { name: 'Applications' })).toHaveAttribute('href', '/dashboard/applications');
    expect(screen.getByRole('link', { name: 'Payments' })).toHaveAttribute('href', '/dashboard/payments');
  });
});