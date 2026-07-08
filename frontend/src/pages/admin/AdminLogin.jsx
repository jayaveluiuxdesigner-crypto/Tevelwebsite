import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ShieldCheck, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/context/AuthContext";
import { formatError } from "@/lib/api";
import { LOGO_WHITE } from "@/data/nav";

export default function AdminLogin() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login(email, password);
      navigate("/admin");
    } catch (err) {
      setError(formatError(err.response?.data?.detail) || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-navy px-6 grid-bg">
      <div className="w-full max-w-md rounded-2xl border border-white/10 bg-charcoal/70 p-8 backdrop-blur-xl">
        <img src={LOGO_WHITE} alt="Tevel" className="mx-auto h-9 w-auto" />
        <div className="mt-6 flex items-center justify-center gap-2 text-cyan">
          <ShieldCheck className="h-5 w-5" />
          <span className="font-mono text-xs uppercase tracking-[0.2em]">Admin Console</span>
        </div>
        <form onSubmit={submit} data-testid="admin-login-form" className="mt-8 space-y-5">
          <div>
            <Label className="text-gray-300">Email</Label>
            <Input data-testid="admin-login-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1.5 border-white/15 bg-navy/60 text-white" placeholder="admin@tevelcyber.com" />
          </div>
          <div>
            <Label className="text-gray-300">Password</Label>
            <Input data-testid="admin-login-password" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} className="mt-1.5 border-white/15 bg-navy/60 text-white" placeholder="••••••••" />
          </div>
          {error && <p data-testid="admin-login-error" className="text-sm text-red-400">{error}</p>}
          <Button type="submit" disabled={loading} data-testid="admin-login-submit" className="h-11 w-full rounded-lg bg-electric font-semibold text-white hover:bg-cyan hover:text-navy">
            <Lock className="mr-2 h-4 w-4" />
            {loading ? "Signing in..." : "Sign In"}
          </Button>
        </form>
      </div>
    </div>
  );
}
