import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { adminLogin, getContactMessages } from "@/lib/admin.functions";

const TOKEN_KEY = "uxaman_admin_token";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Admin — Contact Messages" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AdminPage,
});

type Message = {
  id: string;
  name: string;
  email: string;
  description: string;
  created_at: string;
};

function AdminPage() {
  const [token, setToken] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const login = useServerFn(adminLogin);
  const fetchMessages = useServerFn(getContactMessages);

  useEffect(() => {
    const t = typeof window !== "undefined" ? localStorage.getItem(TOKEN_KEY) : null;
    if (t) setToken(t);
  }, []);

  useEffect(() => {
    if (!token) return;
    setLoading(true);
    setError(null);
    fetchMessages({ data: { token } })
      .then((res) => setMessages(res.messages as Message[]))
      .catch((e: Error) => {
        setError(e.message);
        if (e.message.toLowerCase().includes("unauth")) {
          localStorage.removeItem(TOKEN_KEY);
          setToken(null);
        }
      })
      .finally(() => setLoading(false));
  }, [token, fetchMessages]);

  if (!token) {
    return (
      <LoginForm
        onLogin={async (email, password) => {
          const res = await login({ data: { email, password } });
          localStorage.setItem(TOKEN_KEY, res.token);
          setToken(res.token);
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
              {messages ? `${messages.length} total` : "Loading…"}
            </p>
          </div>
          <button
            onClick={() => {
              localStorage.removeItem(TOKEN_KEY);
              setToken(null);
              setMessages(null);
            }}
            className="rounded-full border border-border px-4 py-2 text-sm hover:border-foreground/40 transition-colors"
          >
            Sign out
          </button>
        </header>

        {loading && <p className="text-muted-foreground">Loading messages…</p>}
        {error && <p className="text-destructive">{error}</p>}

        {messages && messages.length === 0 && (
          <div className="rounded-2xl border border-border p-10 text-center text-muted-foreground">
            No messages yet.
          </div>
        )}

        {messages && messages.length > 0 && (
          <ul className="space-y-4">
            {messages.map((m) => (
              <li
                key={m.id}
                className="rounded-2xl border border-border bg-card p-6 shadow-sm"
              >
                <div className="flex items-start justify-between gap-4 flex-wrap">
                  <div>
                    <div className="text-base font-medium">{m.name}</div>
                    <a
                      href={`mailto:${m.email}`}
                      className="text-sm text-muted-foreground hover:text-foreground"
                    >
                      {m.email}
                    </a>
                  </div>
                  <time className="text-xs text-muted-foreground">
                    {new Date(m.created_at).toLocaleString()}
                  </time>
                </div>
                <p className="mt-4 whitespace-pre-wrap text-sm leading-relaxed">
                  {m.description}
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </main>
  );
}

function LoginForm({
  onLogin,
}: {
  onLogin: (email: string, password: string) => Promise<void>;
}) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  return (
    <main className="min-h-screen bg-background text-foreground flex items-center justify-center px-6 py-12">
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          setBusy(true);
          setError(null);
          try {
            await onLogin(email, password);
          } catch (err) {
            setError((err as Error).message);
          } finally {
            setBusy(false);
          }
        }}
        className="w-full max-w-sm rounded-3xl border border-border bg-card p-8 shadow-sm space-y-5"
      >
        <div>
          <h1 className="text-2xl font-medium tracking-tight">Admin sign in</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Restricted area.
          </p>
        </div>
        <div>
          <label className="text-xs uppercase tracking-widest text-muted-foreground">
            Email
          </label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-2 w-full rounded-xl border border-border bg-background px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-foreground/10"
          />
        </div>
        <div>
          <label className="text-xs uppercase tracking-widest text-muted-foreground">
            Password
          </label>
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-2 w-full rounded-xl border border-border bg-background px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-foreground/10"
          />
        </div>
        {error && <p className="text-sm text-destructive">{error}</p>}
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
