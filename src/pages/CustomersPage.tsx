import { useState, type FormEvent } from "react";
import { useDeleteCustomerMutation, useGetCustomersQuery, useSaveCustomerMutation, type Customer } from "../features/workspace/workspaceApi";

const empty = { name: "", email: "", phone: "", address: "", notes: "" };

export function CustomersPage() {
  const { data = [], isLoading } = useGetCustomersQuery();
  const [saveCustomer] = useSaveCustomerMutation();
  const [deleteCustomer] = useDeleteCustomerMutation();
  const [editing, setEditing] = useState<Customer | null>(null);
  const [form, setForm] = useState(empty);

  async function submit(event: FormEvent) {
    event.preventDefault();
    await saveCustomer({ id: editing?.id, body: form });
    setEditing(null);
    setForm(empty);
  }

  function edit(customer: Customer) {
    setEditing(customer);
    setForm({ name: customer.name, email: customer.email, phone: customer.phone ?? "", address: customer.address ?? "", notes: customer.notes ?? "" });
  }

  return (
    <div>
      <div className="flex items-center justify-between"><h1 className="text-2xl font-bold text-navy">Customers</h1></div>
      <div className="mt-6 grid gap-6 lg:grid-cols-[360px_1fr]">
        <form onSubmit={submit} className="h-fit rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="font-semibold text-navy">{editing ? "Edit customer" : "Add customer"}</h2>
          {(["name", "email", "phone"] as const).map((field) => (
            <label key={field} className="mt-4 block text-sm font-medium text-slate-700 capitalize">
              {field}
              <input required={field !== "phone"} type={field === "email" ? "email" : "text"} value={form[field]}
                onChange={(event) => setForm({ ...form, [field]: event.target.value })}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-navy" />
            </label>
          ))}
          <label className="mt-4 block text-sm font-medium text-slate-700">Address<textarea value={form.address} onChange={(event) => setForm({ ...form, address: event.target.value })} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2" /></label>
          <label className="mt-4 block text-sm font-medium text-slate-700">Notes<textarea value={form.notes} onChange={(event) => setForm({ ...form, notes: event.target.value })} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2" /></label>
          <button className="mt-5 w-full rounded-lg bg-navy px-4 py-2 text-sm font-semibold text-white">{editing ? "Save changes" : "Create customer"}</button>
        </form>
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          {isLoading ? <p className="p-6 text-sm text-slate-500">Loading...</p> : data.length === 0 ? <p className="p-10 text-center text-sm text-slate-500">No customers yet.</p> : (
            <table className="w-full text-left text-sm"><thead className="border-b bg-slate-50 text-slate-500"><tr><th className="px-4 py-3">Name</th><th className="px-4 py-3">Email</th><th className="px-4 py-3" /></tr></thead>
              <tbody>{data.map((customer) => <tr key={customer.id} className="border-b last:border-0"><td className="px-4 py-3 font-medium">{customer.name}</td><td className="px-4 py-3 text-slate-600">{customer.email}</td><td className="px-4 py-3 text-right"><button onClick={() => edit(customer)} className="mr-3 text-navy">Edit</button><button onClick={() => deleteCustomer(customer.id)} className="text-red-600">Delete</button></td></tr>)}</tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
