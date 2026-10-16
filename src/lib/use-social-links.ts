/** Public social links, editable from the admin dashboard. Falls back to defaults until loaded. */
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

export type SocialLink = { id: string; label: string; handle: string | null; url: string };

export const DEFAULT_SOCIAL_LINKS: SocialLink[] = [
  { id: "li", label: "LinkedIn", handle: "aman-mittal", url: "https://www.linkedin.com/in/aman-mittal-30867a360/" },
  { id: "ig", label: "Instagram", handle: "@amanuxui", url: "https://www.instagram.com/amanuxui" },
];

export async function fetchSocialLinks(): Promise<SocialLink[]> {
  const { data, error } = await supabase
    .from("social_links")
    .select("id, label, handle, url")
    .order("sort_order", { ascending: true });
  if (error) throw error;
  return data ?? [];
}

export function useSocialLinks() {
  const [links, setLinks] = useState<SocialLink[]>(DEFAULT_SOCIAL_LINKS);
  useEffect(() => {
    fetchSocialLinks().then(setLinks).catch(() => {});
  }, []);
  return links;
}
