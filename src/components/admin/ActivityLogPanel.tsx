/**
 * Admin activity feed panel.
 *
 * Fetches the in-memory activity log via `getAdminActivityLog` on mount and
 * on user-triggered refresh. Auth failures bubble up through
 * `onSessionExpired`, letting the parent surface the login screen without
 * this panel needing to know about routing.
 */
import { useCallback, useEffect, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { getAdminActivityLog } from "@/lib/admin.functions";
import type { AdminActivityEntry } from "@/lib/admin-activity.server";
import { describeError, devLog } from "@/lib/error-messages";
import { SectionErrorBoundary } from "@/components/SectionErrorBoundary";

export function ActivityLogPanel({
  onSessionExpired,
}: {
  onSessionExpired: () => void;
}) {
  const fetchActivity = useServerFn(getAdminActivityLog);
  const [activity, setActivity] = useState<AdminActivityEntry[] | null>(null);

  const loadActivity = useCallback(() => {
    fetchActivity()
      .then((res) => {
        if (!res.authenticated) {
          onSessionExpired();
          return;
        }
        setActivity(res.data.entries);
      })
      .catch((e: unknown) => {
        devLog("loadActivity failed", e);
        const { category } = describeError(e);
        if (category === "auth") onSessionExpired();
      });
  }, [fetchActivity, onSessionExpired]);

  useEffect(() => {
    loadActivity();
  }, [loadActivity]);

  return (
    <SectionErrorBoundary label="admin activity" onRetry={loadActivity}>
      <section className="mb-10 rounded-2xl border border-border bg-card p-6 shadow-sm">
        <div className="flex items-baseline justify-between gap-4 flex-wrap">
          <div>
            <h2 className="text-lg font-medium tracking-tight">Admin activity</h2>
            <p className="text-xs text-muted-foreground mt-1">
              Login, logout, and forbidden access attempts (saved permanently, most recent first).
            </p>
          </div>
          <button
            type="button"
            onClick={loadActivity}
            className="rounded-full border border-border px-3 py-1.5 text-xs hover:border-foreground/40 transition"
          >
            Refresh
          </button>
        </div>
        {!activity && (
          <p className="mt-5 text-sm text-muted-foreground">Loading activity…</p>
        )}
        {activity && activity.length === 0 && (
          <p className="mt-5 text-sm text-muted-foreground">No activity recorded yet.</p>
        )}
        {activity && activity.length > 0 && (
          <ul className="mt-5 max-h-96 overflow-y-auto divide-y divide-border pr-1 font-mono text-xs">
            {activity.map((a, i) => {
              const bad =
                a.event === "forbidden" ||
                a.event === "login_failed" ||
                a.event === "login_rate_limited" ||
                a.event === "session_expired" ||
                a.event === "session_missing";
              return (
                <li key={`${a.timestamp}-${i}`} className="py-2 flex items-start gap-3">
                  <time className="text-muted-foreground shrink-0 w-44">
                    {new Date(a.timestamp).toLocaleString()}
                  </time>
                  <span
                    className={`inline-block rounded px-1.5 py-0.5 shrink-0 uppercase tracking-wide ${
                      bad
                        ? "bg-destructive/10 text-destructive"
                        : "bg-foreground/5 text-foreground/80"
                    }`}
                  >
                    {a.event}
                  </span>
                  <span className="text-muted-foreground truncate">
                    ip={a.ip}
                    {a.path ? ` · ${a.path}` : ""}
                    {a.email ? ` · ${a.email}` : ""}
                    {a.detail ? ` · ${a.detail}` : ""}
                  </span>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </SectionErrorBoundary>
  );
}
