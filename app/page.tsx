import { PostCard } from "@/components/PostCard";
import { ReportButton } from "@/components/ReportButton";

const posts = [
  {
    id: "1",
    content: "Merhaba Pulse! İlk gönderim.",
    mediaUrls: [],
    likeCount: 12,
    replyCount: 3,
    repostCount: 1,
    createdAt: new Date().toISOString(),
    user: {
      username: "umut",
      fullName: "Umut",
      avatarUrl: null,
      isVerified: false,
    },
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-black text-white pb-20">
      <header className="sticky top-0 bg-black/80 backdrop-blur border-b border-zinc-800 px-4 py-3">
        <h1 className="text-xl font-bold">Ana Sayfa</h1>
      </header>
      <div className="max-w-xl mx-auto">
        {posts.map((post) => (
          <div key={post.id} className="relative">
            <PostCard post={post} />
            <div className="absolute right-4 top-3">
              <ReportButton postId={post.id} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
