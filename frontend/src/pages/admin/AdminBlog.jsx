import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2 } from "lucide-react";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogTrigger,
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
import { BLOG_CATEGORIES } from "@/data/content";

const EMPTY = { title: "", category: "Threat Intelligence", excerpt: "", content: "", author: "Tevel Practitioner", cover_image: "", published: true };

export default function AdminBlog() {
  const [posts, setPosts] = useState([]);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY);

  const load = () => api.get("/admin/blog").then((res) => setPosts(res.data)).catch(() => {});
  useEffect(() => { load(); }, []);

  const openNew = () => { setEditing(null); setForm(EMPTY); setOpen(true); };
  const openEdit = (p) => { setEditing(p.id); setForm({ ...EMPTY, ...p }); setOpen(true); };

  const save = async () => {
    if (!form.title) return toast.error("Title is required");
    try {
      const payload = { ...form };
      if (editing) await api.put(`/admin/blog/${editing}`, payload);
      else await api.post("/admin/blog", payload);
      toast.success(editing ? "Post updated" : "Post created");
      setOpen(false);
      load();
    } catch {
      toast.error("Save failed");
    }
  };

  const remove = async (id) => {
    await api.delete(`/admin/blog/${id}`);
    toast.success("Post deleted");
    load();
  };

  return (
    <div data-testid="admin-blog">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-3xl font-bold text-white">Blog</h1>
          <p className="mt-1 text-sm text-gray-400">{posts.length} posts.</p>
        </div>
        <Button onClick={openNew} data-testid="blog-new-button" className="gap-2 rounded-lg bg-electric font-semibold text-white hover:bg-cyan hover:text-navy">
          <Plus className="h-4 w-4" /> New Post
        </Button>
      </div>

      <div className="mt-8 overflow-hidden rounded-xl border border-white/10 bg-charcoal">
        <Table>
          <TableHeader>
            <TableRow className="border-white/10 hover:bg-transparent">
              <TableHead className="text-gray-400">Title</TableHead>
              <TableHead className="text-gray-400">Category</TableHead>
              <TableHead className="text-gray-400">Status</TableHead>
              <TableHead className="text-gray-400"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {posts.map((p) => (
              <TableRow key={p.id} data-testid={`blog-row-${p.id}`} className="border-white/10 hover:bg-white/5">
                <TableCell className="text-white font-medium">{p.title}</TableCell>
                <TableCell className="text-gray-300 text-sm">{p.category}</TableCell>
                <TableCell>
                  <Badge className={p.published ? "bg-electric/20 text-cyan" : "bg-white/10 text-gray-400"}>
                    {p.published ? "Published" : "Draft"}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <Button size="icon" variant="ghost" data-testid={`blog-edit-${p.id}`} onClick={() => openEdit(p)} className="text-gray-400 hover:text-cyan"><Pencil className="h-4 w-4" /></Button>
                  <Button size="icon" variant="ghost" data-testid={`blog-delete-${p.id}`} onClick={() => remove(p.id)} className="text-gray-400 hover:text-red-400"><Trash2 className="h-4 w-4" /></Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[90vh] overflow-y-auto border-white/10 bg-charcoal text-white sm:max-w-lg">
          <DialogHeader><DialogTitle>{editing ? "Edit Post" : "New Post"}</DialogTitle></DialogHeader>
          <div className="space-y-4">
            <div><Label className="text-gray-300">Title</Label><Input data-testid="blog-form-title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="mt-1.5 border-white/15 bg-navy text-white" /></div>
            <div>
              <Label className="text-gray-300">Category</Label>
              <Select value={form.category} onValueChange={(v) => setForm({ ...form, category: v })}>
                <SelectTrigger className="mt-1.5 border-white/15 bg-navy text-white"><SelectValue /></SelectTrigger>
                <SelectContent className="border-white/15 bg-navy text-white">
                  {BLOG_CATEGORIES.filter((c) => c !== "All").map((c) => <SelectItem key={c} value={c} className="focus:bg-white/10 focus:text-cyan">{c}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div><Label className="text-gray-300">Author</Label><Input value={form.author} onChange={(e) => setForm({ ...form, author: e.target.value })} className="mt-1.5 border-white/15 bg-navy text-white" /></div>
            <div><Label className="text-gray-300">Cover Image URL</Label><Input value={form.cover_image} onChange={(e) => setForm({ ...form, cover_image: e.target.value })} className="mt-1.5 border-white/15 bg-navy text-white" /></div>
            <div><Label className="text-gray-300">Excerpt</Label><Textarea value={form.excerpt} onChange={(e) => setForm({ ...form, excerpt: e.target.value })} rows={2} className="mt-1.5 border-white/15 bg-navy text-white" /></div>
            <div><Label className="text-gray-300">Content</Label><Textarea data-testid="blog-form-content" value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} rows={6} className="mt-1.5 border-white/15 bg-navy text-white" /></div>
            <div className="flex items-center gap-3"><Switch checked={form.published} onCheckedChange={(v) => setForm({ ...form, published: v })} /><Label className="text-gray-300">Published</Label></div>
          </div>
          <DialogFooter>
            <Button onClick={save} data-testid="blog-form-save" className="rounded-lg bg-electric font-semibold text-white hover:bg-cyan hover:text-navy">Save</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
