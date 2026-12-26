import { useEffect, useRef } from 'react';
import { supabase } from '@/integrations/supabase/client';

/** Refresh authorised document queries; never infer review status from an event. */
export function useStudentDocumentUpdates(
  studentId: string | null | undefined,
  refresh: () => void | Promise<unknown>,
) {
  const latestRefresh = useRef(refresh);
  useEffect(() => { latestRefresh.current = refresh; }, [refresh]);

  useEffect(() => {
    if (!studentId) return;
    let active = true;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let fallback: ReturnType<typeof setInterval> | undefined;
    let channel: ReturnType<typeof supabase.channel> | undefined;
    const schedule = () => {
      if (!active) return;
      clearTimeout(timer);
      timer = setTimeout(() => {
        if (active) void Promise.resolve().then(() => latestRefresh.current()).catch(error => {
          console.warn('Document status refresh failed', error);
        });
      }, 100);
    };
    const onVisible = () => { if (document.visibilityState === 'visible') schedule(); };
    const startFallback = () => {
      if (!fallback) fallback = setInterval(onVisible, 15_000);
    };

    window.addEventListener('focus', schedule);
    window.addEventListener('online', schedule);
    document.addEventListener('visibilitychange', onVisible);
    try {
      channel = supabase.channel(`student-document-updates-${studentId}-${crypto.randomUUID()}`)
        .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'student_documents', filter: `student_id=eq.${studentId}` }, schedule)
        .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'student_documents', filter: `student_id=eq.${studentId}` }, schedule)
        .subscribe(status => {
          if (!active) return;
          if (status === 'SUBSCRIBED') {
            clearInterval(fallback);
            fallback = undefined;
            // Catch changes between the initial fetch and joining, and after reconnect.
            schedule();
          } else if (['CHANNEL_ERROR', 'TIMED_OUT', 'CLOSED'].includes(status)) {
            startFallback();
          }
        });
    } catch (error) {
      console.warn('Live document updates unavailable; checking periodically', error);
      startFallback();
    }
    return () => {
      active = false;
      clearTimeout(timer);
      clearInterval(fallback);
      window.removeEventListener('focus', schedule);
      window.removeEventListener('online', schedule);
      document.removeEventListener('visibilitychange', onVisible);
      if (channel) void supabase.removeChannel(channel).catch(error => {
        console.warn('Document update cleanup failed', error);
      });
    };
  }, [studentId]);
}