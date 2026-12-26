CREATE POLICY "Staff can view resource files" ON storage.objects FOR SELECT TO authenticated
  USING (bucket_id = 'resources' AND public.is_admin_or_staff(auth.uid()));
CREATE POLICY "Staff can upload resource files" ON storage.objects FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'resources' AND public.is_admin_or_staff(auth.uid()));
CREATE POLICY "Staff can update resource files" ON storage.objects FOR UPDATE TO authenticated
  USING (bucket_id = 'resources' AND public.is_admin_or_staff(auth.uid()))
  WITH CHECK (bucket_id = 'resources' AND public.is_admin_or_staff(auth.uid()));
CREATE POLICY "Staff can delete resource files" ON storage.objects FOR DELETE TO authenticated
  USING (bucket_id = 'resources' AND public.is_admin_or_staff(auth.uid()));

CREATE POLICY "Users can view their own chat uploads" ON storage.objects FOR SELECT TO authenticated
  USING (bucket_id = 'chat-uploads' AND (storage.foldername(name))[1] = (auth.uid())::text);
CREATE POLICY "Users can add their own chat uploads" ON storage.objects FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'chat-uploads' AND (storage.foldername(name))[1] = (auth.uid())::text);
CREATE POLICY "Users can delete their own chat uploads" ON storage.objects FOR DELETE TO authenticated
  USING (bucket_id = 'chat-uploads' AND (storage.foldername(name))[1] = (auth.uid())::text);

CREATE POLICY "Users can view their own profile photo files" ON storage.objects FOR SELECT TO authenticated
  USING (bucket_id = 'public' AND (storage.foldername(name))[1] = 'profile-photos' AND (storage.foldername(name))[2] = (auth.uid())::text);
CREATE POLICY "Users can upload their own profile photo" ON storage.objects FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'public' AND (storage.foldername(name))[1] = 'profile-photos' AND (storage.foldername(name))[2] = (auth.uid())::text);
CREATE POLICY "Users can delete their own profile photo" ON storage.objects FOR DELETE TO authenticated
  USING (bucket_id = 'public' AND (storage.foldername(name))[1] = 'profile-photos' AND (storage.foldername(name))[2] = (auth.uid())::text);

CREATE POLICY "Partners can upload files for their document requests" ON storage.objects FOR INSERT TO authenticated
  WITH CHECK (
    bucket_id = 'student-documents'
    AND (storage.foldername(name))[1] = 'document-requests'
    AND public.has_role(auth.uid(), 'partner'::public.app_role)
    AND EXISTS (SELECT 1 FROM public.document_requests dr WHERE (dr.id)::text = (storage.foldername(name))[2])
  );
CREATE POLICY "Partners can view files for their document requests" ON storage.objects FOR SELECT TO authenticated
  USING (
    bucket_id = 'student-documents'
    AND (storage.foldername(name))[1] = 'document-requests'
    AND public.has_role(auth.uid(), 'partner'::public.app_role)
    AND EXISTS (SELECT 1 FROM public.document_requests dr WHERE (dr.id)::text = (storage.foldername(name))[2])
  );