CREATE OR REPLACE FUNCTION public.messaging_inbox_summaries()
RETURNS TABLE(conversation_id uuid, last_message jsonb, unread_count bigint)
LANGUAGE sql STABLE SECURITY INVOKER SET search_path = public
AS $$
 SELECT cp.conversation_id,
 (SELECT to_jsonb(m) FROM public.conversation_messages m WHERE m.conversation_id=cp.conversation_id AND m.deleted_at IS NULL ORDER BY m.created_at DESC,m.id DESC LIMIT 1),
 (SELECT count(*) FROM public.conversation_messages m WHERE m.conversation_id=cp.conversation_id AND m.deleted_at IS NULL AND m.sender_id<>(select auth.uid()) AND (cp.last_read_at IS NULL OR m.created_at>cp.last_read_at))
 FROM public.conversation_participants cp WHERE cp.user_id=(select auth.uid());
$$;
REVOKE ALL ON FUNCTION public.messaging_inbox_summaries() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.messaging_inbox_summaries() TO authenticated,service_role;
CREATE OR REPLACE FUNCTION public.notify_conversation_message_recipients()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public
AS $$
DECLARE recipient record; sender_name text;
BEGIN
 SELECT coalesce(nullif(full_name,''),'New message') INTO sender_name FROM public.profiles WHERE id=NEW.sender_id;
 FOR recipient IN
 SELECT cp.user_id,p.tenant_id,p.role FROM public.conversation_participants cp JOIN public.profiles p ON p.id=cp.user_id WHERE cp.conversation_id=NEW.conversation_id AND cp.user_id<>NEW.sender_id
 LOOP
 INSERT INTO public.notifications(tenant_id,user_id,type,title,content,metadata,action_url)
 VALUES(recipient.tenant_id,recipient.user_id,'message',coalesce(sender_name,'New message')||' sent a message',left(coalesce(nullif(NEW.content,''),'Sent an attachment'),160),jsonb_build_object('message_id',NEW.id,'conversation_id',NEW.conversation_id,'sender_id',NEW.sender_id,'sender_name',sender_name,'preview',left(coalesce(nullif(NEW.content,''),'Sent an attachment'),160)),
 CASE WHEN recipient.role='admin' THEN '/admin/messages' WHEN recipient.role='student' THEN '/student/messages' WHEN recipient.role IN ('partner','school_rep') THEN '/university/messages' ELSE '/dashboard/messages' END || '?conversation=' || NEW.conversation_id::text);
 END LOOP;
 RETURN NEW;
END;
$$;
REVOKE ALL ON FUNCTION public.notify_conversation_message_recipients() FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.notify_conversation_message_recipients() TO service_role;
CREATE TRIGGER notify_conversation_message_recipients AFTER INSERT ON public.conversation_messages FOR EACH ROW EXECUTE FUNCTION public.notify_conversation_message_recipients();
DO $$ BEGIN IF NOT EXISTS (SELECT 1 FROM pg_publication_tables WHERE pubname='supabase_realtime' AND schemaname='public' AND tablename='notifications') THEN ALTER PUBLICATION supabase_realtime ADD TABLE public.notifications; END IF; END $$;
CREATE INDEX IF NOT EXISTS conversation_messages_inbox_activity_idx ON public.conversation_messages(conversation_id,created_at DESC,id DESC) WHERE deleted_at IS NULL;
CREATE INDEX IF NOT EXISTS notifications_user_unread_idx ON public.notifications(user_id,read);