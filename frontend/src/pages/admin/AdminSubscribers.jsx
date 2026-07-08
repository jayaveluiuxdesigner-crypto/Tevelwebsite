import { useEffect, useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import api from "@/lib/api";

export default function AdminSubscribers() {
  const [subs, setSubs] = useState([]);

  useEffect(() => {
    api.get("/admin/subscribers").then((res) => setSubs(res.data)).catch(() => {});
  }, []);

  return (
    <div data-testid="admin-subscribers">
      <h1 className="font-heading text-3xl font-bold text-white">Newsletter Subscribers</h1>
      <p className="mt-1 text-sm text-gray-400">{subs.length} subscribers to the intelligence briefing.</p>

      <div className="mt-8 overflow-hidden rounded-xl border border-white/10 bg-charcoal">
        <Table>
          <TableHeader>
            <TableRow className="border-white/10 hover:bg-transparent">
              <TableHead className="text-gray-400">Email</TableHead>
              <TableHead className="text-gray-400">Subscribed</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {subs.map((s) => (
              <TableRow key={s.id} className="border-white/10 hover:bg-white/5">
                <TableCell className="text-white">{s.email}</TableCell>
                <TableCell className="text-gray-400 text-sm">{new Date(s.created_at).toLocaleDateString()}</TableCell>
              </TableRow>
            ))}
            {subs.length === 0 && (
              <TableRow><TableCell colSpan={2} className="py-10 text-center text-gray-500">No subscribers yet.</TableCell></TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
