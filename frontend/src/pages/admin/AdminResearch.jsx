import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2 } from "lucide-react";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { toast } from "sonner";
import api from "@/lib/api";

const TYPES = [
  "Threat Landscape Report",
  "Technical Research Paper",
  "Regulatory Guidance & Commentary",
  "Tool & Technique Advisory",
];
const EMPTY = { title: "", type: TYPES[0], summary: "", content: "", author: "Tevel Research", published: true };

export default function AdminResearch() {
  const [items, setItems] = useState([]);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY);

  const load = () => api.get("/admin/research").then((res) => setItems(res.data)).catch(() => {});
  useEffect(() => { load(); }, []);

  const openNew = () => { setEditing(null); setForm(EMPTY); setOpen(true); };
  const openEdit = (r) => { setEditing(r.id); setForm({ ...EMPTY, ...r }); setOpen(true); };

  const save = async () => {
    if (!form.title) return toast.error("Title is required");
    try {
      if (editing) await api.put(`/admin/research/${editing}`, form);
      else await api.post("/admin/research", form);
      toast.success(editing ? "Updated" : "Created");
      setOpen(false);
      load();
    } catch { toast.error("Save failed"); }
  };

  const remove = async (id) => { await api.delete(`/admin/research/${id}`); toast.success("Deleted"); load(); };

  return (
    <div data-testid="admin-research">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-3xl font-bold text-white">Research</h1>
          <p className="mt-1 text-sm text-gray-400">{items.length} reports.</p>
        </div>
        <Button onClick={openNew} data-testid="research-new-button" className="gap-2 rounded-lg bg-electric font-semibold text-white hover:bg-cyan hover:text-navy">
          <Plus className="h-4 w-4" /> New Report
        </Button>
      </div>

      <div className="mt-8 overflow-hidden rounded-xl border border-white/10 bg-charcoal">
        <Table>
          <TableHeader>
            <TableRow className="border-white/10 hover:bg-transparent">
              <TableHead className="text-gray-400">Title</TableHead>
              <TableHead className="text-gray-400">Type</TableHead>
              <TableHead className="text-gray-400">Status</TableHead>
              <TableHead className="text-gray-400"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.map((r) => (
              <TableRow key={r.id} data-testid={`research-row-${r.id}`} className="border-white/10 hover:bg-white/5">
                <TableCell className="text-white font-medium">{r.title}</TableCell>
                <TableCell className="text-gray-300 text-sm">{r.type}</TableCell>
                <TableCell><Badge className={r.published ? "bg-electric/20 text-cyan" : "bg-white/10 text-gray-400"}>{r.published ? "Published" : "Draft"}</Badge></TableCell>
                <TableCell className="text-right">
                  <Button size="icon" variant="ghost" data-testid={`research-edit-${r.id}`} onClick={() => openEdit(r)} className="text-gray-400 hover:text-cyan"><Pencil className="h-4 w-4" /></Button>
                  <Button size="icon" variant="ghost" data-testid={`research-delete-${r.id}`} onClick={() => remove(r.id)} className="text-gray-400 hover:text-red-400"><Trash2 className="h-4 w-4" /></Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[90vh] overflow-y-auto border-white/10 bg-charcoal text-white sm:max-w-lg">
          <DialogHeader><DialogTitle>{editing ? "Edit Report" : "New Report"}</DialogTitle></DialogHeader>
          <div className="space-y-4">
            <div><Label className="text-gray-300">Title</Label><Input data-testid="research-form-title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="mt-1.5 border-white/15 bg-navy text-white" /></div>
            <div>
              <Label className="text-gray-300">Type</Label>
              <Select value={form.type} onValueChange={(v) => setForm({ ...form, type: v })}>
                <SelectTrigger className="mt-1.5 border-white/15 bg-navy text-white"><SelectValue /></SelectTrigger>
                <SelectContent className="border-white/15 bg-navy text-white">
                  {TYPES.map((t) => <SelectItem key={t} value={t} className="focus:bg-white/10 focus:text-cyan">{t}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div><Label className="text-gray-300">Author</Label><Input value={form.author} onChange={(e) => setForm({ ...form, author: e.target.value })} className="mt-1.5 border-white/15 bg-navy text-white" /></div>
            <div><Label className="text-gray-300">Summary</Label><Textarea data-testid="research-form-summary" value={form.summary} onChange={(e) => setForm({ ...form, summary: e.target.value })} rows={4} className="mt-1.5 border-white/15 bg-navy text-white" /></div>
            <div className="flex items-center gap-3"><Switch checked={form.published} onCheckedChange={(v) => setForm({ ...form, published: v })} /><Label className="text-gray-300">Published</Label></div>
          </div>
          <DialogFooter>
            <Button onClick={save} data-testid="research-form-save" className="rounded-lg bg-electric font-semibold text-white hover:bg-cyan hover:text-navy">Save</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
