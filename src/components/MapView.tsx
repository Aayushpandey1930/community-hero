"use client";

import { useEffect, useRef } from "react";
import type { Issue } from "@/lib/mock-data";

interface MapViewProps {
  issues: Issue[];
  selectedIssue: Issue | null;
  onSelectIssue: (issue: Issue) => void;
  showHeatmap: boolean;
}

const severityToColor = (issue: Issue) => {
  if (issue.status === "resolved") return "#10B981";
  switch (issue.severity) {
    case "critical": return "#EF4444";
    case "high": return "#F97316";
    case "medium": return "#EAB308";
    default: return "#6B7280";
  }
};

export default function MapView({ issues, selectedIssue, onSelectIssue, showHeatmap }: MapViewProps) {
  const mapRef = useRef<any>(null);
  const mapInstanceRef = useRef<any>(null);
  const markersRef = useRef<any[]>([]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const initMap = async () => {
      const L = (await import("leaflet")).default;

      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }

      if (!mapRef.current) return;

      const map = L.map(mapRef.current, {
        center: [12.9716, 77.5946],
        zoom: 13,
        zoomControl: true,
      });

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "© OpenStreetMap contributors",
        maxZoom: 19,
      }).addTo(map);

      mapInstanceRef.current = map;

      // Add markers
      markersRef.current = issues.map((issue) => {
        const color = severityToColor(issue);

        const icon = L.divIcon({
          className: "",
          html: `
            <div style="
              width: 32px; height: 32px; border-radius: 50% 50% 50% 0;
              background: ${color}; transform: rotate(-45deg);
              border: 3px solid rgba(255,255,255,0.3);
              box-shadow: 0 4px 12px ${color}60;
              display: flex; align-items: center; justify-content: center;
            ">
              <div style="transform: rotate(45deg); width: 10px; height: 10px; background: white; border-radius: 50%;"></div>
            </div>
          `,
          iconSize: [32, 32],
          iconAnchor: [16, 32],
          popupAnchor: [0, -32],
        });

        const marker = L.marker([issue.lat, issue.lng], { icon }).addTo(map);

        marker.bindPopup(`
          <div style="font-family: Inter, sans-serif; min-width: 200px;">
            <div style="font-weight: 700; color: #f8fafc; margin-bottom: 6px; font-size: 13px;">${issue.title}</div>
            <div style="color: #94a3b8; font-size: 11px; margin-bottom: 8px;">${issue.address}</div>
            <div style="display: flex; gap: 6px; flex-wrap: wrap; margin-bottom: 8px;">
              <span style="padding: 2px 8px; border-radius: 999px; font-size: 10px; font-weight: 600; background: ${color}20; color: ${color}; border: 1px solid ${color}40;">
                ${issue.severity.toUpperCase()}
              </span>
              <span style="padding: 2px 8px; border-radius: 999px; font-size: 10px; font-weight: 600; background: rgba(37,99,235,0.2); color: #60a5fa; border: 1px solid rgba(37,99,235,0.3);">
                ${issue.status.replace("_", " ")}
              </span>
            </div>
            <div style="font-size: 11px; color: #64748b; margin-bottom: 8px;">🤖 ${issue.aiCategory} • ${issue.aiConfidence}% AI confidence</div>
            <a href="/issues/${issue.id}" style="display: inline-block; padding: 5px 12px; background: linear-gradient(135deg, #2563EB, #1d4ed8); color: white; border-radius: 6px; font-size: 11px; font-weight: 600; text-decoration: none;">
              View Details →
            </a>
          </div>
        `);

        marker.on("click", () => onSelectIssue(issue));
        return marker;
      });

      // Heatmap simulation using circle overlays
      if (showHeatmap) {
        const hotspots = [
          { lat: 12.9716, lng: 77.5946, radius: 800 },
          { lat: 12.9352, lng: 77.6245, radius: 600 },
          { lat: 12.9279, lng: 77.6271, radius: 500 },
        ];
        hotspots.forEach(hs => {
          L.circle([hs.lat, hs.lng], {
            radius: hs.radius,
            color: "#EF4444",
            fillColor: "#EF4444",
            fillOpacity: 0.08,
            weight: 1,
            opacity: 0.3,
          }).addTo(map);
        });
      }
    };

    initMap();

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [issues, showHeatmap]);

  // Pan to selected issue
  useEffect(() => {
    if (selectedIssue && mapInstanceRef.current) {
      mapInstanceRef.current.flyTo([selectedIssue.lat, selectedIssue.lng], 15, { duration: 1 });
    }
  }, [selectedIssue]);

  return (
    <div ref={mapRef} className="w-full h-full" style={{ minHeight: "400px" }} />
  );
}
