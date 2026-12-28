import { useState, type FormEvent } from "react";
import { useDeleteTemplateMutation, useGetTemplatesQuery, useSaveTemplateMutation, type EmailTemplate } from "../features/workspace/workspaceApi";

export function EmailTemplatesPage() {
  const { data = [], isLoading } = useGetTemplatesQuery();
  const [save] = useSaveTemplateMutation();
  const [remove] = useDeleteTemplateMutation();
  const [editing, setEditing] = useState<EmailTemplate | null>(null);
  const [form, setForm] = useState({ name: "", subject: "", body: "", isDefault: false });

  async function submitForm(event: FormEvent) {
    event.preventDefault();
    await save({ id: editing?.id, body: form });
    setEditing(null);
    setForm({ name: "", subject: "", body: "", isDefault: false });
  }

  function edit(row: EmailTemplate) {
    setEditing(row);
    setForm({ name: row.name, subject: row.subject, body: row.body, isDefault: row.isDefault });
  }

  return (
    <div><h1 className="text-2xl font-bold text-navy">Email Templates</h1>
      <div className="mt-6 grid gap-6 lg:grid-cols-[380px_1fr]">
        <form onSubmit={submitForm} className="h-fit rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="font-semibold text-navy">{editing ? "Edit template" : "New template"}</h2>
          <label className="mt-4 block text-sm font-medium">Name<input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="mt-1 w-full rounded-lg border px-3 py-2" /></label>
          <label className="mt-4 block text-sm font-medium">Subject<input required value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} className="mt-1 w-full rounded-lg border px-3 py-2" /></label>
          <label className="mt-4 block text-sm font-medium">Body<textarea required rows={8} value={form.body} onChange={(e) => setForm({ ...form, body: e.target.value })} className="mt-1 w-full rounded-lg border px-3 py-2" /></label>
          <label className="mt-4 flex items-center gap-2 text-sm"><input type="checkbox" checked={form.isDefault} onChange={(e) => setForm({ ...form, isDefault: e.target.checked })} />Default template</label>
          <button className="mt-5 w-full rounded-lg bg-navy px-4 py-2 text-sm font-semibold text-white">{editing ? "Save changes" : "Create template"}</button>
        </form>
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">{isLoading ? <p className="p-6 text-sm text-slate-500">Loading...</p> : data.length === 0 ? <p className="p-10 text-center text-sm text-slate-500">No templates yet.</p> : <table className="w-full text-left text-sm"><thead className="border-b bg-slate-50 text-slate-500"><tr><th className="px-4 py-3">Name</th><th className="px-4 py-3">Subject</th><th /></tr></thead><tbody>{data.map((row) => <tr key={row.id} className="border-b"><td className="px-4 py-3 font-medium">{row.name}{row.isDefault && <span className="ml-2 rounded bg-slate-100 px-2 py-1 text-xs">Default</span>}</td><td className="px-4 py-3">{row.subject}</td><td className="px-4 py-3 text-right"><button onClick={() => edit(row)} className="mr-3 text-navy">Edit</button><button onClick={() => remove(row.id)} className="text-red-600">Delete</button></td></tr>)}</tbody></table>}</div>
      </div>
    </div>
  );
}
