/**
 * /admin route, private dashboard.
 *
 * Bootstraps by calling `adminMe()` to detect an existing session cookie.
 * If unauthenticated, renders <LoginForm/>; otherwise renders the four
 * dashboard as a sidebar with sections (messages, Search Console, case
 * studies, resume, activity) selected via the `?tab=` search param. Each panel receives an `onSessionExpired` callback that drops
 * the local auth state so a mid-session token expiry bounces the user back
 * to the login form. `robots: noindex,nofollow` keeps the page out of search.
 */
import { useCallback, useEffect, useState } from "react";
import { z } from "zod";
import { Inbox, Search, BarChart3, FileText, History, LogOut, Link2, LineChart, Shield, type LucideIcon } from "lucide-react";
import { IpProtectionPanel } from "@/components/admin/IpProtectionPanel";
import { SiteAnalyticsPanel } from "@/components/admin/SiteAnalyticsPanel";
import { createFileRoute, useNavigate, useRouter } from "@tanstack/react-router";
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
import { SocialLinksPanel } from "@/components/admin/SocialLinksPanel";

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

const TAB_IDS = ["messages", "analytics", "search", "case-studies", "resume", "links", "activity", "ip-protection"] as const;
type TabId = (typeof TAB_IDS)[number];
const TABS: Array<{ id: TabId; label: string; icon: LucideIcon; blurb: string }> = [
  { id: "messages", label: "Messages", icon: Inbox, blurb: "Enquiries from your contact form." },
  { id: "analytics", label: "Analytics", icon: LineChart, blurb: "Visits, sources, pages, countries and devices." },
  { id: "search", label: "Search Console", icon: Search, blurb: "Google search performance, indexing and sitemap." },
  { id: "case-studies", label: "Case studies", icon: BarChart3, blurb: "Views and likes per case study." },
  { id: "resume", label: "Resume", icon: FileText, blurb: "Upload your resume and see who downloaded it." },
  { id: "links", label: "Social links", icon: Link2, blurb: "Add or edit the social links shown on your site." },
  { id: "activity", label: "Activity", icon: History, blurb: "Sign-ins and admin actions." },
  { id: "ip-protection", label: "IP protection", icon: Shield, blurb: "AI crawler sightings and blocked IP addresses." },
];

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Admin dashboard, Aman Mittal" },
      { name: "description", content: "Private dashboard for Aman Mittal’s portfolio, analytics, messages and IP protection." },
      { property: "og:title", content: "Admin dashboard, Aman Mittal" },
      { property: "og:description", content: "Private portfolio management and visitor protection for Aman Mittal." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  validateSearch: (s: Record<string, unknown>) =>
    z.object({ tab: z.enum(TAB_IDS).catch("messages").default("messages") }).parse(s),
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

  const { tab } = Route.useSearch();
  const navigate = useNavigate({ from: "/admin" });
  const active = TABS.find((t) => t.id === tab) ?? TABS[0];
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

  const show = (id: TabId) => (tab === id ? "" : "hidden");

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-7xl md:grid md:grid-cols-[220px_1fr] md:gap-10 px-4 md:px-8 py-6 md:py-10">
        <aside className="md:sticky md:top-10 md:self-start mb-6 md:mb-0">
          <div className="flex items-center justify-between md:block mb-4 md:mb-8">
            <div>
              <p className="text-xs uppercase tracking-widest text-muted-foreground">Admin</p>
              <p className="text-lg font-medium tracking-tight">uxaman.space</p>
            </div>
            <button
              onClick={handleLogout}
              className="md:hidden inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-sm"
            >
              <LogOut className="w-3.5 h-3.5" aria-hidden="true" /> Sign out
            </button>
          </div>
          <nav aria-label="Dashboard sections" className="flex md:flex-col gap-1 overflow-x-auto -mx-4 px-4 md:mx-0 md:px-0">
            {TABS.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                aria-current={tab === id ? "page" : undefined}
                onClick={() => navigate({ search: { tab: id } })}
                className={`shrink-0 inline-flex items-center gap-2.5 rounded-full md:rounded-xl px-3.5 h-9 md:h-10 text-sm transition-colors ${
                  tab === id
                    ? "bg-foreground text-background"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
              >
                <Icon className="w-4 h-4" aria-hidden="true" />
                <span>{label}</span>
                {id === "messages" && messageCounts && messageCounts.unread > 0 && (
                  <span className="ml-auto rounded-full bg-accent text-accent-foreground px-1.5 text-xs tabular-nums">
                    {messageCounts.unread}
                  </span>
                )}
              </button>
            ))}
          </nav>
          <button
            onClick={handleLogout}
            className="hidden md:inline-flex mt-8 items-center gap-2 px-3.5 text-sm text-muted-foreground hover:text-foreground"
          >
            <LogOut className="w-4 h-4" aria-hidden="true" /> Sign out
          </button>
        </aside>

        <div className="min-w-0">
          <header className="mb-8">
            <h1 className="text-3xl md:text-4xl font-medium tracking-tight">{active.label}</h1>
            <p className="text-sm text-muted-foreground mt-1">
              {tab === "messages" && messageCounts
                ? `${messageCounts.total} total · ${messageCounts.unread} unread`
                : active.blurb}
            </p>
          </header>

          {/* Panels stay mounted so their state and live counts survive tab switches. */}
          <div className={show("messages")}>
            <ContactMessagesPanel onSessionExpired={handleSessionExpired} onCountsChange={setMessageCounts} />
          </div>
          <div className={show("analytics")}>
            <SiteAnalyticsPanel onSessionExpired={handleSessionExpired} />
          </div>
          <div className={show("search")}>
            <SearchConsolePanel />
            <SearchConsoleTools />
          </div>
          <div className={show("case-studies")}>
            <CaseStudyStatsPanel />
          </div>
          <div className={show("resume")}>
            <ResumeUploadPanel onSessionExpired={handleSessionExpired} />
            <ResumeDownloadsPanel onSessionExpired={handleSessionExpired} />
          </div>
          <div className={show("links")}>
            <SocialLinksPanel onSessionExpired={handleSessionExpired} />
          </div>
          <div className={show("activity")}>
            <ActivityLogPanel onSessionExpired={handleSessionExpired} />
          </div>
          {tab === "ip-protection" && <IpProtectionPanel onSessionExpired={handleSessionExpired} />}
        </div>
      </div>
    </main>
  );
}
