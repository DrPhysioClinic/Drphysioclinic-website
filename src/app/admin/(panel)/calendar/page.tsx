import { getOutlookCalendarView } from "@/lib/graph";
import { format, addDays } from "date-fns";
import { IconVideo, IconPhone, IconCalendarEvent, IconCheck, IconClock, IconAlertCircle } from "@tabler/icons-react";
import { createServerSupabase } from "@/lib/supabase/server";
import { parseTimeString } from "@/lib/utils";
import { CalendarSyncButton } from "@/components/admin/calendar-sync-button";
import Link from "next/link";

export const dynamic = "force-dynamic";

interface UnifiedEvent {
  id: string;
  apptId?: string;
  subject: string;
  startTime: string;
  endTime: string;
  isZoom: boolean;
  zoomUrl?: string | null;
  zoomStartUrl?: string | null;
  patientName?: string;
  phone?: string | null;
  email?: string | null;
  status?: string;
  isSyncedToOutlook: boolean;
  notes?: string | null;
}

export default async function CalendarPage() {
  // IST offset is UTC+5:30 (330 minutes)
  const now = new Date();
  const istNow = new Date(now.getTime() + 330 * 60 * 1000);
  const istYear = istNow.getUTCFullYear();
  const istMonth = istNow.getUTCMonth();
  const istDate = istNow.getUTCDate();

  // Start of today in IST: 00:00:00 -> convert to UTC
  const startOfDayUtc = new Date(Date.UTC(istYear, istMonth, istDate, 0, 0, 0) - 330 * 60 * 1000);
  // End of 7 days in IST: 23:59:59 -> convert to UTC
  const endOfRangeUtc = new Date(Date.UTC(istYear, istMonth, istDate + 6, 23, 59, 59, 999) - 330 * 60 * 1000);

  const startIso = startOfDayUtc.toISOString();
  const endIso = endOfRangeUtc.toISOString();

  let graphEvents: any[] = [];
  let graphError: string | null = null;

  try {
    graphEvents = await getOutlookCalendarView(startIso, endIso);
  } catch (err: any) {
    graphError = err.message;
  }

  // Also query Supabase appointments for the 7-day range
  const supabase = await createServerSupabase();
  const startStr = format(new Date(Date.UTC(istYear, istMonth, istDate)), "yyyy-MM-dd");
  const endStr = format(new Date(Date.UTC(istYear, istMonth, istDate + 6)), "yyyy-MM-dd");

  const { data: dbAppointments } = await supabase
    .from("appointments")
    .select(
      "id, patient_name, phone, email, preferred_date, preferred_time, consultation_type, status, outlook_event_id, zoom_join_url, zoom_start_url, notes"
    )
    .gte("preferred_date", startStr)
    .lte("preferred_date", endStr)
    .neq("status", "cancelled");

  const appointmentsList = dbAppointments || [];

  // Group unified events by date string (YYYY-MM-DD)
  const groupedEvents: Record<string, UnifiedEvent[]> = {};

  // Track matched Supabase appointment IDs to prevent duplicates
  const matchedApptIds = new Set<string>();

  // 1. Process Microsoft Graph events
  if (Array.isArray(graphEvents)) {
    graphEvents.forEach((evt) => {
      const dateKey = evt.start?.dateTime?.split("T")[0];
      if (!dateKey) return;

      const startTime = evt.start?.dateTime?.split("T")[1]?.slice(0, 5) || "10:00";
      const endTime = evt.end?.dateTime?.split("T")[1]?.slice(0, 5) || "10:30";
      const isZoom = evt.location?.displayName?.toLowerCase().includes("zoom") || false;

      let zoomUrl = null;
      if (isZoom && evt.body?.content) {
        const match = evt.body.content.match(/href="([^"]+)"/);
        if (match) zoomUrl = match[1];
      }

      // Find matching Supabase appointment if linked
      const matchingAppt = appointmentsList.find((a) => a.outlook_event_id === evt.id);
      if (matchingAppt) {
        matchedApptIds.add(matchingAppt.id);
      }

      const item: UnifiedEvent = {
        id: evt.id,
        apptId: matchingAppt?.id,
        subject: evt.subject || "Appointment",
        startTime,
        endTime,
        isZoom: isZoom || matchingAppt?.consultation_type === "online",
        zoomUrl: zoomUrl || matchingAppt?.zoom_join_url,
        zoomStartUrl: matchingAppt?.zoom_start_url,
        patientName: matchingAppt?.patient_name,
        phone: matchingAppt?.phone,
        email: matchingAppt?.email,
        status: matchingAppt?.status || "confirmed",
        isSyncedToOutlook: true,
        notes: matchingAppt?.notes,
      };

      if (!groupedEvents[dateKey]) groupedEvents[dateKey] = [];
      groupedEvents[dateKey].push(item);
    });
  }

  // 2. Process Supabase appointments that are NOT yet in Outlook (e.g. pending confirmation, or un-synced)
  appointmentsList.forEach((appt) => {
    if (matchedApptIds.has(appt.id)) return;
    if (!appt.preferred_date) return;

    const dateKey = appt.preferred_date;
    const { hours, minutes } = parseTimeString(appt.preferred_time);
    const startH = String(hours).padStart(2, "0");
    const startM = String(minutes).padStart(2, "0");
    const startTime = `${startH}:${startM}`;

    // End time 30 mins later
    const endTotalMins = hours * 60 + minutes + 30;
    const endH = String(Math.floor(endTotalMins / 60) % 24).padStart(2, "0");
    const endM = String(endTotalMins % 60).padStart(2, "0");
    const endTime = `${endH}:${endM}`;

    const isZoom = appt.consultation_type === "online";

    const item: UnifiedEvent = {
      id: appt.id,
      apptId: appt.id,
      subject: `Consultation: ${appt.patient_name}`,
      startTime,
      endTime,
      isZoom,
      zoomUrl: appt.zoom_join_url,
      zoomStartUrl: appt.zoom_start_url,
      patientName: appt.patient_name,
      phone: appt.phone,
      email: appt.email,
      status: appt.status || "new",
      isSyncedToOutlook: false,
      notes: appt.notes,
    };

    if (!groupedEvents[dateKey]) groupedEvents[dateKey] = [];
    groupedEvents[dateKey].push(item);
  });

  // Sort events by startTime for each day
  Object.keys(groupedEvents).forEach((dateKey) => {
    groupedEvents[dateKey].sort((a, b) => a.startTime.localeCompare(b.startTime));
  });

  // Create an array of 7 days starting from today in IST
  const todayDateObj = new Date(Date.UTC(istYear, istMonth, istDate));
  const todayStr = format(todayDateObj, "yyyy-MM-dd");

  const days = Array.from({ length: 7 }).map((_, i) => {
    const d = addDays(todayDateObj, i);
    const dateStr = format(d, "yyyy-MM-dd");
    return {
      date: d,
      dateStr,
      events: groupedEvents[dateStr] || [],
    };
  });

  const targetEmail = process.env.MS_GRAPH_TARGET_USER || "dr.jeetendra@drphysioclinic.com";

  return (
    <div className="mx-auto max-w-4xl p-6">
      {/* Top Header & Outlook Connection Bar */}
      <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold text-slate-900">Outlook Calendar</h1>
            <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-semibold text-blue-700 ring-1 ring-inset ring-blue-700/10">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-600 animate-pulse"></span>
              Live Sync
            </span>
          </div>
          <p className="text-slate-500 text-sm mt-1">
            7-Day Agenda View for Dr. Jeetendra • Connected to <strong className="text-slate-700">{targetEmail}</strong>
          </p>
        </div>

        <CalendarSyncButton />
      </div>

      {/* Graph Error Alert (Non-blocking) */}
      {graphError && (
        <div className="mb-6 rounded-lg bg-amber-50 border border-amber-200 p-4 text-amber-800 flex items-start gap-3">
          <IconAlertCircle className="w-5 h-5 shrink-0 text-amber-600 mt-0.5" />
          <div className="text-sm">
            <p className="font-semibold">Microsoft Graph Connection Alert</p>
            <p className="mt-0.5 text-amber-700">{graphError}</p>
            <p className="mt-1 text-xs text-amber-600">Showing appointments from clinic database below.</p>
          </div>
        </div>
      )}

      {/* 7-Day Agenda List */}
      <div className="space-y-8">
        {days.map((day) => (
          <div key={day.dateStr} className="relative pl-6 border-l-2 border-slate-200">
            <div className={`absolute -left-2 top-0 h-4 w-4 rounded-full border-4 border-white ${day.events.length > 0 ? "bg-brand-600" : "bg-slate-300"}`}></div>
            
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
                {format(day.date, "EEEE, MMMM d")}
                {day.dateStr === todayStr && (
                  <span className="text-xs bg-brand-100 text-brand-700 px-2 py-0.5 rounded-full uppercase tracking-wider font-bold">
                    Today
                  </span>
                )}
              </h2>
              {day.events.length > 0 && (
                <span className="text-xs font-medium text-slate-500">
                  {day.events.length} appointment{day.events.length > 1 ? "s" : ""}
                </span>
              )}
            </div>

            {day.events.length === 0 ? (
              <div className="mt-4 p-4 rounded-lg bg-slate-50 border border-dashed border-slate-200 text-slate-400 text-sm">
                No appointments scheduled.
              </div>
            ) : (
              <div className="mt-4 space-y-3">
                {day.events.map((evt) => {
                  return (
                    <div
                      key={evt.id}
                      className="p-4 rounded-lg border border-slate-200 bg-white shadow-sm flex flex-col sm:flex-row sm:items-center gap-4 transition-all hover:border-brand-300 hover:shadow-md"
                    >
                      {/* Time Block */}
                      <div className="flex-shrink-0 w-28 border-r border-slate-100 pr-4">
                        <p className="text-brand-600 font-bold text-lg">{evt.startTime}</p>
                        <p className="text-slate-400 text-xs mt-0.5">to {evt.endTime}</p>
                      </div>

                      {/* Info Block */}
                      <div className="flex-grow min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="font-semibold text-slate-900 truncate">{evt.subject}</p>
                          
                          {/* Sync / Status Badges */}
                          {evt.isSyncedToOutlook ? (
                            <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-2 py-0.5 text-xs font-medium text-blue-700 ring-1 ring-inset ring-blue-700/10">
                              <IconCheck className="w-3 h-3" /> Outlook Synced
                            </span>
                          ) : evt.status === "confirmed" ? (
                            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-700 ring-1 ring-inset ring-emerald-700/10">
                              Confirmed (Unsynced)
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2 py-0.5 text-xs font-medium text-amber-700 ring-1 ring-inset ring-amber-700/10">
                              <IconClock className="w-3 h-3" /> Pending Confirmation
                            </span>
                          )}

                          <span
                            className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${
                              evt.isZoom
                                ? "bg-purple-50 text-purple-700 ring-1 ring-inset ring-purple-700/10"
                                : "bg-slate-100 text-slate-700 ring-1 ring-inset ring-slate-500/10"
                            }`}
                          >
                            {evt.isZoom ? "Online Video" : "In Clinic"}
                          </span>
                        </div>

                        {/* Additional Details */}
                        <div className="flex flex-wrap items-center gap-4 mt-2 text-xs text-slate-500">
                          {evt.phone && (
                            <a
                              href={`tel:${evt.phone}`}
                              className="inline-flex items-center gap-1 text-slate-600 hover:text-brand-600 transition-colors font-medium"
                            >
                              <IconPhone className="w-3.5 h-3.5 text-slate-400" />
                              {evt.phone}
                            </a>
                          )}
                          {evt.apptId && (
                            <Link
                              href={`/admin/appointments`}
                              className="inline-flex items-center gap-1 text-brand-600 hover:underline"
                            >
                              <IconCalendarEvent className="w-3.5 h-3.5" />
                              View in Appointments
                            </Link>
                          )}
                          {evt.notes && (
                            <span className="text-slate-400 italic truncate max-w-xs" title={evt.notes}>
                              &ldquo;{evt.notes}&rdquo;
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex-shrink-0 flex items-center gap-2">
                        {evt.zoomStartUrl && (
                          <a
                            href={evt.zoomStartUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-md bg-brand-900 px-3 py-1.5 text-xs font-semibold tracking-wide text-white shadow-sm hover:bg-brand-800 transition-colors"
                          >
                            <IconVideo className="h-3.5 w-3.5" />
                            Start Meeting
                          </a>
                        )}
                        {evt.zoomUrl && !evt.zoomStartUrl && (
                          <a
                            href={evt.zoomUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-md bg-brand-900 px-3 py-1.5 text-xs font-semibold tracking-wide text-white shadow-sm hover:bg-brand-800 transition-colors"
                          >
                            <IconVideo className="h-3.5 w-3.5" />
                            Join Zoom
                          </a>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

