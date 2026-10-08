DROP POLICY IF EXISTS "resumes: deny anon select" ON storage.objects;
DROP POLICY IF EXISTS "resumes: deny anon insert" ON storage.objects;
DROP POLICY IF EXISTS "resumes: deny anon update" ON storage.objects;
DROP POLICY IF EXISTS "resumes: deny anon delete" ON storage.objects;
DROP POLICY IF EXISTS "resumes: deny authenticated select" ON storage.objects;
DROP POLICY IF EXISTS "resumes: deny authenticated insert" ON storage.objects;
DROP POLICY IF EXISTS "resumes: deny authenticated update" ON storage.objects;
DROP POLICY IF EXISTS "resumes: deny authenticated delete" ON storage.objects;