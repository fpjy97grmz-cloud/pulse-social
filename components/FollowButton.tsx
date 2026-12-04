"use client";

import { useState } from "react";

export function FollowButton({
  userId,
  initialFollowing = false,
}: {
  userId: string;
  initialFollowing?: boolean;
}) {
  const [following, setFollowing] = useState(initialFollowing);
  const [loading, setLoading] = useState(false);

  async function toggle() {
    setLoading(true);
    const method = following ? "DELETE" : "POST";
    await fetch(`/api/users/${userId}/follow`, { method });
    setFollowing(!following);
    setLoading(false);
  }

  return (
    <button
      onClick={toggle}
      disabled={loading}
      className={`px-4 py-1.5 rounded-full text-sm font-bold transition ${
        following
          ? "border border-zinc-600 text-white hover:bg-red-500/10 hover:border-red-500 hover:text-red-500"
          : "bg-white text-black hover:bg-gray-200"
      }`}
    >
      {loading ? "..." : following ? "Takip ediliyor" : "Takip et"}
    </button>
  );
}
