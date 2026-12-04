export default function ExplorePage() {
  const trending = ["#pulse", "#yazılım", "#türkiye", "#gündem"];
  return (
    <div className="min-h-screen bg-black text-white pb-20">
      <header className="sticky top-0 bg-black/80 backdrop-blur border-b border-zinc-800 px-4 py-3">
        <input placeholder="Ara" className="w-full bg-zinc-900 rounded-full px-4 py-2 outline-none" />
      </header>
      <div className="p-4">
        <h2 className="font-bold mb-3">Trendler</h2>
        <div className="flex flex-wrap gap-2">
          {trending.map((t) => (
            <span key={t} className="bg-zinc-800 px-3 py-1 rounded-full text-sm">{t}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
