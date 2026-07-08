import { useEffect, useState } from "react";
import { Trash2 } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";
import api from "@/lib/api";

const STATUSES = ["new", "contacted", "qualified", "closed"];

export default function AdminLeads() {
  const [leads, setLeads] = useState([]);

  const load = () => api.get("/admin/leads").then((res) => setLeads(res.data)).catch(() => {});
  useEffect(() => { load(); }, []);

  const setStatus = async (id, status) => {
    const fd = new FormData();
    fd.append("status", status);
    await api.patch(`/admin/leads/${id}`, fd);
    toast.success("Status updated");
    load();
  };

  const remove = async (id) => {
    await api.delete(`/admin/leads/${id}`);
    toast.success("Lead deleted");
    load();
  };

  return (
    <div data-testid="admin-leads">
      <h1 className="font-heading text-3xl font-bold text-white">Leads</h1>
      <p className="mt-1 text-sm text-gray-400">{leads.length} enquiries from the contact form.</p>

      <div className="mt-8 overflow-hidden rounded-xl border border-white/10 bg-charcoal">
        <Table>
          <TableHeader>
            <TableRow className="border-white/10 hover:bg-transparent">
              <TableHead className="text-gray-400">Name</TableHead>
              <TableHead className="text-gray-400">Company</TableHead>
              <TableHead className="text-gray-400">Interest</TableHead>
              <TableHead className="text-gray-400">Message</TableHead>
              <TableHead className="text-gray-400">Status</TableHead>
              <TableHead className="text-gray-400"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {leads.map((l) => (
              <TableRow key={l.id} data-testid={`lead-row-${l.id}`} className="border-white/10 hover:bg-white/5">
                <TableCell className="text-white">
                  <div className="font-medium">{l.name}</div>
                  <div className="text-xs text-gray-500">{l.email}</div>
                  {l.phone && <div className="text-xs text-gray-500">{l.phone}</div>}
                </TableCell>
                <TableCell className="text-gray-300">{l.company || "—"}</TableCell>
                <TableCell className="text-gray-300 text-sm">{l.interest}</TableCell>
                <TableCell className="max-w-xs text-sm text-gray-400">{l.message}</TableCell>
                <TableCell>
                  <Select value={l.status} onValueChange={(v) => setStatus(l.id, v)}>
                    <SelectTrigger className="h-8 w-32 border-white/15 bg-navy text-white text-xs">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="border-white/15 bg-navy text-white">
                      {STATUSES.map((s) => <SelectItem key={s} value={s} className="focus:bg-white/10 focus:text-cyan capitalize">{s}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </TableCell>
                <TableCell>
                  <Button size="icon" variant="ghost" data-testid={`lead-delete-${l.id}`} onClick={() => remove(l.id)} className="text-gray-500 hover:text-red-400">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
            {leads.length === 0 && (
              <TableRow><TableCell colSpan={6} className="py-10 text-center text-gray-500">No leads yet.</TableCell></TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
