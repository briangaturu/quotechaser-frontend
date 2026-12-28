import { useState, type FormEvent } from "react";
import { useDeleteFollowUpMutation, useGetFollowUpsQuery, useGetQuotationsQuery, useSaveFollowUpMutation } from "../features/workspace/workspaceApi";

export function FollowUpsPage() {
  const { data: rows = [], isLoading } = useGetFollowUpsQuery();
  const { data: quotations = [] } = useGetQuotationsQuery();
  const [save] = useSaveFollowUpMutation();
  const [remove] = useDeleteFollowUpMutation();
  const [form, setForm] = useState({ quotationId: "", name: "", intervalDays: 2, sequenceOrder: 1, scheduledAt: new Date().toISOString().slice(0, 16), status: "SCHEDULED", paused: false });

  async function submit(event: FormEvent) {
    event.preventDefault();
    await save({ body: form });
    setForm({ ...form, name: "" });
  }

  return (
    <div><h1 className="text-2xl font-bold text-navy">Follow-ups</h1>
      <div className="mt-6 grid gap-6 lg:grid-cols-[350px_1fr]">
        <form onSubmit={submit} className="h-fit rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="font-semibold text-navy">Schedule follow-up</h2>
          <label className="mt-4 block text-sm font-medium">Quotation<select required value={form.quotationId} onChange={(e) => setForm({ ...form, quotationId: e.target.value })} className="mt-1 w-full rounded-lg border px-3 py-2"><option value="">Select quotation</option>{quotations.map((q) => <option key={q.id} value={q.id}>{q.title}</option>)}</select></label>
          <label className="mt-4 block text-sm font-medium">Name<input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="mt-1 w-full rounded-lg border px-3 py-2" /></label>
          <div className="mt-4 grid grid-cols-2 gap-3"><label className="text-sm font-medium">Interval (days)<input type="number" min="1" value={form.intervalDays} onChange={(e) => setForm({ ...form, intervalDays: Number(e.target.value) })} className="mt-1 w-full rounded-lg border px-3 py-2" /></label><label className="text-sm font-medium">Sequence<input type="number" min="1" value={form.sequenceOrder} onChange={(e) => setForm({ ...form, sequenceOrder: Number(e.target.value) })} className="mt-1 w-full rounded-lg border px-3 py-2" /></label></div>
          <label className="mt-4 block text-sm font-medium">Scheduled at<input type="datetime-local" required value={form.scheduledAt} onChange={(e) => setForm({ ...form, scheduledAt: e.target.value })} className="mt-1 w-full rounded-lg border px-3 py-2" /></label>
          <label className="mt-4 flex items-center gap-2 text-sm"><input type="checkbox" checked={form.paused} onChange={(e) => setForm({ ...form, paused: e.target.checked })} />Paused</label>
          <button className="mt-5 w-full rounded-lg bg-navy px-4 py-2 text-sm font-semibold text-white">Schedule</button>
        </form>
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">{isLoading ? <p className="p-6 text-sm text-slate-500">Loading...</p> : rows.length === 0 ? <p className="p-10 text-center text-sm text-slate-500">No follow-ups scheduled.</p> : <table className="w-full text-left text-sm"><thead className="border-b bg-slate-50 text-slate-500"><tr><th className="px-4 py-3">Name</th><th className="px-4 py-3">Quotation</th><th className="px-4 py-3">Date</th><th className="px-4 py-3">Status</th><th /></tr></thead><tbody>{rows.map((row) => <tr key={row.id} className="border-b"><td className="px-4 py-3 font-medium">{row.name}</td><td className="px-4 py-3">{row.quotationTitle}</td><td className="px-4 py-3">{new Date(row.scheduledAt).toLocaleString()}</td><td className="px-4 py-3">{row.status}</td><td className="px-4 py-3 text-right"><button onClick={() => remove(row.id)} className="text-red-600">Delete</button></td></tr>)}</tbody></table>}</div>
      </div>
    </div>
  );
}
