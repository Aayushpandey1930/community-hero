import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import { Toaster } from "sonner";
import AIAssistant from "@/components/AIAssistant";

export const metadata: Metadata = {
  title: "Community Hero – AI-Powered Civic Problem Solver",
  description: "Empowering citizens to report, verify, track, and resolve local civic issues using AI, geolocation, and community collaboration.",
  keywords: ["civic tech", "community", "pothole reporting", "smart city", "AI", "civic issues", "government"],
  openGraph: {
    title: "Community Hero",
    description: "AI-powered hyperlocal civic problem solver",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet" />
        <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" integrity="sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=" crossOrigin="" />
      </head>
      <body>
        <AuthProvider>
          {children}
          <AIAssistant />
          <Toaster
            position="top-right"
            toastOptions={{
              style: {
                background: "rgba(22, 23, 35, 0.95)",
                border: "1px solid rgba(255,255,255,0.08)",
                color: "#f8fafc",
                backdropFilter: "blur(16px)",
              },
            }}
          />
        </AuthProvider>
      </body>
    </html>
  );
}
