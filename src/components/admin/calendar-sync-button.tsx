"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { RefreshCw, CheckCircle2 } from "lucide-react";
import { syncAllOutlookAppointments } from "@/app/admin/(panel)/actions";

export function CalendarSyncButton() {
  const [loading, setLoading] = useState(false);
  const [resultMsg, setResultMsg] = useState<string | null>(null);
  const router = useRouter();

  async function handleSync() {
    setLoading(true);
    setResultMsg(null);
    try {
      const res = await syncAllOutlookAppointments();
      if (!res.success) {
        alert("Outlook Sync Error: " + (res.error || "Unknown error"));
      } else {
        const msg = res.syncedCount > 0 
          ? `Synced ${res.syncedCount} appointment${res.syncedCount > 1 ? "s" : ""} to Outlook!`
          : "All confirmed appointments are already synced to Outlook.";
        setResultMsg(msg);
        router.refresh();
        setTimeout(() => setResultMsg(null), 4000);
      }
    } catch (err: any) {
      alert("Error syncing to Outlook: " + err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex items-center gap-3">
      {resultMsg && (
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-md px-2.5 py-1 animate-fade-in">
          <CheckCircle2 className="w-3.5 h-3.5" />
          {resultMsg}
        </span>
      )}
      <button
        onClick={handleSync}
        disabled={loading}
        className="inline-flex items-center gap-2 rounded-md bg-white border border-slate-300 px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-sm hover:bg-slate-50 hover:text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 disabled:opacity-50 transition-colors cursor-pointer"
        title="Sync all unsynced confirmed appointments with Microsoft Outlook"
      >
        <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin text-brand-600" : "text-slate-500"}`} />
        {loading ? "Syncing with Outlook..." : "Sync to Outlook"}
      </button>
    </div>
  );
}
