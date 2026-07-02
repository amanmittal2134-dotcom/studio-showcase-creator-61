import { useCallback, useEffect, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Check, Copy, Trash2 } from "lucide-react";
import { toast } from "sonner";
import {
  deleteMessage,
  getContactMessages,
  markMessageRead,
} from "@/lib/admin.functions";
import { describeError, devLog } from "@/lib/error-messages";
import { SectionErrorBoundary } from "@/components/SectionErrorBoundary";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

type Message = {
  id: string;
  name: string;
  email: string;
  description: string;
  created_at: string;
  read_at: string | null;
};

export function ContactMessagesPanel({
  onSessionExpired,
  onCountsChange,
}: {
  onSessionExpired: () => void;
  onCountsChange?: (counts: { total: number; unread: number }) => void;
}) {
  const fetchMessages = useServerFn(getContactMessages);
  const markRead = useServerFn(markMessageRead);
  const removeMessage = useServerFn(deleteMessage);

  const [messages, setMessages] = useState<Message[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);

  const loadMessages = useCallback(() => {
    setLoading(true);
    setError(null);
    fetchMessages()
      .then((res) => {
        if (!res.authenticated) {
          onSessionExpired();
          return;
        }
        setMessages(res.data.messages as Message[]);
      })
      .catch((e: unknown) => {
        devLog("loadMessages failed", e);
        const { description, category } = describeError(e);
        setError(description);
        if (category === "auth") onSessionExpired();
      })
      .finally(() => setLoading(false));
  }, [fetchMessages, onSessionExpired]);

  useEffect(() => {
    loadMessages();
  }, [loadMessages]);

  useEffect(() => {
    if (!messages || !onCountsChange) return;
    onCountsChange({
      total: messages.length,
      unread: messages.filter((m) => !m.read_at).length,
    });
  }, [messages, onCountsChange]);

  const handleCopyEmail = async (id: string, email: string) => {
    try {
      await navigator.clipboard.writeText(email);
      setCopiedId(id);
      toast.success("Email copied to clipboard");
      setTimeout(() => setCopiedId((c) => (c === id ? null : c)), 1500);
    } catch {
      toast.error("Couldn't copy email");
    }
  };

  const handleMarkRead = async (id: string) => {
    const msg = messages?.find((m) => m.id === id);
    if (!msg || msg.read_at) return;
    const stamp = new Date().toISOString();
    setMessages((prev) =>
      prev ? prev.map((m) => (m.id === id ? { ...m, read_at: stamp } : m)) : prev,
    );
    try {
      await markRead({ data: { id } });
    } catch (e: unknown) {
      devLog("markRead failed", e);
      const { title, description, category } = describeError(e);
      toast.error(title, { description });
      setMessages((prev) =>
        prev ? prev.map((m) => (m.id === id ? { ...m, read_at: null } : m)) : prev,
      );
      if (category === "auth") onSessionExpired();
    }
  };

  const handleDelete = async (id: string) => {
    const snapshot = messages;
    setMessages((cur) => (cur ? cur.filter((m) => m.id !== id) : cur));
    try {
      await removeMessage({ data: { id } });
      toast.success("Message deleted");
    } catch (e: unknown) {
      devLog("deleteMessage failed", e);
      const { title, description, category } = describeError(e);
      toast.error(title, { description });
      setMessages(snapshot);
      if (category === "auth") onSessionExpired();
    }
  };

  return (
    <SectionErrorBoundary label="contact messages" onRetry={loadMessages}>
      {loading && <p className="text-muted-foreground">Loading messages…</p>}
      {error && <p className="text-destructive">{error}</p>}

      {messages && messages.length === 0 && (
        <div className="rounded-2xl border border-border p-10 text-center text-muted-foreground">
          No messages yet.
        </div>
      )}

      {messages && messages.length > 0 && (
        <ul className="space-y-4">
          {messages.map((m) => {
            const unread = !m.read_at;
            return (
              <li
                key={m.id}
                onClick={() => handleMarkRead(m.id)}
                className={`rounded-2xl border p-6 shadow-sm transition-colors cursor-pointer ${
                  unread
                    ? "border-foreground/30 bg-card ring-1 ring-foreground/10"
                    : "border-border bg-card/60"
                }`}
              >
                <div className="flex items-start justify-between gap-4 flex-wrap">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      {unread && (
                        <span
                          aria-label="Unread"
                          className="inline-block h-2.5 w-2.5 rounded-full bg-red-500 shrink-0"
                        />
                      )}
                      <div
                        className={`text-base ${
                          unread ? "font-bold" : "font-medium text-muted-foreground"
                        }`}
                      >
                        {m.name}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 mt-1">
                      <a
                        href={`mailto:${m.email}`}
                        onClick={(e) => e.stopPropagation()}
                        className={`text-sm hover:text-foreground ${
                          unread ? "text-foreground font-medium" : "text-muted-foreground"
                        }`}
                      >
                        {m.email}
                      </a>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleCopyEmail(m.id, m.email);
                        }}
                        aria-label="Copy email"
                        title="Copy email"
                        className="inline-flex items-center justify-center h-7 w-7 rounded-md border border-border text-muted-foreground hover:text-foreground hover:border-foreground/40 transition"
                      >
                        {copiedId === m.id ? (
                          <Check className="h-3.5 w-3.5" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" />
                        )}
                      </button>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <time className="text-xs text-muted-foreground">
                      {new Date(m.created_at).toLocaleString()}
                    </time>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setDeleteTargetId(m.id);
                      }}
                      aria-label="Delete message"
                      title="Delete message"
                      className="inline-flex items-center justify-center h-8 w-8 rounded-md border border-border text-muted-foreground hover:text-destructive hover:border-destructive/50 transition"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
                <p
                  className={`mt-4 whitespace-pre-wrap text-sm leading-relaxed ${
                    unread ? "text-foreground font-medium" : "text-muted-foreground"
                  }`}
                >
                  {m.description}
                </p>
              </li>
            );
          })}
        </ul>
      )}

      <AlertDialog
        open={deleteTargetId !== null}
        onOpenChange={(open) => !open && setDeleteTargetId(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this message?</AlertDialogTitle>
            <AlertDialogDescription>
              Do you really want to delete this message? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>No</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                if (deleteTargetId) handleDelete(deleteTargetId);
                setDeleteTargetId(null);
              }}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Yes, delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </SectionErrorBoundary>
  );
}
