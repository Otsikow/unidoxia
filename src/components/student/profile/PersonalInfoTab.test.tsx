import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import type { Tables } from '@/integrations/supabase/types';
import { PersonalInfoTab } from './PersonalInfoTab';

vi.mock('@/hooks/useAuth', () => ({ useAuth: () => ({ user: { id: 'user-id' } }) }));
vi.mock('@/hooks/use-toast', () => ({ useToast: () => ({ toast: vi.fn() }) }));
vi.mock('@/integrations/supabase/client', () => ({
  supabase: { from: () => ({ update: () => ({ eq: async () => ({ error: null }) }) }) },
}));

const completeFirstStep = {
  id: 'student-id', coursefinder_fields_required: true,
  first_name: 'Ama', last_name: 'Mensah', contact_phone: '+233201234567', contact_email: 'student@example.test',
  date_of_birth: '2000-01-01', gender: 'Female', marital_status: 'Single', dependants_travelling: 0,
  nationality: 'Ghanaian', citizenship: 'Ghanaian', city_of_birth: 'Accra', country_of_birth: 'Ghana',
  passport_number: 'TEST123', passport_issue_date: '2024-01-01', passport_expiry: '2034-01-01', passport_issue_country: 'Ghana',
};

const open = (student: Record<string, unknown>) => render(
  <QueryClientProvider client={new QueryClient()}><MemoryRouter>
    <PersonalInfoTab student={student as Tables<'students'>} onUpdate={() => {}} />
  </MemoryRouter></QueryClientProvider>,
);

describe('profile form errors', () => {
  it('removes a field error as soon as the student corrects that field', async () => {
    const user = userEvent.setup();
    open({ ...completeFirstStep, first_name: '' });
    await user.click(screen.getByRole('button', { name: 'Save and continue' }));
    expect(await screen.findByText('Please enter: first name.')).toBeInTheDocument();
    await user.type(screen.getByLabelText('First name *'), 'Ama');
    expect(screen.queryByText('Please enter: first name.')).not.toBeInTheDocument();
  });

  it('does not show errors on the Background step before the student has answered it', async () => {
    const user = userEvent.setup();
    open(completeFirstStep);
    await user.click(screen.getByRole('button', { name: 'Save and continue' }));
    await waitFor(() => expect(screen.getByText('Step 2 of 2')).toBeInTheDocument());
    expect(screen.queryByText(/^Please (enter|select)/)).not.toBeInTheDocument();
  });
});
