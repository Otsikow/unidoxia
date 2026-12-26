import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { useStudentDocumentUpdates } from './useStudentDocumentUpdates';

const api = vi.hoisted(() => ({ channel: vi.fn(), remove: vi.fn(), listeners: [] as (() => void)[], status: undefined as undefined | ((status: string) => void) }));
vi.mock('@/integrations/supabase/client', () => ({ supabase: { channel: api.channel, removeChannel: api.remove } }));

beforeEach(() => {
  vi.useFakeTimers(); vi.clearAllMocks(); api.listeners = [];
  api.remove.mockResolvedValue('ok');
  api.channel.mockImplementation(() => {
    const channel = {
      on: vi.fn((_event, _filter, callback) => { api.listeners.push(callback); return channel; }),
      subscribe: vi.fn(callback => { api.status = callback; return channel; }),
    };
    return channel;
  });
});
afterEach(() => { vi.useRealTimers(); });
const flush = () => act(async () => { await vi.advanceTimersByTimeAsync(100); });

describe('live document review updates', () => {
  it('subscribes only to the current student and coalesces review events', async () => {
    const refresh = vi.fn();
    renderHook(() => useStudentDocumentUpdates('student', refresh));
    const channel = api.channel.mock.results[0].value;
    expect(channel.on.mock.calls.map(call => call[1])).toEqual([
      { event: 'UPDATE', schema: 'public', table: 'student_documents', filter: 'student_id=eq.student' },
      { event: 'INSERT', schema: 'public', table: 'student_documents', filter: 'student_id=eq.student' },
    ]);
    act(() => { api.listeners[0](); api.listeners[0](); api.listeners[1](); });
    await flush(); expect(refresh).toHaveBeenCalledTimes(1);
  });
  it('refreshes after joining and reconnecting to catch missed approvals', async () => {
    const refresh = vi.fn(); renderHook(() => useStudentDocumentUpdates('student', refresh));
    act(() => api.status?.('SUBSCRIBED')); await flush();
    act(() => api.status?.('SUBSCRIBED')); await flush();
    expect(refresh).toHaveBeenCalledTimes(2);
  });
  it('uses the latest callback without creating a second channel', async () => {
    const first = vi.fn(), latest = vi.fn();
    const view = renderHook(({ refresh }) => useStudentDocumentUpdates('student', refresh), { initialProps: { refresh: first } });
    view.rerender({ refresh: latest }); act(() => api.listeners[0]()); await flush();
    expect(first).not.toHaveBeenCalled(); expect(latest).toHaveBeenCalledOnce();
    expect(api.channel).toHaveBeenCalledOnce();
  });
  it('cleans up and ignores events for the previous student', async () => {
    const refresh = vi.fn();
    const view = renderHook(({ id }) => useStudentDocumentUpdates(id, refresh), { initialProps: { id: 'one' } });
    const old = api.listeners[0]; view.rerender({ id: 'two' });
    act(() => old()); await flush(); expect(refresh).not.toHaveBeenCalled();
    act(() => api.listeners[2]()); view.unmount(); await flush();
    expect(refresh).not.toHaveBeenCalled(); expect(api.remove).toHaveBeenCalledTimes(2);
  });
  it('rechecks on focus and when the connection returns', async () => {
    const refresh = vi.fn(); renderHook(() => useStudentDocumentUpdates('student', refresh));
    act(() => window.dispatchEvent(new Event('focus'))); await flush();
    act(() => window.dispatchEvent(new Event('online'))); await flush();
    expect(refresh).toHaveBeenCalledTimes(2);
  });
  it('falls back while realtime is unavailable and stops polling once subscribed', async () => {
    const refresh = vi.fn(); renderHook(() => useStudentDocumentUpdates('student', refresh));
    act(() => api.status?.('CHANNEL_ERROR'));
    await act(async () => { await vi.advanceTimersByTimeAsync(15_100); });
    expect(refresh).toHaveBeenCalledOnce();
    act(() => api.status?.('SUBSCRIBED')); await flush();
    await act(async () => { await vi.advanceTimersByTimeAsync(30_000); });
    expect(refresh).toHaveBeenCalledTimes(2);
  });
  it('does not subscribe before a student is loaded', () => {
    renderHook(() => useStudentDocumentUpdates(null, vi.fn()));
    expect(api.channel).not.toHaveBeenCalled();
  });
});