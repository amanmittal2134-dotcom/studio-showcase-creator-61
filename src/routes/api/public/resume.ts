import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";

const BUCKET = "resumes";
const OBJECT_KEY = "current.pdf";
const DOWNLOAD_FILENAME = "Aman Resume.pdf";

export const Route = createFileRoute("/api/public/resume")({
  server: {
    handlers: {
      GET: async () => {
        const { supabaseAdmin } = await import(
          "@/integrations/supabase/client.server"
        );
        const { data, error } = await supabaseAdmin.storage
          .from(BUCKET)
          .download(OBJECT_KEY);
        if (error || !data) {
          // Fall back to the bundled resume asset shipped with the site
          // so the public download link never 404s when the admin has
          // not uploaded a custom copy.
          const bundled = (
            await import("@/assets/Aman Resume.pdf.asset.json")
          ).default;
          return new Response(null, {
            status: 302,
            headers: {
              location: `${bundled.url}?v=${bundled.asset_id}`,
              "cache-control": "public, max-age=300",
            },
          });
        }
        const buffer = await data.arrayBuffer();
        return new Response(buffer, {
          status: 200,
          headers: {
            "content-type": "application/pdf",
            "content-length": String(buffer.byteLength),
            "content-disposition": `attachment; filename="${DOWNLOAD_FILENAME}"`,
            "cache-control": "public, max-age=300",
          },
        });
      },
    },
  },
});
