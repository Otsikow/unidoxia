import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { Tables } from '@/integrations/supabase/types';
import { EducationTab } from './EducationTab';

const mocks = vi.hoisted(() => ({ update: vi.fn(), toast: vi.fn() }));
vi.mock('@/hooks/useAuth', () => ({ useAuth: () => ({ user: { id: 'user-id' } }) }));
vi.mock('@/hooks/use-toast', () => ({ useToast: () => ({ toast: mocks.toast }) }));
vi.mock('@/integrations/supabase/client', () => ({ supabase: { from: (table: string) => table === 'students'
  ? { update: (patch: unknown) => ({ eq: () => mocks.update(patch) }) }
  : { select: () => ({ eq: () => ({ order: async () => ({ data: [], error: null }) }) }) }
} }));

const student = { id: 'student-id', work_experience: [], secondary_end_month: 6, secondary_end_year: 2019 } as unknown as Tables<'students'>;
function open() {
  return render(<QueryClientProvider client={new QueryClient()}><EducationTab student={student} /></QueryClientProvider>);
}
function fillEntry() {
  fireEvent.change(screen.getByLabelText('Activity or employer *'), { target: { value: 'National Service' } });
  fireEvent.change(screen.getByLabelText('From *'), { target: { value: '2019-08-01' } });
  fireEvent.click(screen.getByRole('checkbox', { name: 'I am still doing this' }));
}
beforeEach(() => { vi.clearAllMocks(); mocks.update.mockResolvedValue({ error: null }); });

describe('gap history saving', () => {
  it('saves an entry, confirms success and clears the saved draft', async () => {
    open(); fillEntry();
    fireEvent.click(screen.getByRole('button', { name: 'Save history entry' }));
    expect(await screen.findByRole('status')).toHaveTextContent('History entry saved');
    expect(mocks.update).toHaveBeenCalledWith({ work_experience: [expect.objectContaining({ employer: 'National Service', start_date: '2019-08-01', end_date: '', is_current: true })] });
    expect(screen.getByLabelText('Activity or employer *')).toHaveValue('');
    expect(screen.getByText('National Service')).toBeVisible();
  });
  it('disables saving while a write is pending', async () => {
    let resolve!: (value: { error: null }) => void;
    mocks.update.mockReturnValue(new Promise((done) => { resolve = done; }));
    open(); fillEntry();
    fireEvent.click(screen.getByRole('button', { name: 'Save history entry' }));
    expect(screen.getByRole('button', { name: 'Saving history…' })).toBeDisabled();
    resolve({ error: null });
    await screen.findByRole('status');
    expect(mocks.update).toHaveBeenCalledTimes(1);
  });
  it.each(['returned error', 'network rejection'])('keeps the draft available for retry after a %s', async (failure) => {
    if (failure === 'returned error') mocks.update.mockResolvedValueOnce({ error: { message: 'Save failed' } });
    else mocks.update.mockRejectedValueOnce(new Error('Network error'));
    open(); fillEntry();
    fireEvent.click(screen.getByRole('button', { name: 'Save history entry' }));
    await waitFor(() => expect(mocks.toast).toHaveBeenCalledWith(expect.objectContaining({ title: 'Unable to save your history' })));
    expect(screen.getByLabelText('Activity or employer *')).toHaveValue('National Service');
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Save history entry' }));
    expect(await screen.findByRole('status')).toHaveTextContent('History entry saved');
  });
});