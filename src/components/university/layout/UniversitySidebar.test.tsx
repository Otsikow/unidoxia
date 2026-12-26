import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import { UniversitySidebar } from './UniversitySidebar';
vi.mock('@/hooks/useMessageUnreadCount', () => ({useMessageUnreadCount:()=>4}));
describe('university unread navigation', () => {
  it.each([false,true])('shows a message count in expanded and collapsed navigation (%s)', collapsed => {
    render(<MemoryRouter><UniversitySidebar collapsed={collapsed}/></MemoryRouter>);
    expect(screen.getByLabelText('4 unread messages')).toBeInTheDocument();
    expect(screen.getByRole('link',{name:/Messages/})).toHaveAttribute('href','/university/messages');
  });
});
