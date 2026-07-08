import { NavLink, Outlet, useNavigate, Navigate } from "react-router-dom";
import {
  LayoutDashboard,
  Inbox,
  Users,
  Mail,
  Newspaper,
  FlaskConical,
  LogOut,
  ExternalLink,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { LOGO_WHITE } from "@/data/nav";

const NAV = [
  { to: "/admin", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/admin/leads", label: "Leads", icon: Inbox },
  { to: "/admin/applications", label: "Applications", icon: Users },
  { to: "/admin/subscribers", label: "Subscribers", icon: Mail },
  { to: "/admin/blog", label: "Blog", icon: Newspaper },
  { to: "/admin/research", label: "Research", icon: FlaskConical },
];

export function AdminLayout() {
  const { user, ready, logout } = useAuth();
  const navigate = useNavigate();

  if (!ready) return <div className="flex min-h-screen items-center justify-center bg-navy text-gray-400">Loading…</div>;
  if (!user) return <Navigate to="/admin/login" replace />;

  const handleLogout = () => {
    logout();
    navigate("/admin/login");
  };

  return (
    <div className="flex min-h-screen bg-navy">
      <aside className="fixed inset-y-0 left-0 flex w-64 flex-col border-r border-white/10 bg-charcoal">
        <div className="border-b border-white/10 p-5">
          <img src={LOGO_WHITE} alt="Tevel" className="h-8 w-auto" />
          <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.2em] text-cyan">Admin Console</p>
        </div>
        <nav className="flex-1 space-y-1 p-3">
          {NAV.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              end={n.end}
              data-testid={`admin-nav-${n.label.toLowerCase()}`}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                  isActive ? "bg-electric/15 text-cyan" : "text-gray-400 hover:bg-white/5 hover:text-white"
                }`
              }
            >
              <n.icon className="h-4 w-4" />
              {n.label}
            </NavLink>
          ))}
        </nav>
        <div className="space-y-2 border-t border-white/10 p-3">
          <a href="/" target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-gray-400 hover:text-cyan">
            <ExternalLink className="h-4 w-4" /> View Site
          </a>
          <Button onClick={handleLogout} data-testid="admin-logout" variant="ghost" className="w-full justify-start gap-3 text-gray-400 hover:bg-white/5 hover:text-white">
            <LogOut className="h-4 w-4" /> Logout
          </Button>
        </div>
      </aside>

      <div className="ml-64 flex-1 p-8">
        <Outlet />
      </div>
    </div>
  );
}
