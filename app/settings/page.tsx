"use client";

export default function SettingsPage() {
  async function deleteAccount() {
    if (!confirm("Hesabını silmek istediğine emin misin? Bu işlem geri alınamaz.")) return;
    await fetch("/api/users/me/delete", { method: "DELETE" });
    window.location.href = "/login";
  }

  return (
    <div className="min-h-screen bg-black text-white pb-20">
      <header className="sticky top-0 bg-black/80 backdrop-blur border-b border-zinc-800 px-4 py-3">
        <h1 className="text-xl font-bold">Ayarlar</h1>
      </header>
      <div className="p-4 space-y-4">
        <a href="/profile/me" className="block p-4 bg-zinc-900 rounded-xl">Profili düzenle</a>
        <a href="/privacy" className="block p-4 bg-zinc-900 rounded-xl">Gizlilik Politikası</a>
        <a href="/terms" className="block p-4 bg-zinc-900 rounded-xl">Kullanım Şartları</a>
        <button onClick={deleteAccount} className="w-full p-4 bg-red-900/40 text-red-400 rounded-xl text-left">
          Hesabı sil
        </button>
      </div>
    </div>
  );
}
