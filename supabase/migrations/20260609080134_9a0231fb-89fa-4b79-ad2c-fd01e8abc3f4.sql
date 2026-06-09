CREATE POLICY "No public read of contact messages"
ON public.contact_messages
AS RESTRICTIVE
FOR SELECT
TO anon, authenticated
USING (false);