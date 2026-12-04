"use client";

import { useState } from "react";

const REASONS = [
  { value: "spam", label: "Spam" },
  { value: "hate", label: "Nefret söylemi / Hakaret" },
  { value: "copyright", label: "Telif hakkı ihlali" },
  { value: "violence", label: "Şiddet / Tehdit" },
  { value: "other", label: "Diğer" },
];

export function ReportButton({ postId }: { postId: string }) {
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState("spam");
  const [details, setDetails] = useState("");

  async function submit() {
    await fetch("/api/reports", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ postId, reason, details }),
    });
    setOpen(false);
    alert("Şikayetiniz alındı");
  }

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="text-gray-500 hover:text-red-400 text-sm"
      >
        Şikayet et
      </button>

      {open && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50">
          <div className="bg-zinc-900 rounded-2xl p-6 w-full max-w-md">
            <h3 className="text-lg font-bold mb-4">Şikayet Et</h3>
            <select
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="w-full bg-zinc-800 rounded-lg px-3 py-2 mb-3"
            >
              {REASONS.map((r) => (
                <option key={r.value} value={r.value}>
                  {r.label}
                </option>
              ))}
            </select>
            <textarea
              placeholder="Detay (isteğe bağlı)"
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              className="w-full bg-zinc-800 rounded-lg px-3 py-2 mb-4 h-24"
            />
            <div className="flex gap-2 justify-end">
              <button onClick={() => setOpen(false)} className="px-4 py-2">
                İptal
              </button>
              <button
                onClick={submit}
                className="bg-red-500 px-4 py-2 rounded-full font-medium"
              >
                Gönder
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
