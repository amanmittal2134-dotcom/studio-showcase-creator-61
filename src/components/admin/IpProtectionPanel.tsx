import { useCallback, useEffect, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Ban, RefreshCw, ShieldCheck, Unlock } from "lucide-react";
import { toast } from "sonner";
import { getIpProtection, setIpBlock } from "@/lib/ip-protection.functions";
import { normalizeIp } from "@/lib/ip-protection";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AlertDialog, AlertDialogContent, AlertDialogHeader, AlertDialogTitle, AlertDialogDescription, AlertDialogFooter, AlertDialogCancel } from "@/components/ui/alert-dialog";

type ProtectionData = Awaited<ReturnType<typeof getIpProtection>>["data"];

export function IpProtectionPanel({ onSessionExpired }: { onSessionExpired: () => void }) {
  const fetchProtection = useServerFn(getIpProtection);
  const updateBlock = useServerFn(setIpBlock);
  const [data, setData] = useState<ProtectionData | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [busy, setBusy] = useState(false);
  const [ip, setIp] = useState("");
  const [reason, setReason] = useState("");
  const [pending, setPending] = useState<{ ip: string; reason: string } | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const result = await fetchProtection();
      if (!result.authenticated) { onSessionExpired(); return; }
      setData(result.data);
    } catch { setError("IP protection could not be loaded. Please try again."); }
    finally { setLoading(false); }
  }, [fetchProtection, onSessionExpired]);

  useEffect(() => { void load(); }, [load]);

  const change = async (target: string, blocked: boolean, blockReason = "") => {
    setBusy(true);
    try {
      await updateBlock({ data: { ip: target, blocked, reason: blockReason } });
      toast.success(blocked ? "IP blocked" : "IP unblocked");
      setPending(null);
      if (blocked) { setIp(""); setReason(""); }
      await load();
    } catch (e) {
      if (e instanceof Error && e.message.includes("Unauthorized")) onSessionExpired();
      else toast.error("Could not update IP protection", { description: e instanceof Error && e.message.includes("current IP") ? "You cannot block your current IP address." : "Please try again." });
    } finally { setBusy(false); }
  };

  const prepareBlock = (target: string, blockReason: string) => {
    const normalized = normalizeIp(target.trim());
    if (!normalized) { toast.error("Enter a valid IPv4 or IPv6 address"); return; }
    if (normalized === data?.currentIp) { toast.error("You cannot block your current IP address"); return; }
    if (data?.blocked.some((row) => row.ip === normalized)) { toast.info("This IP is already blocked"); return; }
    setPending({ ip: normalized, reason: blockReason });
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-5">
        <div className="flex items-center gap-2 text-sm text-muted-foreground"><ShieldCheck className="size-4" aria-hidden="true" />{data ? `${data.blocked.length} blocked IPs · ${data.sightings.length} recent crawler addresses` : "IP protection"}</div>
        <Button variant="outline" size="sm" onClick={() => void load()} disabled={loading || busy}><RefreshCw className={loading ? "animate-spin motion-reduce:animate-none" : ""} />Refresh</Button>
      </div>
      {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
      {!data && loading && <p role="status" className="text-sm text-muted-foreground">Loading IP protection…</p>}
      {data && <>
        <section>
          <h2 className="text-lg font-medium">Block an IP</h2>
          {data.currentIp && <p className="mt-1 text-xs text-muted-foreground">Your current IP: <span className="font-mono break-all">{data.currentIp}</span></p>}
          <form className="mt-4 grid gap-3 sm:grid-cols-[1fr_1fr_auto] sm:items-end" onSubmit={(e) => { e.preventDefault(); prepareBlock(ip, reason); }}>
            <label className="grid gap-2 text-sm">IP address<Input value={ip} onChange={(e) => setIp(e.target.value)} placeholder="IPv4 or IPv6" maxLength={50} required disabled={busy} /></label>
            <label className="grid gap-2 text-sm">Reason (optional)<Input value={reason} onChange={(e) => setReason(e.target.value)} maxLength={200} disabled={busy} /></label>
            <Button type="submit" variant="destructive" disabled={busy}><Ban />Block IP</Button>
          </form>
        </section>
        <section>
          <h2 className="text-lg font-medium">AI crawler sightings</h2>
          <p className="mt-1 text-xs text-muted-foreground">Declared crawler identities only, not proof of human AI use. Last 30 days; latest 100 addresses.</p>
          {data.sightings.length === 0 ? <p className="mt-5 py-6 border-y border-border text-sm text-muted-foreground">No AI crawlers recorded yet.</p> : <ul className="mt-4 divide-y divide-border border-y border-border">
            {data.sightings.map((row) => {
              const blocked = data.blocked.some((entry) => entry.ip === row.ip);
              return <li key={`${row.ip}-${row.bot}`} className="flex flex-wrap items-center justify-between gap-3 py-4">
                <div className="min-w-0 flex-1"><p className="text-sm font-medium">{row.bot} <span className="font-normal text-muted-foreground">· {row.requests} requests</span></p><p className="mt-1 break-all font-mono text-xs">{row.ip}</p><p className="mt-1 break-all text-xs text-muted-foreground">{row.path} · {new Date(row.last_seen).toLocaleString()}</p><details className="mt-2 text-xs text-muted-foreground"><summary className="cursor-pointer">User agent</summary><p className="mt-2 break-all">{row.user_agent}</p></details></div>
                <Button variant={blocked ? "outline" : "destructive"} size="sm" disabled={busy || (!blocked && row.ip === data.currentIp)} onClick={() => blocked ? void change(row.ip, false) : prepareBlock(row.ip, `AI crawler: ${row.bot}`)}>{blocked ? <Unlock /> : <Ban />}{blocked ? "Unblock" : "Block IP"}</Button>
              </li>;
            })}
          </ul>}
        </section>
        <section>
          <h2 className="text-lg font-medium">Blocked IPs</h2>
          {data.blocked.length === 0 ? <p className="mt-4 text-sm text-muted-foreground">No IPs blocked.</p> : <ul className="mt-4 divide-y divide-border border-y border-border">
            {data.blocked.map((row) => <li key={row.ip} className="flex items-center justify-between gap-4 py-4"><div className="min-w-0"><p className="break-all font-mono text-sm">{row.ip}</p><p className="mt-1 break-words text-xs text-muted-foreground">{row.reason || "No reason provided"} · {new Date(row.created_at).toLocaleDateString()}</p></div><Button variant="outline" size="sm" onClick={() => void change(row.ip, false)} disabled={busy}><Unlock />Unblock</Button></li>)}
          </ul>}
        </section>
      </>}
      <AlertDialog open={pending !== null} onOpenChange={(open) => { if (!open && !busy) setPending(null); }}>
        <AlertDialogContent>
          <AlertDialogHeader><AlertDialogTitle>Block this IP address?</AlertDialogTitle><AlertDialogDescription><span className="font-mono break-all">{pending?.ip}</span><br />Everyone sharing this address will be denied access to site pages and forms. You can unblock it later. Previously downloaded files and externally hosted images cannot be recalled.</AlertDialogDescription></AlertDialogHeader>
          <AlertDialogFooter><AlertDialogCancel disabled={busy}>Cancel</AlertDialogCancel><Button variant="destructive" disabled={busy} onClick={() => { if (pending) void change(pending.ip, true, pending.reason); }}><Ban />{busy ? "Blocking…" : "Confirm block"}</Button></AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}