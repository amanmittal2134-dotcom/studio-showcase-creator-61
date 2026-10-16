/**
 * Admin sign-in form.
 *
 * Purely presentational, the parent (`AdminPage`) owns the auth flow and
 * passes a submit handler via `onLogin`. Errors thrown from the handler are
 * caught here, sanitized through `describeError`, and shown inline; the
 * LaborIllusion checklist plays while `busy` is true.
 */
import { useState } from "react";
import { LaborIllusion, type LaborStep } from "@/components/portfolio/LaborIllusion";
import { describeError, devLog } from "@/lib/error-messages";

const LOGIN_STEPS: LaborStep[] = [
  { label: "Verifying credentials", ms: 700 },
  { label: "Checking permissions", ms: 650 },
  { label: "Loading dashboard", ms: 600 },
];

export function LoginForm({
  onLogin,
}: {
  onLogin: (email: string, password: string) => Promise<void>;
}) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  return (
    <main data-testid="admin-login" className="min-h-screen bg-background text-foreground flex items-center justify-center px-6 py-12">
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          setBusy(true);
          setError(null);
          try {
            await onLogin(email, password);
          } catch (err) {
            devLog("admin login failed", err);
            const { description } = describeError(err);
            setError(description);
          } finally {
            setBusy(false);
          }
        }}
        className="w-full max-w-sm rounded-3xl border border-border bg-card p-8 shadow-sm space-y-5"
      >
        <div>
          <h1 className="text-2xl font-medium tracking-tight">Admin sign in</h1>
          <p className="text-sm text-muted-foreground mt-1">Restricted area.</p>
        </div>
        <div>
          <label htmlFor="admin-email" className="text-xs uppercase tracking-widest text-muted-foreground">
            Email
          </label>
          <input
            id="admin-email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-2 w-full rounded-xl border border-border bg-background px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-foreground/10"
          />
        </div>
        <div>
          <label htmlFor="admin-password" className="text-xs uppercase tracking-widest text-muted-foreground">
            Password
          </label>
          <input
            id="admin-password"
            type="password"
            autoComplete="current-password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-2 w-full rounded-xl border border-border bg-background px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-foreground/10"
          />
        </div>
        {error && <p className="text-sm text-destructive">{error}</p>}
        {busy && <LaborIllusion steps={LOGIN_STEPS} active={busy} />}
        <button
          type="submit"
          disabled={busy}
          className="w-full rounded-full bg-foreground text-background py-3 text-sm font-medium hover:opacity-90 transition disabled:opacity-50"
        >
          {busy ? "Signing in…" : "Sign in"}
        </button>
      </form>
    </main>
  );
}
