"use client";

import { useState } from "react";

export default function ComposePage() {
  const [content, setContent] = useState("");
  const [mediaUrl, setMediaUrl] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const res = await fetch("/api/upload", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ filename: file.name, contentType: file.type }),
    });
    const { uploadUrl, publicUrl } = await res.json();
    await fetch(uploadUrl, { method: "PUT", body: file, headers: { "Content-Type": file.type } });
    setMediaUrl(publicUrl);
  }

  async function submit() {
    if (!content && !mediaUrl) return;
    setLoading(true);
    await fetch("/api/posts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content, mediaUrls: mediaUrl ? [mediaUrl] : [] }),
    });
    window.location.href = "/";
  }

  return (
    <div className="min-h-screen bg-black text-white pb-20">
      <header className="sticky top-0 bg-black/80 backdrop-blur border-b border-zinc-800 px-4 py-3 flex justify-between items-center">
        <h1 className="text-xl font-bold">Yeni Gönderi</h1>
        <button onClick={submit} disabled={loading} className="bg-blue-500 px-4 py-1.5 rounded-full font-bold disabled:opacity-50">Paylaş</button>
      </header>
      <div className="p-4">
        <textarea value={content} onChange={(e) => setContent(e.target.value)} placeholder="Ne düşünüyorsun?" className="w-full bg-transparent text-lg resize-none outline-none min-h-[120px]" />
        {mediaUrl && <img src={mediaUrl} className="mt-3 rounded-2xl max-h-80 object-cover" alt="" />}
        <label className="mt-4 inline-block text-blue-400 cursor-pointer">Fotoğraf ekle<input type="file" accept="image/*" className="hidden" onChange={handleFile} /></label>
      </div>
    </div>
  );
}
