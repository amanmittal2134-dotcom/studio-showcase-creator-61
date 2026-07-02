
-- Explicit RLS policies on storage.objects for the private 'resumes' bucket.
-- The bucket is accessed only via the service role (supabaseAdmin) from server
-- functions. Deny anon and authenticated roles for all operations so nothing
-- can list/read/write/delete objects through the Storage API. Service role
-- bypasses RLS and continues to work.

DROP POLICY IF EXISTS "resumes: deny anon select" ON storage.objects;
DROP POLICY IF EXISTS "resumes: deny anon insert" ON storage.objects;
DROP POLICY IF EXISTS "resumes: deny anon update" ON storage.objects;
DROP POLICY IF EXISTS "resumes: deny anon delete" ON storage.objects;
DROP POLICY IF EXISTS "resumes: deny authenticated select" ON storage.objects;
DROP POLICY IF EXISTS "resumes: deny authenticated insert" ON storage.objects;
DROP POLICY IF EXISTS "resumes: deny authenticated update" ON storage.objects;
DROP POLICY IF EXISTS "resumes: deny authenticated delete" ON storage.objects;

CREATE POLICY "resumes: deny anon select" ON storage.objects
  FOR SELECT TO anon USING (bucket_id <> 'resumes');
CREATE POLICY "resumes: deny anon insert" ON storage.objects
  FOR INSERT TO anon WITH CHECK (bucket_id <> 'resumes');
CREATE POLICY "resumes: deny anon update" ON storage.objects
  FOR UPDATE TO anon USING (bucket_id <> 'resumes') WITH CHECK (bucket_id <> 'resumes');
CREATE POLICY "resumes: deny anon delete" ON storage.objects
  FOR DELETE TO anon USING (bucket_id <> 'resumes');

CREATE POLICY "resumes: deny authenticated select" ON storage.objects
  FOR SELECT TO authenticated USING (bucket_id <> 'resumes');
CREATE POLICY "resumes: deny authenticated insert" ON storage.objects
  FOR INSERT TO authenticated WITH CHECK (bucket_id <> 'resumes');
CREATE POLICY "resumes: deny authenticated update" ON storage.objects
  FOR UPDATE TO authenticated USING (bucket_id <> 'resumes') WITH CHECK (bucket_id <> 'resumes');
CREATE POLICY "resumes: deny authenticated delete" ON storage.objects
  FOR DELETE TO authenticated USING (bucket_id <> 'resumes');
