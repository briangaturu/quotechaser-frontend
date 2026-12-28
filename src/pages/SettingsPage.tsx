import { useEffect, useState, type FormEvent } from "react";
import { useGetSettingsQuery, useUpdateSettingsMutation } from "../features/workspace/workspaceApi";

export function SettingsPage() {
  const { data } = useGetSettingsQuery();
  const [update] = useUpdateSettingsMutation();
  const [form, setForm] = useState({ businessName: "", email: "", phone: "", address: "", defaultCurrency: "USD", emailSignature: "", followUpIntervals: "2,5,10", notificationPreferences: { email: true } });

  useEffect(() => {
    if (data?.business) {
      const business = data.business as { name?: string; email?: string; phone?: string; address?: string; defaultCurrency?: string; emailSignature?: string };
      const settings = data.settings as { followUpIntervals?: string };
      setForm((current) => ({
        ...current,
        businessName: business.name ?? "",
        email: business.email ?? "",
        phone: business.phone ?? "",
        address: business.address ?? "",
        defaultCurrency: business.defaultCurrency ?? "USD",
        emailSignature: business.emailSignature ?? "",
        followUpIntervals: (() => { try { return JSON.parse(settings.followUpIntervals ?? "[2,5,10]").join(","); } catch { return "2,5,10"; } })()
      }));
    }
  }, [data]);

  async function submit(event: FormEvent) {
    event.preventDefault();
    const followUpIntervals = form.followUpIntervals.split(",").map((value) => Number(value.trim())).filter((value) => Number.isInteger(value) && value > 0);
    await update({ ...form, email: form.email || null, phone: form.phone || null, address: form.address || null, emailSignature: form.emailSignature || null, followUpIntervals });
  }

  return (
    <div><h1 className="text-2xl font-bold text-navy">Settings</h1>
      <form onSubmit={submit} className="mt-6 max-w-2xl rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="font-semibold text-navy">Business profile</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <label className="text-sm font-medium">Business name<input required value={form.businessName} onChange={(e) => setForm({ ...form, businessName: e.target.value })} className="mt-1 w-full rounded-lg border px-3 py-2" /></label>
          <label className="text-sm font-medium">Default currency<input maxLength={3} value={form.defaultCurrency} onChange={(e) => setForm({ ...form, defaultCurrency: e.target.value })} className="mt-1 w-full rounded-lg border px-3 py-2" /></label>
          <label className="text-sm font-medium">Email<input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="mt-1 w-full rounded-lg border px-3 py-2" /></label>
          <label className="text-sm font-medium">Phone<input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="mt-1 w-full rounded-lg border px-3 py-2" /></label>
        </div>
        <label className="mt-4 block text-sm font-medium">Address<textarea value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} className="mt-1 w-full rounded-lg border px-3 py-2" /></label>
        <label className="mt-4 block text-sm font-medium">Email signature<textarea rows={4} value={form.emailSignature} onChange={(e) => setForm({ ...form, emailSignature: e.target.value })} className="mt-1 w-full rounded-lg border px-3 py-2" /></label>
        <label className="mt-4 block text-sm font-medium">Follow-up intervals (comma separated)<input value={form.followUpIntervals} onChange={(e) => setForm({ ...form, followUpIntervals: e.target.value })} className="mt-1 w-full rounded-lg border px-3 py-2" /></label>
        <button className="mt-5 rounded-lg bg-navy px-5 py-2 text-sm font-semibold text-white">Save settings</button>
      </form>
    </div>
  );
}
