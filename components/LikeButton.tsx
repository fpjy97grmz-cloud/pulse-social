"use client";

import { useState } from "react";

export function LikeButton({ postId, initialCount = 0, initialLiked = false }: { postId: string; initialCount?: number; initialLiked?: boolean }) {
  const [liked, setLiked] = useState(initialLiked);
  const [count, setCount] = useState(initialCount);

  async function toggle() {
    const res = await fetch(`/api/posts/${postId}/like`, { method: "POST" });
    const data = await res.json();
    setLiked(data.liked);
    setCount(data.liked ? count + 1 : count - 1);
  }

  return (
    <button onClick={toggle} className="flex items-center gap-1 text-gray-500 hover:text-pink-500">
      <span>{liked ? "❤️" : "🤍"}</span>
      <span className="text-sm">{count || ""}</span>
    </button>
  );
}
