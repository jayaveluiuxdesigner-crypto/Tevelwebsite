import { useEffect, useState } from "react";
import { Inbox, Users, Mail, Newspaper, FlaskConical, AlertCircle } from "lucide-react";
import api from "@/lib/api";

const CARDS = [
  { key: "leads", label: "Total Leads", icon: Inbox },
  { key: "new_leads", label: "New Leads", icon: AlertCircle },
  { key: "applications", label: "Applications", icon: Users },
  { key: "subscribers", label: "Subscribers", icon: Mail },
  { key: "blog", label: "Blog Posts", icon: Newspaper },
  { key: "research", label: "Research", icon: FlaskConical },
];

export default function AdminDashboard() {
  const [stats, setStats] = useState({});

  useEffect(() => {
    api.get("/admin/stats").then((res) => setStats(res.data)).catch(() => {});
  }, []);

  return (
    <div data-testid="admin-dashboard">
      <h1 className="font-heading text-3xl font-bold text-white">Dashboard</h1>
      <p className="mt-1 text-sm text-gray-400">Overview of leads, applications, and content.</p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {CARDS.map((c) => (
          <div key={c.key} className="rounded-xl border border-white/10 bg-charcoal p-6">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-400">{c.label}</span>
              <c.icon className="h-5 w-5 text-cyan" />
            </div>
            <div className="mt-3 font-heading text-4xl font-bold text-white" data-testid={`stat-${c.key}`}>
              {stats[c.key] ?? 0}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
