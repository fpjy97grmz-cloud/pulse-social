"use client";

import { useState } from "react";

export function CommentSection({ postId }: { postId: string }) {
  const [content, setContent] = useState("");
  const [comments, setComments] = useState<any[]>([]);

  async function addComment() {
    if (!content) return;
    const res = await fetch("/api/comments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ postId, content }),
    });
    const data = await res.json();
    setComments([...comments, data]);
    setContent("");
  }

  return (
    <div className="mt-4 border-t border-zinc-800 pt-4">
      <div className="flex gap-2">
        <input
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Yorum yaz..."
          className="flex-1 bg-zinc-900 rounded-full px-4 py-2 text-sm outline-none"
        />
        <button onClick={addComment} className="text-blue-400 text-sm font-bold">Gönder</button>
      </div>
      <div className="mt-3 space-y-2">
        {comments.map((c, i) => (
          <p key={i} className="text-sm">{c.content}</p>
        ))}
      </div>
    </div>
  );
}
