/**
 * /admin route, private dashboard.
 *
 * Bootstraps by calling `adminMe()` to detect an existing session cookie.
 * If unauthenticated, renders <LoginForm/>; otherwise renders the four
 * dashboard panels (resume upload, resume downloads, activity log, contact
 * messages). Each panel receives an `onSessionExpired` callback that drops
 * the local auth state so a mid-session token expiry bounces the user back
 * to the login form. `robots: noindex,nofollow` keeps the page out of search.
 */
import { useCallback, useEffect, useState } from "react";
import { createFileRoute, useRouter } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { toast } from "sonner";

import { adminLogin, adminLogout, adminMe } from "@/lib/admin.functions";
import { describeError, devLog } from "@/lib/error-messages";

import { LoginForm } from "@/components/admin/LoginForm";
import { ResumeUploadPanel } from "@/components/admin/ResumeUploadPanel";
import { ResumeDownloadsPanel } from "@/components/admin/ResumeDownloadsPanel";
import { ActivityLogPanel } from "@/components/admin/ActivityLogPanel";
import { ContactMessagesPanel } from "@/components/admin/ContactMessagesPanel";
import { CaseStudyStatsPanel } from "@/components/admin/CaseStudyStatsPanel";
import { SearchConsolePanel } from "@/components/admin/SearchConsolePanel";
import { SearchConsoleTools } from "@/components/admin/SearchConsoleTools";

function AdminErrorComponent({ error, reset }: import("@tanstack/react-router").ErrorComponentProps) {
  const router = useRouter();
  useEffect(() => {
    devLog("Admin route error", error);
  }, [error]);
  return (
    <main className="min-h-screen bg-background text-foreground flex items-center justify-center px-6 py-12">
      <div
        role="alert"
        className="w-full max-w-md rounded-3xl border border-destructive/40 bg-card p-8 shadow-sm text-center"
      >
        <h1 className="text-xl font-medium tracking-tight">Something went wrong</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          The admin page hit an unexpected error. You can try again, your session should still be
          valid.
        </p>
        <div className="mt-6 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => {
              reset();
              router.invalidate();
            }}
            className="rounded-full bg-foreground text-background px-4 py-2 text-sm font-medium hover:opacity-90 transition"
          >
            Try again
          </button>
          <a
            href="/"
            className="rounded-full border border-border px-4 py-2 text-sm hover:border-foreground/40 transition"
          >
            Go home
          </a>
        </div>
      </div>
    </main>
  );
}

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Admin, Contact Messages" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AdminPage,
  errorComponent: AdminErrorComponent,
  notFoundComponent: () => (
    <main className="min-h-screen bg-background text-foreground flex items-center justify-center">
      <p className="text-muted-foreground">Not found.</p>
    </main>
  ),
});

function AdminPage() {
  const login = useServerFn(adminLogin);
  const logout = useServerFn(adminLogout);
  const me = useServerFn(adminMe);

  const [authed, setAuthed] = useState<boolean | null>(null);
  const [messageCounts, setMessageCounts] = useState<{ total: number; unread: number } | null>(
    null,
  );

  const handleSessionExpired = useCallback(() => setAuthed(false), []);

  useEffect(() => {
    me()
      .then((res) => setAuthed(res.authenticated))
      .catch(() => setAuthed(false));
  }, [me]);

  const handleLogout = async () => {
    try {
      await logout();
      toast.success("Signed out");
    } catch (e: unknown) {
      devLog("logout failed", e);
      const { title, description } = describeError(e);
      toast.error(title, { description });
    } finally {
      // Always drop local session state, even a failed server logout
      // shouldn't leave the UI stuck in an authenticated view.
      setAuthed(false);
      setMessageCounts(null);
    }
  };

  if (authed === null) {
    return (
      <main className="min-h-screen bg-background text-foreground flex items-center justify-center">
        <p className="text-muted-foreground">Loading…</p>
      </main>
    );
  }

  if (!authed) {
    return (
      <LoginForm
        onLogin={async (email, password) => {
          await login({ data: { email, password } });
          setAuthed(true);
        }}
      />
    );
  }

  return (
    <main className="min-h-screen bg-background text-foreground px-6 py-12">
      <div className="mx-auto max-w-5xl">
        <header className="flex items-center justify-between mb-10">
          <div>
            <h1 className="text-3xl md:text-4xl font-medium tracking-tight">
              Contact messages
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              {messageCounts
                ? `${messageCounts.total} total · ${messageCounts.unread} unread`
                : "Loading…"}
            </p>
          </div>
          <button
            onClick={handleLogout}
            className="rounded-full border border-border px-4 py-2 text-sm hover:border-foreground/40 transition-colors"
          >
            Sign out
          </button>
        </header>

        <ResumeUploadPanel onSessionExpired={handleSessionExpired} />
        <ResumeDownloadsPanel onSessionExpired={handleSessionExpired} />
        <CaseStudyStatsPanel />
        <SearchConsolePanel />
        <SearchConsoleTools />
        <ActivityLogPanel onSessionExpired={handleSessionExpired} />
        <ContactMessagesPanel
          onSessionExpired={handleSessionExpired}
          onCountsChange={setMessageCounts}
        />
      </div>
    </main>
  );
}
