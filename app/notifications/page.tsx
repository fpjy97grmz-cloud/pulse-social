export default function NotificationsPage() {
  const notifications = [
    { id: "1", actor: "ayse", text: "gönderini beğendi", time: "2 dk" },
    { id: "2", actor: "mehmet", text: "seni takip etmeye başladı", time: "15 dk" },
  ];
  return (
    <div className="min-h-screen bg-black text-white pb-20">
      <header className="sticky top-0 bg-black/80 backdrop-blur border-b border-zinc-800 px-4 py-3">
        <h1 className="text-xl font-bold">Bildirimler</h1>
      </header>
      <div className="divide-y divide-zinc-800">
        {notifications.map((n) => (
          <div key={n.id} className="px-4 py-3 hover:bg-zinc-900/50">
            <p><span className="font-bold">@{n.actor}</span> {n.text}</p>
            <p className="text-xs text-gray-500 mt-1">{n.time}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
