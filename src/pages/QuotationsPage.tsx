import { useState, type FormEvent } from "react";
import { useDeleteQuotationMutation, useGetCustomersQuery, useGetQuotationsQuery, useSaveQuotationMutation, type Quotation } from "../features/workspace/workspaceApi";

const empty = { customerId: "", title: "", description: "", amount: "", currency: "USD", issueDate: new Date().toISOString().slice(0, 10), expiryDate: "", status: "DRAFT", internalNotes: "" };

export function QuotationsPage() {
  const { data: quotations = [], isLoading } = useGetQuotationsQuery();
  const { data: customers = [] } = useGetCustomersQuery();
  const [saveQuotation] = useSaveQuotationMutation();
  const [deleteQuotation] = useDeleteQuotationMutation();
  const [editing, setEditing] = useState<Quotation | null>(null);
  const [form, setForm] = useState(empty);

  async function submit(event: FormEvent) {
    event.preventDefault();
    await saveQuotation({ id: editing?.id, body: { ...form, expiryDate: form.expiryDate || null } });
    setEditing(null); setForm(empty);
  }

  function edit(row: Quotation) {
    setEditing(row);
    setForm({ customerId: row.customerId, title: row.title, description: row.description ?? "", amount: row.amount, currency: row.currency, issueDate: row.issueDate.slice(0, 10), expiryDate: row.expiryDate?.slice(0, 10) ?? "", status: row.status, internalNotes: "" });
  }

  return (
    <div><h1 className="text-2xl font-bold text-navy">Quotations</h1>
      <div className="mt-6 grid gap-6 lg:grid-cols-[380px_1fr]">
        <form onSubmit={submit} className="h-fit rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="font-semibold text-navy">{editing ? "Edit quotation" : "Create quotation"}</h2>
          <label className="mt-4 block text-sm font-medium">Customer<select required value={form.customerId} onChange={(e) => setForm({ ...form, customerId: e.target.value })} className="mt-1 w-full rounded-lg border px-3 py-2"><option value="">Select customer</option>{customers.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select></label>
          <label className="mt-4 block text-sm font-medium">Title<input required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="mt-1 w-full rounded-lg border px-3 py-2" /></label>
          <div className="mt-4 grid grid-cols-[1fr_100px] gap-3"><label className="text-sm font-medium">Amount<input required type="number" min="0.01" step="0.01" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} className="mt-1 w-full rounded-lg border px-3 py-2" /></label><label className="text-sm font-medium">Currency<input maxLength={3} value={form.currency} onChange={(e) => setForm({ ...form, currency: e.target.value })} className="mt-1 w-full rounded-lg border px-3 py-2" /></label></div>
          <div className="mt-4 grid grid-cols-2 gap-3"><label className="text-sm font-medium">Issue date<input type="date" required value={form.issueDate} onChange={(e) => setForm({ ...form, issueDate: e.target.value })} className="mt-1 w-full rounded-lg border px-3 py-2" /></label><label className="text-sm font-medium">Expiry date<input type="date" value={form.expiryDate} onChange={(e) => setForm({ ...form, expiryDate: e.target.value })} className="mt-1 w-full rounded-lg border px-3 py-2" /></label></div>
          <label className="mt-4 block text-sm font-medium">Status<select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} className="mt-1 w-full rounded-lg border px-3 py-2">{["DRAFT","SENT","VIEWED","APPROVED","REJECTED","EXPIRED"].map((s) => <option key={s}>{s}</option>)}</select></label>
          <label className="mt-4 block text-sm font-medium">Description<textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="mt-1 w-full rounded-lg border px-3 py-2" /></label>
          <button className="mt-5 w-full rounded-lg bg-navy px-4 py-2 text-sm font-semibold text-white">{editing ? "Save changes" : "Create quotation"}</button>
        </form>
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">{isLoading ? <p className="p-6 text-sm text-slate-500">Loading...</p> : quotations.length === 0 ? <p className="p-10 text-center text-sm text-slate-500">No quotations yet.</p> : <table className="w-full text-left text-sm"><thead className="border-b bg-slate-50 text-slate-500"><tr><th className="px-4 py-3">Title</th><th className="px-4 py-3">Customer</th><th className="px-4 py-3">Amount</th><th className="px-4 py-3">Status</th><th /></tr></thead><tbody>{quotations.map((row) => <tr key={row.id} className="border-b"><td className="px-4 py-3 font-medium">{row.title}</td><td className="px-4 py-3">{row.customerName}</td><td className="px-4 py-3">{row.currency} {row.amount}</td><td className="px-4 py-3">{row.status}</td><td className="px-4 py-3 text-right"><button onClick={() => edit(row)} className="mr-3 text-navy">Edit</button><button onClick={() => deleteQuotation(row.id)} className="text-red-600">Delete</button></td></tr>)}</tbody></table>}</div>
      </div>
    </div>
  );
}
