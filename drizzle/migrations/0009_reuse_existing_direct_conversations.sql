CREATE OR REPLACE FUNCTION public.get_or_create_conversation(p_user_id uuid, p_other_user_id uuid, p_tenant_id uuid)
RETURNS uuid LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $$
DECLARE v_current_user uuid := auth.uid(); v_conversation_id uuid; v_user_tenant uuid;
BEGIN
IF v_current_user IS NULL THEN RAISE EXCEPTION 'Not authenticated'; END IF;
IF p_user_id IS DISTINCT FROM v_current_user THEN RAISE EXCEPTION 'Not permitted'; END IF;
SELECT tenant_id INTO v_user_tenant FROM public.profiles WHERE id=v_current_user;
IF v_user_tenant IS NULL OR v_user_tenant IS DISTINCT FROM p_tenant_id THEN RAISE EXCEPTION 'Tenant mismatch'; END IF;
PERFORM pg_advisory_xact_lock(hashtextextended(least(p_user_id::text,p_other_user_id::text)||':'||greatest(p_user_id::text,p_other_user_id::text),0));
SELECT c.id INTO v_conversation_id FROM public.conversations c
JOIN public.conversation_participants cp1 ON cp1.conversation_id=c.id AND cp1.user_id=p_user_id
JOIN public.conversation_participants cp2 ON cp2.conversation_id=c.id AND cp2.user_id=p_other_user_id
WHERE c.is_group=false ORDER BY c.last_message_at DESC NULLS LAST,c.created_at DESC,c.id LIMIT 1;
IF v_conversation_id IS NOT NULL THEN RETURN v_conversation_id; END IF;
INSERT INTO public.conversations(tenant_id,type,is_group,created_by) VALUES(p_tenant_id,'direct',false,p_user_id) RETURNING id INTO v_conversation_id;
INSERT INTO public.conversation_participants(conversation_id,user_id,role) VALUES(v_conversation_id,p_user_id,'member') ON CONFLICT DO NOTHING;
INSERT INTO public.conversation_participants(conversation_id,user_id,role) VALUES(v_conversation_id,p_other_user_id,'member') ON CONFLICT DO NOTHING;
RETURN v_conversation_id;
END;
$$;