"use client";

import { useState } from "react";

export default function RegisterPage() {
  const [form, setForm] = useState({ email: "", username: "", password: "", birthDate: "", acceptTerms: false, acceptPrivacy: false });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.acceptTerms || !form.acceptPrivacy) {
      alert("Kullanım şartları ve gizlilik politikasını kabul etmelisiniz");
      return;
    }
    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    if (res.ok) window.location.href = "/";
    else alert("Kayıt başarısız");
  }

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center p-4">
      <form onSubmit={handleSubmit} className="w-full max-w-md space-y-4">
        <h1 className="text-2xl font-bold">Hesap Oluştur</h1>
        <input type="email" placeholder="E-posta" className="w-full bg-zinc-900 rounded-lg px-4 py-3" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
        <input type="text" placeholder="Kullanıcı adı" className="w-full bg-zinc-900 rounded-lg px-4 py-3" value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} required />
        <input type="password" placeholder="Şifre" className="w-full bg-zinc-900 rounded-lg px-4 py-3" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
        <input type="date" className="w-full bg-zinc-900 rounded-lg px-4 py-3" value={form.birthDate} onChange={(e) => setForm({ ...form, birthDate: e.target.value })} required />
        <label className="flex items-start gap-2 text-sm"><input type="checkbox" checked={form.acceptTerms} onChange={(e) => setForm({ ...form, acceptTerms: e.target.checked })} /><span>Kullanım Şartları'nı kabul ediyorum</span></label>
        <label className="flex items-start gap-2 text-sm"><input type="checkbox" checked={form.acceptPrivacy} onChange={(e) => setForm({ ...form, acceptPrivacy: e.target.checked })} /><span>Gizlilik Politikası'nı kabul ediyorum</span></label>
        <button type="submit" className="w-full bg-blue-500 hover:bg-blue-600 rounded-full py-3 font-bold">Kayıt Ol</button>
      </form>
    </div>
  );
}
