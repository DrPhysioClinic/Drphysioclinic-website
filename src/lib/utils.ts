import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { SITE_URL } from "@/lib/constants";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
export function parseTimeString(raw: string | null | undefined): { hours: number; minutes: number } {
  if (!raw || typeof raw !== "string") return { hours: 10, minutes: 0 };
  const s = raw.trim().toLowerCase();

  const isPm = /\bpm\b|p\.m\./i.test(s) || /evening|night|afternoon/i.test(s);
  const isAm = /\bam\b|a\.m\./i.test(s) || /morning/i.test(s);

  // Match numbers like "10:30", "10.30", "10 . 30", "10", "4:30", "5 . 15"
  const match = s.match(/(\d{1,2})(?:\s*[:.]\s*(\d{1,2}))?/);
  if (!match) {
    return { hours: 10, minutes: 0 };
  }

  let hours = parseInt(match[1], 10);
  let minutes = match[2] ? parseInt(match[2], 10) : 0;

  if (isNaN(hours)) hours = 10;
  if (isNaN(minutes)) minutes = 0;
  if (hours === 0 && !isAm) hours = 10; // Clinic default if "0"

  if (isPm) {
    if (hours < 12) hours += 12;
  } else if (isAm) {
    if (hours === 12) hours = 0;
  } else {
    // Clinic hours heuristic: if 1 <= hours <= 8 without AM/PM, it is PM (e.g. 5:15 -> 17:15)
    if (hours >= 1 && hours <= 8) {
      hours += 12;
    }
  }

  return { hours, minutes };
}

export function formatNormalizedTime(raw: string | null | undefined): string {
  if (!raw) return "";
  const { hours, minutes } = parseTimeString(raw);
  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
}

export function parseTime(timeStr: string | null) {
  if (!timeStr) return null;
  return timeStr;
}

/** 
 * Returns a clean, self-referencing canonical URL.
 * Drops query params and trailing slashes.
 */
export function getCanonicalUrl(path: string) {
  // Split path from query string
  const [pathname, search] = path.split("?");
  let cleanPath = pathname;
  
  // Strip trailing slash unless it's just "/"
  if (cleanPath !== "/" && cleanPath.endsWith("/")) {
    cleanPath = cleanPath.slice(0, -1);
  }
  // If no path is provided, default to root
  if (!cleanPath) cleanPath = "/";
  
  // Ensure SITE_URL itself doesn't have a trailing slash
  const cleanSiteUrl = SITE_URL.endsWith("/") ? SITE_URL.slice(0, -1) : SITE_URL;
  
  // Ensure path starts with /
  if (!cleanPath.startsWith("/")) cleanPath = "/" + cleanPath;
  
  // Preserve only the 'page' query parameter
  let queryString = "";
  if (search) {
    const params = new URLSearchParams(search);
    const page = params.get("page");
    // Ensure we don't duplicate ?page=1
    if (page && page !== "1") {
      queryString = `?page=${page}`;
    }
  }
  
  // Return absolute URL
  return `${cleanSiteUrl}${cleanPath === "/" ? "" : cleanPath}${queryString}`;
}
