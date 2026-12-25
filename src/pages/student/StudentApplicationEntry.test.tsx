import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import StudentApplicationEntry from './StudentApplicationEntry';

const auth = vi.hoisted(() => ({ role: 'student' as string | undefined }));
vi.mock('@/hooks/useAuth', () => ({
  useAuth: () => ({ profile: auth.role ? { role: auth.role } : null, loading: false }),
}));
vi.mock('./NewApplication', () => ({ default: () => <div>Application form</div> }));

const open = () =>
  render(
    <MemoryRouter initialEntries={['/student/applications/new?program=p1']}>
      <StudentApplicationEntry />
    </MemoryRouter>,
  );

describe('who completes the application form', () => {
  it('never shows the form to a student; UniDoxia applies for them', async () => {
    auth.role = 'student';
    open();
    expect(await screen.findByRole('heading', { name: 'We handle your applications for you' })).toBeInTheDocument();
    expect(screen.queryByText('Application form')).not.toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /view my applications/i })).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Browse courses' })).toHaveAttribute('href', '/courses');
  });

  it('does not show the form when the role is unknown', () => {
    auth.role = undefined;
    open();
    expect(screen.queryByText('Application form')).not.toBeInTheDocument();
  });

  it.each(['agent', 'staff', 'admin'])('keeps the form for %s', async (role) => {
    auth.role = role;
    open();
    expect(await screen.findByText('Application form')).toBeInTheDocument();
  });
});
