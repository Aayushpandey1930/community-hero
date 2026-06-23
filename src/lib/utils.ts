import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(date: string | Date): string {
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(date));
}

export function formatRelativeTime(date: string | Date): string {
  const now = new Date();
  const then = new Date(date);
  const seconds = Math.floor((now.getTime() - then.getTime()) / 1000);

  if (seconds < 60) return "just now";
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
  if (seconds < 604800) return `${Math.floor(seconds / 86400)}d ago`;
  return formatDate(date);
}

export function getSeverityColor(severity: string): string {
  switch (severity.toLowerCase()) {
    case "critical": return "text-red-500";
    case "high": return "text-orange-500";
    case "medium": return "text-yellow-500";
    case "low": return "text-green-500";
    default: return "text-gray-500";
  }
}

export function getStatusColor(status: string): string {
  switch (status.toLowerCase()) {
    case "reported": return "bg-blue-500/20 text-blue-400 border-blue-500/30";
    case "verified": return "bg-purple-500/20 text-purple-400 border-purple-500/30";
    case "assigned": return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30";
    case "in_progress": return "bg-orange-500/20 text-orange-400 border-orange-500/30";
    case "resolved": return "bg-green-500/20 text-green-400 border-green-500/30";
    case "closed": return "bg-gray-500/20 text-gray-400 border-gray-500/30";
    default: return "bg-gray-500/20 text-gray-400 border-gray-500/30";
  }
}

export function getMarkerColor(status: string): string {
  switch (status.toLowerCase()) {
    case "critical": return "#EF4444";
    case "high": return "#F97316";
    case "medium": return "#EAB308";
    case "resolved": return "#10B981";
    default: return "#6B7280";
  }
}

export function truncate(str: string, n: number): string {
  return str.length > n ? str.slice(0, n - 1) + "…" : str;
}

export function getInitials(name: string): string {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}
