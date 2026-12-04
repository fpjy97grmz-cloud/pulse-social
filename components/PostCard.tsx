export function PostCard({ post }: { post: any }) {
  return (
    <article className="border-b border-zinc-800 px-4 py-3 hover:bg-zinc-900/40">
      <div className="flex gap-3">
        <img
          src={post.user.avatarUrl || "/default-avatar.png"}
          className="w-10 h-10 rounded-full object-cover"
          alt=""
        />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1 text-sm">
            <span className="font-bold truncate">
              {post.user.fullName || post.user.username}
            </span>
            {post.user.isVerified && <span className="text-blue-500">✓</span>}
            <span className="text-gray-500 truncate">@{post.user.username}</span>
          </div>
          {post.content && (
            <p className="mt-1 whitespace-pre-wrap break-words">{post.content}</p>
          )}
          {post.mediaUrls?.[0] && (
            <img
              src={post.mediaUrls[0]}
              className="mt-3 rounded-2xl max-h-96 w-full object-cover border border-zinc-800"
              alt=""
            />
          )}
          <div className="flex gap-8 mt-3 text-gray-500 text-sm">
            <span>💬 {post.replyCount || 0}</span>
            <span>🔄 {post.repostCount || 0}</span>
            <span>❤️ {post.likeCount || 0}</span>
          </div>
        </div>
      </div>
    </article>
  );
}
