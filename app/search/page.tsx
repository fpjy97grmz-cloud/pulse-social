"use client";

import { useState } from "react";

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<any[]>([]);

  async function search() {
    if (!query) return;
    const res = await fetch(`/api/search?q=${encodeURIComponent(query)}`);
    const data = await res.json();
    setResults(data.users || []);
  }

  return (
    <div className="min-h-screen bg-black text-white pb-20">
      <header className="sticky top-0 bg-black/80 backdrop-blur border-b border-zinc-800 px-4 py-3">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && search()}
          placeholder="Kullanıcı veya hashtag ara"
          className="w-full bg-zinc-900 rounded-full px-4 py-2 outline-none"
        />
      </header>
      <div className="p-4 space-y-3">
        {results.map((u) => (
          <a key={u.id} href={`/profile/${u.username}`} className="flex items-center gap-3 p-2 hover:bg-zinc-900 rounded-lg">
            <div className="w-10 h-10 rounded-full bg-zinc-700" />
            <div>
              <p className="font-bold">{u.fullName || u.username}</p>
              <p className="text-sm text-gray-400">@{u.username}</p>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
