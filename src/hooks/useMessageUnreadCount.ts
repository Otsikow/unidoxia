import { useEffect } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from './useAuth';

export function useMessageUnreadCount() {
  const { user } = useAuth();
  const client = useQueryClient();
  const key = ['message-unread', user?.id];
  const query = useQuery({ queryKey: key, enabled: !!user?.id, queryFn: async () => {
    const { data, error } = await supabase.rpc('messaging_inbox_summaries');
    if (error) throw error;
    return (data ?? []).reduce((sum, row) => sum + Number(row.unread_count), 0);
  }});
  useEffect(() => {
    if (!user?.id) return;
    let timer: ReturnType<typeof setTimeout>;
    const refresh = () => { clearTimeout(timer); timer = setTimeout(() => { void client.invalidateQueries({ queryKey: ['message-unread', user.id] }); }, 100); };
    let channel: ReturnType<typeof supabase.channel> | null = null;
    try {
      channel = supabase.channel(`message-unread-${user.id}-${crypto.randomUUID()}`)
        .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'notifications', filter: `user_id=eq.${user.id}` }, refresh)
        .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'conversation_participants', filter: `user_id=eq.${user.id}` }, refresh)
        .subscribe(status => { if (status === 'SUBSCRIBED') refresh(); });
    } catch (error) {
      // Live updates are optional: the count still loads without them.
      console.warn('Unread message live updates are unavailable', error);
    }
    return () => { clearTimeout(timer); if (channel) void supabase.removeChannel(channel); };
  }, [user?.id, client]);
  return query.data ?? 0;
}
