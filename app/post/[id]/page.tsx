import { PostCard } from "@/components/PostCard";
import { CommentSection } from "@/components/CommentSection";
import { LikeButton } from "@/components/LikeButton";

export default function PostPage({ params }: { params: { id: string } }) {
  const post = {
    id: params.id,
    content: "Bu bir örnek gönderi detayı.",
    mediaUrls: [],
    likeCount: 42,
    replyCount: 5,
    repostCount: 3,
    user: { username: "umut", fullName: "Umut", avatarUrl: null, isVerified: false },
  };

  return (
    <div className="min-h-screen bg-black text-white pb-20 max-w-xl mx-auto">
      <header className="sticky top-0 bg-black/80 backdrop-blur border-b border-zinc-800 px-4 py-3">
        <h1 className="text-xl font-bold">Gönderi</h1>
      </header>
      <PostCard post={post} />
      <div className="px-4 py-2 flex gap-6">
        <LikeButton postId={post.id} initialCount={post.likeCount} />
      </div>
      <div className="px-4">
        <CommentSection postId={post.id} />
      </div>
    </div>
  );
}
