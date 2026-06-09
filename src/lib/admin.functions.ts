import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

export const adminLogin = createServerFn({ method: "POST" })
  .inputValidator(
    z.object({
      email: z.string().email().max(255),
      password: z.string().min(1).max(200),
    }),
  )
  .handler(async ({ data }) => {
    const { ADMIN_EMAIL, ADMIN_PASSWORD, adminToken } = await import(
      "./admin.server"
    );
    if (
      data.email.trim().toLowerCase() !== ADMIN_EMAIL.toLowerCase() ||
      data.password !== ADMIN_PASSWORD
    ) {
      throw new Error("Invalid email or password");
    }
    return { token: adminToken() };
  });

export const getContactMessages = createServerFn({ method: "POST" })
  .inputValidator(z.object({ token: z.string().min(1).max(256) }))
  .handler(async ({ data }) => {
    const { verifyAdminToken } = await import("./admin.server");
    if (!verifyAdminToken(data.token)) {
      throw new Error("Unauthorized");
    }
    const { supabaseAdmin } = await import(
      "@/integrations/supabase/client.server"
    );
    const { data: rows, error } = await supabaseAdmin
      .from("contact_messages")
      .select("id, name, email, description, created_at")
      .order("created_at", { ascending: false })
      .limit(500);
    if (error) throw new Error(error.message);
    return { messages: rows ?? [] };
  });
