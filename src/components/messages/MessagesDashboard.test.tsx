import { beforeEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import MessagesDashboard from './MessagesDashboard';

const state = vi.hoisted(() => ({ role: 'student', mobile: true, send: vi.fn(), unread: vi.fn(), unreadCounts: [0, 0, 0] }));
vi.mock('@/hooks/useAuth', () => ({ useAuth: () => ({ user: { id: 'me' }, profile: { id: 'me', role: state.role, tenant_id: 'tenant' }, loading: false }) }));
vi.mock('@/hooks/use-mobile', () => ({ useIsMobile: () => state.mobile }));
vi.mock('@/hooks/usePresence', () => ({ usePresence: () => ({ getUserPresence: vi.fn(), isUserOnline: () => false }) }));
vi.mock('@/hooks/useIntersectionObserver', () => ({ useIntersectionObserver: () => [vi.fn(), false] }));
vi.mock('@/hooks/useMessages', async () => {
  const { useState } = await import('react');
  const noop = vi.fn();
  return { useMessages: () => {
    const [currentConversation, setCurrentConversation] = useState<string | null>('chat');
    return {
      conversations: [
        { id: 'chat', title: 'Sample conversation', is_group: true, participants: [], metadata: {}, unreadCount: state.unreadCounts[0] },
        { id: 'unread-chat', title: 'Unread conversation', is_group: true, participants: [], metadata: {}, unreadCount: state.unreadCounts[1] },
        { id: 'other-unread-chat', title: 'Other unread conversation', is_group: true, participants: [], metadata: {}, unreadCount: state.unreadCounts[2] },
      ],
      currentConversation, setCurrentConversation, messages: [], typingUsers: [], loading: false, error: null,
      sendMessage: state.send, startTyping: noop, stopTyping: noop, getOrCreateConversation: noop,
      fetchConversations: noop, markConversationAsRead: noop, markConversationAsUnread: state.unread, retryPendingMessages: noop, getPendingMessageCount: () => 0,
    };
  } };
});
vi.mock('@/lib/messaging/contactsService', () => ({
  fetchAppliedUniversityContacts: async () => [], fetchUniversityApplicants: async () => [],
  fetchSupportContacts: async () => [], fetchMessagingContacts: async () => [],
}));
vi.mock('./MessageInput', () => ({ MessageInput: ({ onSendMessage }: { onSendMessage: (payload: { content: string }) => void }) => <button onClick={() => onSendMessage({ content: 'Sample reply' })}>Send sample reply</button> }));
beforeEach(() => {
  state.send.mockClear(); state.unread.mockClear();
  state.unreadCounts = [0, 0, 0];
  Element.prototype.scrollTo = () => {};
  sessionStorage.clear();
});
const open = (url='/') => render(<MemoryRouter initialEntries={[url]}><MessagesDashboard /></MemoryRouter>);
describe('shared messaging role access', () => {
  it.each(['student', 'agent', 'staff', 'partner', 'admin'])('opens unread messages rather than the selected read chat for %s', (role) => {
    state.role = role;
    state.unreadCounts = [0, 2, 1];
    for (const mobile of [true, false]) {
      state.mobile = mobile;
      const view = open('/student/messages?conversation=chat');
      if (mobile) fireEvent.click(screen.getByRole('button', { name: 'Back to conversations' }));
      fireEvent.click(screen.getByRole('button', { name: 'Open unread messages (3 unread)' }));
      expect(screen.getByRole('heading', { name: 'Unread conversation', level: 2 })).toBeInTheDocument();
      fireEvent.click(screen.getByRole('button', { name: 'Send sample reply' }));
      expect(state.send).toHaveBeenLastCalledWith('unread-chat', { content: 'Sample reply' });
      if (mobile) fireEvent.click(screen.getByRole('button', { name: 'Back to conversations' }));
      expect(screen.getByRole('heading', { name: 'Other unread conversation', level: 3 })).toBeInTheDocument();
      view.unmount();
    }
  });
  it('hides the unread shortcut when no messages need reading', () => {
    state.mobile = false;
    open();
    expect(screen.queryByRole('button', { name: /Open unread messages/ })).not.toBeInTheDocument();
  });
  it.each(['student', 'agent', 'staff', 'partner', 'admin'])('keeps replies available to %s on phones and desktop', (role) => {
    state.role = role;
    for (const mobile of [true, false]) {
      state.mobile = mobile;
      const view = open();
      expect(screen.getByRole('heading', { name: 'Sample conversation', level: 2 })).toBeInTheDocument();
      fireEvent.click(screen.getByRole('button', { name: 'Send sample reply' }));
      expect(state.send).toHaveBeenLastCalledWith('chat', { content: 'Sample reply' });
      view.unmount();
    }
  });
  it('marks unread and stays in the inbox when opened from a notification link', async () => {
    state.role='student';state.mobile=true;
    open('/student/messages?conversation=chat');
    fireEvent.click(screen.getByRole('button',{name:'Back to conversations'}));
    fireEvent.click(screen.getByRole('button',{name:'Mark Sample conversation as unread'}));
    expect(state.unread).toHaveBeenCalledWith('chat');
    expect(screen.getByRole('textbox',{name:'Search messages'})).toBeInTheDocument();
    expect(screen.queryByRole('button',{name:'Send sample reply'})).not.toBeInTheDocument();
  });
  it('returns from the phone conversation to the searchable conversation list', () => {
    state.role = 'student'; state.mobile = true;
    open();
    fireEvent.click(screen.getByRole('button', { name: 'Back to conversations' }));
    expect(screen.queryByRole('button', { name: 'Send sample reply' })).not.toBeInTheDocument();
    expect(screen.getByPlaceholderText('Search messages...')).toBeInTheDocument();
  });
});