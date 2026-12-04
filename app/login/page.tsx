"use client";

import { useState } from "react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    if (res.ok) {
      window.location.href = "/";
    } else {
      alert("E-posta veya şifre hatalı");
    }
  }

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center p-4">
      <form onSubmit={handleSubmit} className="w-full max-w-md space-y-4">
        <h1 className="text-2xl font-bold">Giriş Yap</h1>
        <input type="email" placeholder="E-posta" className="w-full bg-zinc-900 rounded-lg px-4 py-3" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <input type="password" placeholder="Şifre" className="w-full bg-zinc-900 rounded-lg px-4 py-3" value={password} onChange={(e) => setPassword(e.target.value)} required />
        <button type="submit" className="w-full bg-blue-500 hover:bg-blue-600 rounded-full py-3 font-bold">Giriş Yap</button>
        <p className="text-center text-sm text-gray-400">Hesabın yok mu? <a href="/register" className="text-blue-400">Kayıt ol</a></p>
      </form>
    </div>
  );
}
