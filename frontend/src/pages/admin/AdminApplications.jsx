import { useEffect, useState } from "react";
import { Download } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import api, { API } from "@/lib/api";

export default function AdminApplications() {
  const [apps, setApps] = useState([]);

  useEffect(() => {
    api.get("/admin/applications").then((res) => setApps(res.data)).catch(() => {});
  }, []);

  const downloadResume = async (id, name) => {
    try {
      const res = await api.get(`/admin/applications/${id}/resume`, { responseType: "blob" });
      const url = window.URL.createObjectURL(new Blob([res.data]));
      const a = document.createElement("a");
      a.href = url;
      a.download = `${name}-resume`;
      a.click();
      window.URL.revokeObjectURL(url);
    } catch {
      toast.error("Could not download resume");
    }
  };

  return (
    <div data-testid="admin-applications">
      <h1 className="font-heading text-3xl font-bold text-white">Career Applications</h1>
      <p className="mt-1 text-sm text-gray-400">{apps.length} applications received.</p>

      <div className="mt-8 overflow-hidden rounded-xl border border-white/10 bg-charcoal">
        <Table>
          <TableHeader>
            <TableRow className="border-white/10 hover:bg-transparent">
              <TableHead className="text-gray-400">Candidate</TableHead>
              <TableHead className="text-gray-400">Role</TableHead>
              <TableHead className="text-gray-400">Cover Note</TableHead>
              <TableHead className="text-gray-400">Resume</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {apps.map((a) => (
              <TableRow key={a.id} data-testid={`app-row-${a.id}`} className="border-white/10 hover:bg-white/5">
                <TableCell className="text-white">
                  <div className="font-medium">{a.name}</div>
                  <div className="text-xs text-gray-500">{a.email}</div>
                  {a.phone && <div className="text-xs text-gray-500">{a.phone}</div>}
                </TableCell>
                <TableCell className="text-gray-300 text-sm">{a.role}</TableCell>
                <TableCell className="max-w-xs text-sm text-gray-400">{a.cover_letter || "—"}</TableCell>
                <TableCell>
                  {a.has_resume ? (
                    <Button size="sm" variant="ghost" data-testid={`app-resume-${a.id}`} onClick={() => downloadResume(a.id, a.name)} className="gap-2 text-cyan hover:text-white">
                      <Download className="h-4 w-4" /> {a.resume_filename}
                    </Button>
                  ) : (
                    <span className="text-xs text-gray-500">No file</span>
                  )}
                </TableCell>
              </TableRow>
            ))}
            {apps.length === 0 && (
              <TableRow><TableCell colSpan={4} className="py-10 text-center text-gray-500">No applications yet.</TableCell></TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
