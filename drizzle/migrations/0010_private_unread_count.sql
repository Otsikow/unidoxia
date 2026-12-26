CREATE OR REPLACE FUNCTION public.get_unread_count(p_conversation_id uuid,p_user_id uuid)
RETURNS integer LANGUAGE sql STABLE SECURITY INVOKER SET search_path=public
AS $$
SELECT count(*)::integer FROM public.conversation_messages cm
JOIN public.conversation_participants cp ON cp.conversation_id=cm.conversation_id AND cp.user_id=(select auth.uid())
WHERE p_user_id=(select auth.uid()) AND cm.conversation_id=p_conversation_id AND cm.sender_id<>(select auth.uid()) AND cm.deleted_at IS NULL AND (cp.last_read_at IS NULL OR cm.created_at>cp.last_read_at);
$$;
REVOKE ALL ON FUNCTION public.get_unread_count(uuid,uuid) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.get_unread_count(uuid,uuid) TO authenticated,service_role;