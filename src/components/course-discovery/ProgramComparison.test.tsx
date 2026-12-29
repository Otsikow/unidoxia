import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { ProgramComparison } from './ProgramComparison';

const state = vi.hoisted(() => ({ role: 'student' as string | null }));
vi.mock('@/hooks/useAuth', () => ({ useAuth: () => ({ profile: state.role ? { role: state.role } : null }) }));
const open = (verificationStatus?: 'verified' | 'needs_review' | 'outdated' | 'unverified') => render(<MemoryRouter><ProgramComparison open options={[{ programId: 'p1', programName: 'Sample course', universityName: 'Sample University', country: 'United Kingdom', level: 'Bachelor', verificationStatus }]} onRemove={vi.fn()} onOpenChange={vi.fn()} /></MemoryRouter>);
describe('course comparison actions', () => {
  it.each(['student', null])('offers adviser contact instead of applying for %s', (role) => {
    state.role = role;
    open();
    expect(screen.queryByRole('link', { name: /apply|submit application/i })).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Ask an adviser about this course' })).toHaveAttribute('href', role ? '/student/messages' : '/free-consultation');
  });
  it.each(['agent', 'staff', 'admin'])('preserves application tools for %s', (role) => {
    state.role = role;
    open();
    expect(screen.getByRole('link', { name: 'Submit Application' })).toHaveAttribute('href', '/dashboard/applications/new?program=p1&source=comparison');
  });
  it.each([
    ['unverified', 'Not checked'],
    ['needs_review', 'Needs review'],
    ['outdated', 'Outdated'],
    [undefined, 'Not checked'],
  ] as const)('maps comparison status %s to %s without verified wording', (status, label) => {
    state.role = 'student';
    open(status);
    expect(screen.getAllByText(label).length).toBeGreaterThan(0);
    expect(screen.queryByText(/verified|unverified/i)).not.toBeInTheDocument();
  });
});