import { FollowButton } from "@/components/FollowButton";

export default function ProfilePage({ params }: { params: { username: string } }) {
  const user = {
    id: "1",
    username: params.username,
    fullName: "Umut Pusti",
    bio: "Pulse kuruyorum.",
    avatarUrl: null,
    followerCount: 128,
    followingCount: 45,
    postCount: 12,
  };

  return (
    <div className="min-h-screen bg-black text-white pb-20">
      <div className="h-32 bg-zinc-800" />
      <div className="px-4 -mt-12">
        <div className="flex justify-between items-end">
          <img
            src={user.avatarUrl || "/default-avatar.png"}
            className="w-24 h-24 rounded-full border-4 border-black object-cover"
            alt=""
          />
          <FollowButton userId={user.id} />
        </div>
        <h1 className="text-xl font-bold mt-3">{user.fullName}</h1>
        <p className="text-gray-400">@{user.username}</p>
        <p className="mt-2">{user.bio}</p>
        <div className="flex gap-4 mt-3 text-sm">
          <span><strong>{user.followingCount}</strong> Takip</span>
          <span><strong>{user.followerCount}</strong> Takipçi</span>
        </div>
      </div>
      <div className="mt-6 border-t border-zinc-800">
        <p className="text-center text-gray-500 py-8">Gönderiler burada listelenecek</p>
      </div>
    </div>
  );
}
