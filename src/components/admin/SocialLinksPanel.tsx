/** Admin panel to add, edit, reorder and delete the social links shown on the site. */
import { useCallback, useEffect, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { toast } from "sonner";
import { ArrowDown, ArrowUp, Trash2, Plus, Save } from "lucide-react";
import { addSocialLink, deleteSocialLink, moveSocialLink, updateSocialLink } from "@/lib/admin.functions";
import { fetchSocialLinks, type SocialLink } from "@/lib/use-social-links";
import { describeError } from "@/lib/error-messages";

const PRESETS = ["LinkedIn", "Instagram", "Dribbble", "X / Twitter", "GitHub", "YouTube", "Medium", "Email"];
const input = "h-10 rounded-xl border border-border bg-background px-3 text-sm w-full focus:outline-none focus:ring-2 focus:ring-ring";

export function SocialLinksPanel({ onSessionExpired }: { onSessionExpired: () => void }) {
  const add = useServerFn(addSocialLink);
  const update = useServerFn(updateSocialLink);
  const remove = useServerFn(deleteSocialLink);
  const move = useServerFn(moveSocialLink);
  const [links, setLinks] = useState<SocialLink[]>([]);
  const [draft, setDraft] = useState({ label: "", handle: "", url: "" });

  const load = useCallback(() => fetchSocialLinks().then(setLinks).catch(() => {}), []);
  useEffect(() => { load(); }, [load]);

  const run = async (fn: () => Promise<unknown>, ok: string) => {
    try { await fn(); toast.success(ok); await load(); return true; }
    catch (e) {
      if (e instanceof Error && /unauthor/i.test(e.message)) onSessionExpired();
      const { title, description } = describeError(e);
      const msg = e instanceof Error ? e.message : "";
      toast.error(title, { description: msg && !/^\[|HTTPError/.test(msg) ? msg : description });
      return false;
    }
  };

  const reorder = (i: number, d: -1 | 1) => {
    const next = [...links];
    [next[i], next[i + d]] = [next[i + d], next[i]];
    setLinks(next);
    run(() => move({ data: { ids: next.map((l) => l.id) } }), "Order saved");
  };

  return (
    <div className="space-y-6">
      <form
        className="rounded-3xl border border-border bg-card p-5 grid gap-3 md:grid-cols-[1fr_1fr_2fr_auto]"
        onSubmit={async (e) => {
          e.preventDefault();
          if (await run(() => add({ data: draft }), "Link added")) setDraft({ label: "", handle: "", url: "" });
        }}
      >
        <input className={input} list="social-presets" placeholder="Name (e.g. Dribbble)" value={draft.label}
          onChange={(e) => setDraft({ ...draft, label: e.target.value })} required />
        <datalist id="social-presets">{PRESETS.map((p) => <option key={p} value={p} />)}</datalist>
        <input className={input} placeholder="Handle (optional)" value={draft.handle}
          onChange={(e) => setDraft({ ...draft, handle: e.target.value })} />
        <input className={input} placeholder="instagram.com/yourname" value={draft.url}
          onChange={(e) => setDraft({ ...draft, url: e.target.value })} required />
        <button className="h-10 inline-flex items-center justify-center gap-1.5 rounded-full bg-foreground text-background px-4 text-sm font-medium">
          <Plus className="w-4 h-4" /> Add
        </button>
      </form>

      <ul className="space-y-3">
        {links.length === 0 && <li className="text-sm text-muted-foreground">No links yet.</li>}
        {links.map((l, i) => (
          <LinkRow key={l.id} link={l} first={i === 0} last={i === links.length - 1}
            onUp={() => reorder(i, -1)} onDown={() => reorder(i, 1)}
            onSave={(v) => run(() => update({ data: { id: l.id, ...v } }), "Link updated")}
            onDelete={() => confirm(`Delete ${l.label}?`) && run(() => remove({ data: { id: l.id } }), "Link deleted")} />
        ))}
      </ul>
    </div>
  );
}

function LinkRow({ link, first, last, onUp, onDown, onSave, onDelete }: {
  link: SocialLink; first: boolean; last: boolean; onUp: () => void; onDown: () => void;
  onSave: (v: { label: string; handle: string; url: string }) => void; onDelete: () => void;
}) {
  const [v, setV] = useState({ label: link.label, handle: link.handle ?? "", url: link.url });
  const dirty = v.label !== link.label || v.handle !== (link.handle ?? "") || v.url !== link.url;
  return (
    <li className="rounded-2xl border border-border bg-card p-4 grid gap-3 md:grid-cols-[1fr_1fr_2fr_auto] items-center">
      <input className={input} aria-label="Name" value={v.label} onChange={(e) => setV({ ...v, label: e.target.value })} />
      <input className={input} aria-label="Handle" value={v.handle} onChange={(e) => setV({ ...v, handle: e.target.value })} />
      <input className={input} aria-label="URL" value={v.url} onChange={(e) => setV({ ...v, url: e.target.value })} />
      <div className="flex gap-1">
        <button type="button" aria-label="Move up" disabled={first} onClick={onUp} className="p-2 rounded-full hover:bg-muted disabled:opacity-30"><ArrowUp className="w-4 h-4" /></button>
        <button type="button" aria-label="Move down" disabled={last} onClick={onDown} className="p-2 rounded-full hover:bg-muted disabled:opacity-30"><ArrowDown className="w-4 h-4" /></button>
        <button type="button" aria-label="Save" disabled={!dirty} onClick={() => onSave(v)} className="p-2 rounded-full hover:bg-muted disabled:opacity-30"><Save className="w-4 h-4" /></button>
        <button type="button" aria-label="Delete" onClick={onDelete} className="p-2 rounded-full hover:bg-destructive/10 text-destructive"><Trash2 className="w-4 h-4" /></button>
      </div>
    </li>
  );
}
